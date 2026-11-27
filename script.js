const bgMusic = document.getElementById('bg-music');
const musicToggleBtn = document.getElementById('music-toggle');

const notesNavLink = document.getElementById('notes-nav-link');
const notesSidebarWrapEl = document.getElementById('notes-sidebar-wrap');
const closeSidebarBtn = document.getElementById('close-sidebar-btn');
const addNotebookBtn = document.getElementById('add-notebook-btn');
const notebooksListEl = document.getElementById('notebooks-list');

const archiveNavLink = document.getElementById('archive-nav-link');
const archiveSidebarWrapEl = document.getElementById('archive-sidebar-wrap');
const closeArchiveSidebarBtn = document.getElementById('close-archive-sidebar-btn');
const archiveListEl = document.getElementById('archive-list');

const sphereStageEl = document.getElementById('sphere-stage');
const sphereOrbitEl = document.getElementById('sphere-orbit');
const noteTooltipEl = document.getElementById('note-tooltip');
const noteTooltipTitleEl = document.getElementById('note-tooltip-title');
const noteTooltipBodyEl = document.getElementById('note-tooltip-body');

const noteModalEl = document.getElementById('note-modal');
const modalTitleEl = document.getElementById('modal-note-title');
const modalBodyEl = document.getElementById('modal-note-body');
const modalDateEl = document.getElementById('modal-note-date');
const closeModalBtn = document.getElementById('close-modal-btn');

const modalPhotoInputEl = document.getElementById('modal-photo-input');
const attachPhotoBtn = document.getElementById('attach-photo-btn');
const removePhotoBtn = document.getElementById('remove-photo-btn');
const modalPhotoPreviewWrapEl = document.getElementById('modal-photo-preview-wrap');
const modalPhotoPreviewEl = document.getElementById('modal-photo-preview');

const noteCloseConfirmEl = document.getElementById('note-close-confirm');
const confirmKeepBtn = document.getElementById('confirm-keep-btn');
const confirmArchiveBtn = document.getElementById('confirm-archive-btn');
const confirmBurnBtn = document.getElementById('confirm-burn-btn');

const TARGET_VOLUME = 0.85;
const FADE_DURATION_MS = 900;
const FALLBACK_STORAGE_KEY = 'oria_app_data_v2';
const LEGACY_DEMO_STORAGE_KEY = 'oria_journal_notes_v1';

const ANGULAR_SPEED = 0.24; // radians/sec
const DRAG_THRESHOLD_PX = 5;

let isAudioActive = false;
let fadeAnimationId = null;

let notes = [];
let preferences = {};
let apiAvailable = false;
let saveDebounceTimer = null;

let activeNoteId = null;
let hoveredNoteId = null;
let isSidebarOpen = false;
let isArchiveSidebarOpen = false;
let isConfirmOpen = false;

let orbitItems = [];
let sphereQuat = [1, 0, 0, 0];
let autoAxis = [0, 1, 0];
let isGrabbed = false;
let activePointerId = null;
let dragStartX = 0;
let dragStartY = 0;
let lastPointerX = 0;
let lastPointerY = 0;
let suppressNextClick = false;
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

    preferences = { ...preferences, audioActive: isAudioActive };
    persistPreferences(preferences);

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

// --- JSON Persistence (notes.json API + localStorage fallback) ---
function readFallbackStorage() {
    try {
        const raw = localStorage.getItem(FALLBACK_STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            return {
                notes: Array.isArray(parsed.notes) ? parsed.notes : [],
                preferences: parsed.preferences && typeof parsed.preferences === 'object' ? parsed.preferences : {}
            };
        }
    } catch {
        // Ignore storage errors gracefully.
    }
    return { notes: [], preferences: {} };
}

function writeFallbackStorage() {
    try {
        localStorage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify({ notes, preferences }));
    } catch {
        // Ignore quota/private mode errors gracefully.
    }
}

async function loadAppData() {
    // Clear legacy demo-note storage so old demo entries are never resurrected.
    try {
        localStorage.removeItem(LEGACY_DEMO_STORAGE_KEY);
    } catch {
        // Ignore storage errors gracefully.
    }

    if (typeof fetch === 'function') {
        try {
            const response = await fetch('/api/data', { cache: 'no-store' });
            if (response.ok) {
                const payload = await response.json();
                apiAvailable = true;
                notes = Array.isArray(payload.notes) ? payload.notes : [];
                preferences = payload.preferences && typeof payload.preferences === 'object'
                    ? payload.preferences
                    : {};
                writeFallbackStorage();
                return;
            }
        } catch {
            // Fall back to localStorage when opened without the Node server.
        }
    }

    apiAvailable = false;
    const fallback = readFallbackStorage();
    notes = fallback.notes;
    preferences = fallback.preferences;
}

async function persistPreferences(nextPreferences) {
    writeFallbackStorage();
    if (!apiAvailable || typeof fetch !== 'function') {
        return;
    }
    try {
        await fetch('/api/preferences', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nextPreferences)
        });
    } catch {
        // Fallback already written.
    }
}

async function createNoteRecord(note) {
    writeFallbackStorage();
    if (!apiAvailable || typeof fetch !== 'function') {
        return;
    }
    try {
        await fetch('/api/notes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(note)
        });
    } catch {
        // Fallback already written.
    }
}

async function persistNoteImmediate(note) {
    if (!note) {
        return;
    }
    if (saveDebounceTimer !== null) {
        clearTimeout(saveDebounceTimer);
        saveDebounceTimer = null;
    }
    writeFallbackStorage();
    if (!apiAvailable || typeof fetch !== 'function') {
        return;
    }
    try {
        await fetch(`/api/notes/${encodeURIComponent(note.id)}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(note)
        });
    } catch {
        // Fallback already written.
    }
}

function scheduleNoteSave(note) {
    writeFallbackStorage();
    if (!apiAvailable) {
        return;
    }
    if (saveDebounceTimer !== null) {
        clearTimeout(saveDebounceTimer);
    }
    saveDebounceTimer = setTimeout(() => {
        saveDebounceTimer = null;
        persistNoteImmediate(note);
    }, 180);
}

async function deleteNoteRecord(noteId) {
    if (saveDebounceTimer !== null) {
        clearTimeout(saveDebounceTimer);
        saveDebounceTimer = null;
    }
    writeFallbackStorage();
    if (!apiAvailable || typeof fetch !== 'function') {
        return;
    }
    try {
        await fetch(`/api/notes/${encodeURIComponent(noteId)}`, {
            method: 'DELETE'
        });
    } catch {
        // Fallback already updated.
    }
}

// --- 3D Vector & Quaternion Helpers for Rigid Sphere ---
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

function randomUnitVector() {
    const z = Math.random() * 2 - 1;
    const phi = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.max(0, 1 - z * z));
    return [r * Math.cos(phi), r * Math.sin(phi), z];
}

function quatNormalize(q) {
    const len = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
    return [q[0] / len, q[1] / len, q[2] / len, q[3] / len];
}

function quatConjugate(q) {
    return [q[0], -q[1], -q[2], -q[3]];
}

function quatFromAxisAngle(axis, angle) {
    const half = angle * 0.5;
    const s = Math.sin(half);
    return [Math.cos(half), axis[0] * s, axis[1] * s, axis[2] * s];
}

function quatMultiply(a, b) {
    return [
        a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
        a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
        a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
        a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]
    ];
}

function rotateVecByQuat(v, q) {
    const qw = q[0], qx = q[1], qy = q[2], qz = q[3];
    const vx = v[0], vy = v[1], vz = v[2];
    const tx = 2 * (qy * vz - qz * vy);
    const ty = 2 * (qz * vx - qx * vz);
    const tz = 2 * (qx * vy - qy * vx);
    return [
        vx + qw * tx + (qy * tz - qz * ty),
        vy + qw * ty + (qz * tx - qx * tz),
        vz + qw * tz + (qx * ty - qy * tx)
    ];
}

function generateSpherePoints(count) {
    if (count <= 0) {
        return [];
    }
    if (count === 1) {
        // Place the single point perpendicular to autoAxis in current world space
        // so it revolves cleanly on a full great circle around autoAxis.
        const ref = Math.abs(autoAxis[1]) < 0.85 ? [0, 1, 0] : [1, 0, 0];
        const worldOrtho = normalize(cross(autoAxis, ref));
        return [rotateVecByQuat(worldOrtho, quatConjugate(sphereQuat))];
    }
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
        const y = 1 - ((i + 0.5) / count) * 2;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;
        points.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
    }
    return points;
}

function getSphereRadius() {
    const stageRect = sphereOrbitEl.parentElement.getBoundingClientRect();
    const minDim = Math.min(stageRect.width, stageRect.height);
    return Math.max(125, Math.min(235, minDim * 0.34));
}

function hideNoteTooltip() {
    if (!noteTooltipEl) {
        return;
    }
    noteTooltipEl.classList.remove('is-visible');
    noteTooltipEl.setAttribute('aria-hidden', 'true');
}

function updateNoteTooltipContent(note) {
    if (!noteTooltipEl || !note) {
        return;
    }
    noteTooltipTitleEl.textContent = note.title || 'Untitled';
    noteTooltipBodyEl.textContent = note.body || 'Empty page';
}

function positionNoteTooltip(itemEl, screenX, screenY) {
    if (!noteTooltipEl) {
        return;
    }
    const padding = 12;
    const gap = 14;
    const vw = window.innerWidth || 1200;
    const vh = window.innerHeight || 800;

    let anchorRect = itemEl.getBoundingClientRect();
    if (anchorRect.width === 0 && anchorRect.height === 0) {
        const stageRect = sphereOrbitEl.parentElement.getBoundingClientRect();
        const cx = stageRect.left + stageRect.width / 2 + screenX;
        const cy = stageRect.top + stageRect.height / 2 + screenY;
        anchorRect = { left: cx - 34, right: cx + 34, top: cy - 44, bottom: cy + 44, width: 68, height: 88 };
    }

    const tipRect = noteTooltipEl.getBoundingClientRect();
    const tipW = tipRect.width || 224;
    const tipH = tipRect.height || 96;

    let left = anchorRect.right + gap;
    if (left + tipW > vw - padding) {
        left = anchorRect.left - tipW - gap;
    }
    left = Math.max(padding, Math.min(vw - tipW - padding, left));

    let top = anchorRect.top + anchorRect.height / 2 - tipH / 2;
    top = Math.max(padding, Math.min(vh - tipH - padding, top));

    noteTooltipEl.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
}

function applyWindowPhotoVisual(button, note) {
    button.innerHTML = '';
    if (note && note.photo) {
        button.classList.add('has-photo');
        const img = document.createElement('img');
        img.className = 'note-window-photo';
        img.src = note.photo;
        img.alt = '';
        button.appendChild(img);
    } else {
        button.classList.remove('has-photo');
    }
}

function syncSphereWithNotes() {
    sphereOrbitEl.innerHTML = '';
    const activeNotes = notes.filter((n) => !n.archived);
    if (hoveredNoteId !== null && !activeNotes.some((n) => n.id === hoveredNoteId)) {
        hoveredNoteId = null;
        hideNoteTooltip();
    }

    const points = generateSpherePoints(activeNotes.length);

    orbitItems = activeNotes.map((note, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'note-window';
        button.setAttribute('aria-label', `Open note: ${note.title || 'Untitled'}`);
        applyWindowPhotoVisual(button, note);

        button.addEventListener('click', (event) => {
            if (suppressNextClick) {
                event.preventDefault();
                event.stopPropagation();
                suppressNextClick = false;
                return;
            }
            openNoteModal(note.id);
        });
        button.addEventListener('mouseenter', () => {
            hoveredNoteId = note.id;
            updateNoteTooltipContent(notes.find((n) => n.id === note.id));
        });
        button.addEventListener('mouseleave', () => {
            if (hoveredNoteId === note.id) {
                hoveredNoteId = null;
                hideNoteTooltip();
            }
        });

        sphereOrbitEl.appendChild(button);

        return {
            noteId: note.id,
            el: button,
            basePos: points[index],
            screenX: 0,
            screenY: 0
        };
    });
}

function initSphereMotion() {
    autoAxis = randomUnitVector();
    sphereQuat = quatFromAxisAngle(randomUnitVector(), Math.random() * Math.PI * 2);
    syncSphereWithNotes();
}

function renderSphereFrame(timestamp) {
    if (lastFrameTimestamp === null) {
        lastFrameTimestamp = timestamp;
    }
    const dt = Math.min((timestamp - lastFrameTimestamp) / 1000, 0.05);
    lastFrameTimestamp = timestamp;

    // Rotate the entire sphere together in one direction unless grabbed or modal is open.
    if (!isGrabbed && activeNoteId === null && orbitItems.length > 0) {
        const deltaQuat = quatFromAxisAngle(autoAxis, ANGULAR_SPEED * dt);
        sphereQuat = quatNormalize(quatMultiply(deltaQuat, sphereQuat));
    }

    const radius = getSphereRadius();
    const perspective = 900;
    let hoveredItem = null;

    for (const item of orbitItems) {
        const unitPos = rotateVecByQuat(item.basePos, sphereQuat);

        const x = unitPos[0] * radius;
        const y = unitPos[1] * radius;
        const z = unitPos[2] * radius;
        item.screenX = x;
        item.screenY = y;

        const scale = perspective / (perspective - z);
        const zIndex = Math.round(z + 500);
        const backDepth = Math.max(0, -unitPos[2]);
        const blurPx = backDepth > 0 ? Number((backDepth * 2.6).toFixed(2)) : 0;

        item.el.style.zIndex = String(zIndex);
        item.el.style.opacity = '1';
        item.el.style.filter = blurPx > 0 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
        item.el.style.transform =
            `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0) ` +
            `scale(${scale.toFixed(3)})`;

        if (item.noteId === hoveredNoteId) {
            hoveredItem = item;
        }
    }

    if (hoveredItem && activeNoteId === null && !isGrabbed) {
        const hoveredNote = notes.find((n) => n.id === hoveredItem.noteId);
        if (hoveredNote) {
            updateNoteTooltipContent(hoveredNote);
            noteTooltipEl.classList.add('is-visible');
            noteTooltipEl.setAttribute('aria-hidden', 'false');
            positionNoteTooltip(hoveredItem.el, hoveredItem.screenX, hoveredItem.screenY);
        }
    } else {
        hideNoteTooltip();
    }

    requestAnimationFrame(renderSphereFrame);
}

// --- Grab-to-Rotate Sphere Controls ---
function handleSpherePointerDown(event) {
    if (activeNoteId !== null || isSidebarOpen || isArchiveSidebarOpen) {
        return;
    }
    if (event.pointerType === 'mouse' && event.button !== 0) {
        return;
    }

    isGrabbed = true;
    activePointerId = event.pointerId;
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;
    suppressNextClick = false;

    sphereStageEl.classList.add('is-grabbing');
    hideNoteTooltip();
}

function handleSpherePointerMove(event) {
    if (!isGrabbed || event.pointerId !== activePointerId) {
        return;
    }

    const dx = event.clientX - lastPointerX;
    const dy = event.clientY - lastPointerY;
    lastPointerX = event.clientX;
    lastPointerY = event.clientY;

    if (Math.hypot(event.clientX - dragStartX, event.clientY - dragStartY) > DRAG_THRESHOLD_PX) {
        suppressNextClick = true;
    }

    const dist = Math.hypot(dx, dy);
    if (dist > 0) {
        const dragAxis = normalize([-dy, dx, 0]);
        const angle = dist / Math.max(getSphereRadius(), 120);
        const dragQuat = quatFromAxisAngle(dragAxis, angle);
        sphereQuat = quatNormalize(quatMultiply(dragQuat, sphereQuat));
    }
}

function handleSpherePointerUp(event) {
    if (!isGrabbed || event.pointerId !== activePointerId) {
        return;
    }

    isGrabbed = false;
    activePointerId = null;
    sphereStageEl.classList.remove('is-grabbing');

    if (suppressNextClick) {
        setTimeout(() => {
            suppressNextClick = false;
        }, 0);
    }
}

// --- Notes Sidebar Drawer ---
function formatNotebookDate(dateObj) {
    try {
        return dateObj.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    } catch {
        return 'Notebook';
    }
}

function renderDrawerNoteList(containerEl, listNotes, emptyText, onSelectNote) {
    if (!containerEl) {
        return;
    }
    containerEl.innerHTML = '';

    if (listNotes.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'notebooks-empty';
        empty.textContent = emptyText;
        containerEl.appendChild(empty);
        return;
    }

    for (const note of listNotes) {
        const itemBtn = document.createElement('button');
        itemBtn.type = 'button';
        itemBtn.className = 'notebook-list-item';

        const meta = document.createElement('span');
        meta.className = 'notebook-list-meta';

        const titleEl = document.createElement('span');
        titleEl.className = 'notebook-list-title';
        titleEl.textContent = note.title || 'Untitled';

        const dateEl = document.createElement('span');
        dateEl.className = 'notebook-list-date';
        dateEl.textContent = note.date || 'Notebook';

        meta.appendChild(titleEl);
        meta.appendChild(dateEl);
        itemBtn.appendChild(meta);

        if (note.photo) {
            const thumb = document.createElement('img');
            thumb.className = 'notebook-list-thumb';
            thumb.src = note.photo;
            thumb.alt = '';
            itemBtn.appendChild(thumb);
        }

        itemBtn.addEventListener('click', () => onSelectNote(note));
        containerEl.appendChild(itemBtn);
    }
}

function renderSidebarList() {
    const activeNotes = notes.filter((n) => !n.archived);
    renderDrawerNoteList(
        notebooksListEl,
        activeNotes,
        'No notebooks yet. Click Add Notebook to begin.',
        (note) => {
            closeNotesSidebar();
            openNoteModal(note.id);
        }
    );
}

function renderArchiveList() {
    const archivedNotes = notes.filter((n) => Boolean(n.archived));
    renderDrawerNoteList(
        archiveListEl,
        archivedNotes,
        'No archived notebooks yet.',
        (note) => {
            closeArchiveSidebar();
            openNoteModal(note.id);
        }
    );
}

function openNotesSidebar() {
    closeArchiveSidebar();
    isSidebarOpen = true;
    renderSidebarList();
    notesSidebarWrapEl.classList.add('is-open');
    notesSidebarWrapEl.setAttribute('aria-hidden', 'false');
    addNotebookBtn.focus();
}

function closeNotesSidebar() {
    if (!isSidebarOpen) {
        return;
    }
    isSidebarOpen = false;
    notesSidebarWrapEl.classList.remove('is-open');
    notesSidebarWrapEl.setAttribute('aria-hidden', 'true');
}

function openArchiveSidebar() {
    if (!archiveSidebarWrapEl) {
        return;
    }
    closeNotesSidebar();
    isArchiveSidebarOpen = true;
    renderArchiveList();
    archiveSidebarWrapEl.classList.add('is-open');
    archiveSidebarWrapEl.setAttribute('aria-hidden', 'false');
    if (closeArchiveSidebarBtn) {
        closeArchiveSidebarBtn.focus();
    }
}

function closeArchiveSidebar() {
    if (!isArchiveSidebarOpen || !archiveSidebarWrapEl) {
        return;
    }
    isArchiveSidebarOpen = false;
    archiveSidebarWrapEl.classList.remove('is-open');
    archiveSidebarWrapEl.setAttribute('aria-hidden', 'true');
}

async function handleAddNotebook() {
    const now = new Date();
    const newNote = {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: '',
        date: formatNotebookDate(now),
        body: '',
        photo: null,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString()
    };

    notes.push(newNote);
    syncSphereWithNotes();
    renderSidebarList();
    await createNoteRecord(newNote);

    closeNotesSidebar();
    openNoteModal(newNote.id);
}

// --- Modal Editor, Photo Attachment & Keep/Burn Confirmation ---
function syncModalPhotoUI(note) {
    const hasPhoto = Boolean(note && note.photo);
    attachPhotoBtn.textContent = hasPhoto ? 'Change Photo' : 'Add Photo';
    removePhotoBtn.hidden = !hasPhoto;
    modalPhotoPreviewWrapEl.hidden = !hasPhoto;

    if (hasPhoto) {
        modalPhotoPreviewEl.src = note.photo;
    } else {
        modalPhotoPreviewEl.removeAttribute('src');
    }
}

function openNoteModal(noteId) {
    const note = notes.find((n) => n.id === noteId);
    if (!note) {
        return;
    }

    activeNoteId = note.id;
    hoveredNoteId = null;
    isConfirmOpen = false;
    noteCloseConfirmEl.hidden = true;
    noteCloseConfirmEl.setAttribute('aria-hidden', 'true');
    hideNoteTooltip();

    modalDateEl.textContent = note.date || 'Notebook';
    modalTitleEl.value = note.title || '';
    modalBodyEl.value = note.body || '';
    modalPhotoInputEl.value = '';
    syncModalPhotoUI(note);

    noteModalEl.hidden = false;
    noteModalEl.setAttribute('aria-hidden', 'false');
    modalTitleEl.focus();
}

function hideCloseConfirm() {
    isConfirmOpen = false;
    noteCloseConfirmEl.hidden = true;
    noteCloseConfirmEl.setAttribute('aria-hidden', 'true');
}

function requestCloseNoteModal() {
    if (activeNoteId === null) {
        return;
    }
    const activeNote = notes.find((n) => n.id === activeNoteId);
    if (activeNote) {
        persistNoteImmediate(activeNote);
    }
    if (confirmArchiveBtn) {
        confirmArchiveBtn.textContent = activeNote && activeNote.archived ? 'restore' : 'archive';
    }
    isConfirmOpen = true;
    noteCloseConfirmEl.hidden = false;
    noteCloseConfirmEl.setAttribute('aria-hidden', 'false');
    confirmKeepBtn.focus();
}

function finishClosingModal() {
    hideCloseConfirm();
    activeNoteId = null;
    noteModalEl.hidden = true;
    noteModalEl.setAttribute('aria-hidden', 'true');
}

async function handleKeepNotebook() {
    if (activeNoteId === null) {
        return;
    }
    const note = notes.find((n) => n.id === activeNoteId);
    if (note) {
        note.title = modalTitleEl.value;
        note.body = modalBodyEl.value;
        note.updatedAt = new Date().toISOString();
        await persistNoteImmediate(note);
        renderSidebarList();
        renderArchiveList();
    }
    finishClosingModal();
}

async function handleArchiveNotebook() {
    if (activeNoteId === null) {
        return;
    }
    const note = notes.find((n) => n.id === activeNoteId);
    if (note) {
        note.title = modalTitleEl.value;
        note.body = modalBodyEl.value;
        note.archived = !note.archived;
        note.updatedAt = new Date().toISOString();
        if (hoveredNoteId === note.id) {
            hoveredNoteId = null;
            hideNoteTooltip();
        }
        await persistNoteImmediate(note);
        syncSphereWithNotes();
        renderSidebarList();
        renderArchiveList();
    }
    finishClosingModal();
}

async function handleBurnNotebook() {
    if (activeNoteId === null) {
        return;
    }
    const targetId = activeNoteId;
    notes = notes.filter((n) => n.id !== targetId);
    if (hoveredNoteId === targetId) {
        hoveredNoteId = null;
        hideNoteTooltip();
    }
    await deleteNoteRecord(targetId);
    syncSphereWithNotes();
    renderSidebarList();
    renderArchiveList();
    finishClosingModal();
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
    note.updatedAt = new Date().toISOString();
    scheduleNoteSave(note);

    const item = orbitItems.find((entry) => entry.noteId === activeNoteId);
    if (item) {
        item.el.setAttribute('aria-label', `Open note: ${note.title || 'Untitled'}`);
    }
    if (hoveredNoteId === activeNoteId) {
        updateNoteTooltipContent(note);
    }
    renderSidebarList();
    renderArchiveList();
}

function resizeImageIfNeeded(dataUrl) {
    return new Promise((resolve) => {
        if (typeof Image === 'undefined') {
            resolve(dataUrl);
            return;
        }
        const img = new Image();
        img.onload = () => {
            const maxEdge = 1200;
            const w = img.naturalWidth || 0;
            const h = img.naturalHeight || 0;
            if (!w || !h || Math.max(w, h) <= maxEdge) {
                resolve(dataUrl);
                return;
            }
            const scale = maxEdge / Math.max(w, h);
            const targetW = Math.round(w * scale);
            const targetH = Math.round(h * scale);
            const canvas = document.createElement('canvas');
            canvas.width = targetW;
            canvas.height = targetH;
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                resolve(dataUrl);
                return;
            }
            ctx.drawImage(img, 0, 0, targetW, targetH);
            try {
                resolve(canvas.toDataURL('image/jpeg', 0.86));
            } catch {
                resolve(dataUrl);
            }
        };
        img.onerror = () => resolve(dataUrl);
        img.src = dataUrl;
    });
}

function handlePhotoSelected(event) {
    const file = event.target.files && event.target.files[0];
    if (!file || activeNoteId === null) {
        return;
    }
    const note = notes.find((n) => n.id === activeNoteId);
    if (!note) {
        return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
        const rawDataUrl = typeof reader.result === 'string' ? reader.result : null;
        if (!rawDataUrl) {
            return;
        }
        note.photo = await resizeImageIfNeeded(rawDataUrl);
        note.updatedAt = new Date().toISOString();
        syncModalPhotoUI(note);

        const item = orbitItems.find((entry) => entry.noteId === note.id);
        if (item) {
            applyWindowPhotoVisual(item.el, note);
        }
        renderSidebarList();
        renderArchiveList();
        await persistNoteImmediate(note);
    };
    reader.readAsDataURL(file);
}

async function handleRemovePhoto() {
    if (activeNoteId === null) {
        return;
    }
    const note = notes.find((n) => n.id === activeNoteId);
    if (!note) {
        return;
    }

    note.photo = null;
    note.updatedAt = new Date().toISOString();
    modalPhotoInputEl.value = '';
    syncModalPhotoUI(note);

    const item = orbitItems.find((entry) => entry.noteId === note.id);
    if (item) {
        applyWindowPhotoVisual(item.el, note);
    }
    renderSidebarList();
    renderArchiveList();
    await persistNoteImmediate(note);
}

async function init() {
    initAudio();
    await loadAppData();
    initSphereMotion();
    renderSidebarList();
    renderArchiveList();
    requestAnimationFrame(renderSphereFrame);
}

document.addEventListener('DOMContentLoaded', init);
musicToggleBtn.addEventListener('click', toggleMusic);

notesNavLink.addEventListener('click', (event) => {
    event.preventDefault();
    if (isSidebarOpen) {
        closeNotesSidebar();
    } else {
        openNotesSidebar();
    }
});

closeSidebarBtn.addEventListener('click', closeNotesSidebar);
notesSidebarWrapEl.addEventListener('click', (event) => {
    if (event.target.hasAttribute('data-close-sidebar')) {
        closeNotesSidebar();
    }
});
addNotebookBtn.addEventListener('click', handleAddNotebook);

if (archiveNavLink) {
    archiveNavLink.addEventListener('click', (event) => {
        event.preventDefault();
        if (isArchiveSidebarOpen) {
            closeArchiveSidebar();
        } else {
            openArchiveSidebar();
        }
    });
}

if (closeArchiveSidebarBtn) {
    closeArchiveSidebarBtn.addEventListener('click', closeArchiveSidebar);
}

if (archiveSidebarWrapEl) {
    archiveSidebarWrapEl.addEventListener('click', (event) => {
        if (event.target.hasAttribute('data-close-archive-sidebar')) {
            closeArchiveSidebar();
        }
    });
}

sphereStageEl.addEventListener('pointerdown', handleSpherePointerDown);
window.addEventListener('pointermove', handleSpherePointerMove);
window.addEventListener('pointerup', handleSpherePointerUp);
window.addEventListener('pointercancel', handleSpherePointerUp);

closeModalBtn.addEventListener('click', requestCloseNoteModal);
noteModalEl.addEventListener('click', (event) => {
    if (event.target.hasAttribute('data-close-modal')) {
        handleKeepNotebook();
    } else if (event.target.hasAttribute('data-dismiss-confirm')) {
        hideCloseConfirm();
    }
});

confirmKeepBtn.addEventListener('click', handleKeepNotebook);
if (confirmArchiveBtn) {
    confirmArchiveBtn.addEventListener('click', handleArchiveNotebook);
}
confirmBurnBtn.addEventListener('click', handleBurnNotebook);

attachPhotoBtn.addEventListener('click', () => modalPhotoInputEl.click());
modalPhotoInputEl.addEventListener('change', handlePhotoSelected);
removePhotoBtn.addEventListener('click', handleRemovePhoto);

document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
        return;
    }
    if (activeNoteId !== null) {
        if (isConfirmOpen) {
            hideCloseConfirm();
        } else {
            requestCloseNoteModal();
        }
    } else if (isSidebarOpen) {
        closeNotesSidebar();
    } else if (isArchiveSidebarOpen) {
        closeArchiveSidebar();
    }
});

modalTitleEl.addEventListener('input', handleActiveNoteEdit);
modalBodyEl.addEventListener('input', handleActiveNoteEdit);
