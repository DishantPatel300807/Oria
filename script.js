const bgMusic = document.getElementById('bg-music');
const musicToggleBtn = document.getElementById('music-toggle');

const sphereOrbitEl = document.getElementById('sphere-orbit');
const noteModalEl = document.getElementById('note-modal');
const modalTitleEl = document.getElementById('modal-note-title');
const modalBodyEl = document.getElementById('modal-note-body');
const modalDateEl = document.getElementById('modal-note-date');
const saveStatusEl = document.getElementById('save-status');
const closeModalBtn = document.getElementById('close-modal-btn');

const TARGET_VOLUME = 0.85;
const FADE_DURATION_MS = 900;
const STORAGE_KEY = 'oria_journal_notes_v1';

const DEFAULT_NOTES = [
    {
        id: 'note-1',
        title: 'First Kettle Before Dawn',
        date: 'Entry 01',
        body: 'The kettle starts as a low hush long before it boils. Five minutes at the kitchen counter without checking a screen feels like discovering an extra room in the house. Steam rises against the cold windowpane, softens the streetlamps outside, and vanishes before the cup is even half finished.'
    },
    {
        id: 'note-2',
        title: 'Concrete After Rain',
        date: 'Entry 02',
        body: 'Wet pavement changes the acoustics of an entire neighborhood. Footsteps turn sharper, tires hiss softly in the distance, and the pale concrete holds thin reflections of amber porch lights. Everything looks briefly newly painted, as though the afternoon simply wiped its own slate clean.'
    },
    {
        id: 'note-3',
        title: 'Pencil Notes in Old Paperbacks',
        date: 'Entry 03',
        body: 'In secondhand bookshops I always check the margins before the cover price. A faint bracket beside a quiet sentence, a small question mark from nineteen ninety-something, a folded tram ticket left as a bookmark. Reading someone else’s pause makes the book feel like a shared bench.'
    },
    {
        id: 'note-4',
        title: 'Night Train Through Small Stations',
        date: 'Entry 04',
        body: 'At two in the morning, tiny platforms appear out of the dark fully lit and completely empty. A painted sign, two benches, a clock whose second hand keeps sweeping for nobody in particular. Then the carriage clicks over the points and the dark closes gently behind us again.'
    },
    {
        id: 'note-5',
        title: 'The Geometry of Quiet Rooms',
        date: 'Entry 05',
        body: 'An almost-empty room with one wooden chair and clear afternoon light feels noticeably larger than the same room filled with furniture. Leaving space unfilled is not absence; it is what lets the corners breathe and gives every single object a reason to sit where it does.'
    },
    {
        id: 'note-6',
        title: 'Pocket Ledger of Small Things',
        date: 'Entry 06',
        body: 'Most days are made of details too modest for headlines: the dry click of a fountain pen cap, salt air after four o’clock, a neighbor watering herbs on a narrow ledge. Writing them down keeps ordinary weeks from dissolving into one indistinguishable blur.'
    }
];

let isAudioActive = false;
let fadeAnimationId = null;

let notes = [];
let activeNoteId = null;
let orbitItems = [];
let isOrbitPaused = false;
let orbitTime = 0;
let lastFrameTimestamp = null;

// --- Ambient Audio Controls ---
function initAudio() {
    bgMusic.loop = true;
    bgMusic.muted = true;
    bgMusic.volume = 0;

    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
        playPromise.catch(() => {
            // Browser blocked muted autoplay until user interaction.
        });
    }
}

function fadeAudio(targetVolume, onComplete) {
    if (fadeAnimationId !== null) {
        cancelAnimationFrame(fadeAnimationId);
        fadeAnimationId = null;
    }

    const startVolume = bgMusic.volume;
    const volumeDelta = targetVolume - startVolume;
    const startTime = performance.now();

    function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / FADE_DURATION_MS, 1);
        const eased = progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        bgMusic.volume = Math.max(0, Math.min(1, startVolume + volumeDelta * eased));

        if (progress < 1) {
            fadeAnimationId = requestAnimationFrame(step);
        } else {
            bgMusic.volume = targetVolume;
            fadeAnimationId = null;
            if (typeof onComplete === 'function') {
                onComplete();
            }
        }
    }

    fadeAnimationId = requestAnimationFrame(step);
}

function toggleMusic() {
    isAudioActive = !isAudioActive;
    musicToggleBtn.setAttribute('aria-pressed', String(isAudioActive));
    musicToggleBtn.classList.toggle('is-playing', isAudioActive);

    if (isAudioActive) {
        bgMusic.muted = false;
        if (bgMusic.paused) {
            bgMusic.play().catch(() => {});
        }
        fadeAudio(TARGET_VOLUME);
    } else {
        fadeAudio(0, () => {
            if (!isAudioActive) {
                bgMusic.muted = true;
            }
        });
    }
}

// --- Browser Storage ---
function loadNotesFromStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed;
            }
        }
    } catch {
        // Fallback to seed notes if storage is unavailable or corrupted.
    }

    const seeded = DEFAULT_NOTES.map((note) => ({ ...note }));
    saveNotesToStorage(seeded);
    return seeded;
}

function saveNotesToStorage(notesList) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notesList));
    } catch {
        // Ignore quota/private mode errors gracefully.
    }
}

// --- 3D Vector Helpers & Collision-Free Random Orbits ---
function normalize(v) {
    const len = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / len, v[1] / len, v[2] / len];
}

function cross(a, b) {
    return [
        a[1] * b[2] - a[2] * b[1],
        a[2] * b[0] - a[0] * b[2],
        a[0] * b[1] - a[1] * b[0]
    ];
}

function dot(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function randomUnitVector() {
    const z = Math.random() * 2 - 1;
    const phi = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.max(0, 1 - z * z));
    return [r * Math.cos(phi), r * Math.sin(phi), z];
}

function buildOrbitBasis(normal) {
    const ref = Math.abs(normal[1]) < 0.85 ? [0, 1, 0] : [1, 0, 0];
    const u = normalize(cross(normal, ref));
    const v = normalize(cross(normal, u));
    return { u, v };
}

function pointOnOrbit(orbit, angle) {
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    return [
        c * orbit.u[0] + s * orbit.v[0],
        c * orbit.u[1] + s * orbit.v[1],
        c * orbit.u[2] + s * orbit.v[2]
    ];
}

function minSeparationOverFullCycle(candidate, existingOrbits) {
    if (existingOrbits.length === 0) {
        return Infinity;
    }
    const steps = 72;
    let minChordSq = Infinity;

    for (let k = 0; k < steps; k++) {
        const t = (k / steps) * Math.PI * 2;
        const p = pointOnOrbit(candidate, candidate.phase + t);
        for (const other of existingOrbits) {
            const q = pointOnOrbit(other, other.phase + t);
            const dx = p[0] - q[0];
            const dy = p[1] - q[1];
            const dz = p[2] - q[2];
            const dSq = dx * dx + dy * dy + dz * dz;
            if (dSq < minChordSq) {
                minChordSq = dSq;
            }
        }
    }
    return Math.sqrt(minChordSq);
}

function generateNonCrossingOrbits(count) {
    const chosen = [];

    for (let i = 0; i < count; i++) {
        let bestCandidate = null;
        let bestScore = -1;

        for (let attempt = 0; attempt < 90; attempt++) {
            const normal = randomUnitVector();

            // Keep orbital planes distinct from each other (no shared grid/plane).
            const tooParallel = chosen.some(
                (other) => Math.abs(dot(normal, other.normal)) > 0.78
            );
            if (tooParallel && attempt < 70) {
                continue;
            }

            const { u, v } = buildOrbitBasis(normal);
            const candidate = {
                normal,
                u,
                v,
                phase: Math.random() * Math.PI * 2,
                tiltX: (Math.random() - 0.5) * 20,
                tiltY: (Math.random() - 0.5) * 20,
                tiltZ: (Math.random() - 0.5) * 14
            };

            const separation = minSeparationOverFullCycle(candidate, chosen);
            if (separation > bestScore) {
                bestScore = separation;
                bestCandidate = candidate;
            }
        }

        chosen.push(bestCandidate);
    }

    return chosen;
}

function getSphereRadius() {
    const stageRect = sphereOrbitEl.parentElement.getBoundingClientRect();
    const minDim = Math.min(stageRect.width, stageRect.height);
    return Math.max(125, Math.min(235, minDim * 0.34));
}

function createWindowElements() {
    sphereOrbitEl.innerHTML = '';
    const orbits = generateNonCrossingOrbits(notes.length);

    orbitItems = notes.map((note, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'note-window';
        button.setAttribute('aria-label', `Open note: ${note.title}`);

        const miniature = document.createElement('span');
        miniature.className = 'note-window-miniature';
        miniature.textContent = note.body;

        button.appendChild(miniature);

        button.addEventListener('click', () => openNoteModal(note.id));
        button.addEventListener('mouseenter', () => {
            isOrbitPaused = true;
        });
        button.addEventListener('mouseleave', () => {
            if (activeNoteId === null) {
                isOrbitPaused = false;
            }
        });

        sphereOrbitEl.appendChild(button);

        return {
            noteId: note.id,
            el: button,
            miniatureEl: miniature,
            orbit: orbits[index]
        };
    });
}

function renderSphereFrame(timestamp) {
    if (lastFrameTimestamp === null) {
        lastFrameTimestamp = timestamp;
    }
    const dt = Math.min((timestamp - lastFrameTimestamp) / 1000, 0.05);
    lastFrameTimestamp = timestamp;

    // Equal angular speed for every window so their relative orbital spacing holds.
    if (!isOrbitPaused && activeNoteId === null) {
        const ANGULAR_SPEED = 0.24; // radians/sec
        orbitTime += dt * ANGULAR_SPEED;
    }

    const radius = getSphereRadius();
    const perspective = 900;

    for (const item of orbitItems) {
        const angle = item.orbit.phase + orbitTime;
        const unitPos = pointOnOrbit(item.orbit, angle);

        const x = unitPos[0] * radius;
        const y = unitPos[1] * radius;
        const z = unitPos[2] * radius;

        const scale = perspective / (perspective - z);
        const normalizedDepth = (z / radius + 1) / 2; // 0 (back) .. 1 (front)
        const opacity = 0.38 + normalizedDepth * 0.62;
        const zIndex = Math.round(z + 500);

        item.el.style.zIndex = String(zIndex);
        item.el.style.opacity = opacity.toFixed(3);
        item.el.style.transform =
            `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0) ` +
            `perspective(520px) ` +
            `rotateX(${item.orbit.tiltX.toFixed(1)}deg) ` +
            `rotateY(${item.orbit.tiltY.toFixed(1)}deg) ` +
            `rotateZ(${item.orbit.tiltZ.toFixed(1)}deg) ` +
            `scale(${scale.toFixed(3)})`;
    }

    requestAnimationFrame(renderSphereFrame);
}

// --- Modal Preview & Live Persistence ---
function openNoteModal(noteId) {
    const note = notes.find((n) => n.id === noteId);
    if (!note) {
        return;
    }

    activeNoteId = note.id;
    isOrbitPaused = true;

    modalDateEl.textContent = note.date || 'Journal';
    modalTitleEl.value = note.title;
    modalBodyEl.value = note.body;
    saveStatusEl.textContent = 'Saved';

    noteModalEl.hidden = false;
    noteModalEl.setAttribute('aria-hidden', 'false');
    closeModalBtn.focus();
}

function closeNoteModal() {
    if (activeNoteId === null) {
        return;
    }
    activeNoteId = null;
    isOrbitPaused = false;
    noteModalEl.hidden = true;
    noteModalEl.setAttribute('aria-hidden', 'true');
}

function handleActiveNoteEdit() {
    if (activeNoteId === null) {
        return;
    }
    const note = notes.find((n) => n.id === activeNoteId);
    if (!note) {
        return;
    }

    note.title = modalTitleEl.value;
    note.body = modalBodyEl.value;
    saveNotesToStorage(notes);
    saveStatusEl.textContent = 'Saved';

    const item = orbitItems.find((entry) => entry.noteId === activeNoteId);
    if (item) {
        item.miniatureEl.textContent = note.body;
        item.el.setAttribute('aria-label', `Open note: ${note.title || 'Untitled'}`);
    }
}

function init() {
    initAudio();
    notes = loadNotesFromStorage();
    createWindowElements();
    requestAnimationFrame(renderSphereFrame);
}

document.addEventListener('DOMContentLoaded', init);
musicToggleBtn.addEventListener('click', toggleMusic);

closeModalBtn.addEventListener('click', closeNoteModal);
noteModalEl.addEventListener('click', (event) => {
    if (event.target.hasAttribute('data-close-modal')) {
        closeNoteModal();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeNoteId !== null) {
        closeNoteModal();
    }
});

modalTitleEl.addEventListener('input', handleActiveNoteEdit);
modalBodyEl.addEventListener('input', handleActiveNoteEdit);
