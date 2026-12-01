const bgMusic = document.getElementById('bg-music');
const musicToggleBtn = document.getElementById('music-toggle');

const authGateEl = document.getElementById('auth-gate');
const authThemeToggleBtn = document.getElementById('auth-theme-toggle');
const authSubtitleEl = document.getElementById('auth-subtitle');
const authTabLoginBtn = document.getElementById('auth-tab-login');
const authTabRegisterBtn = document.getElementById('auth-tab-register');
const authLoginForm = document.getElementById('auth-login-form');
const authRegisterForm = document.getElementById('auth-register-form');
const loginEmailEl = document.getElementById('login-email');
const loginEmailErrorEl = document.getElementById('login-email-error');
const loginPasswordEl = document.getElementById('login-password');
const loginPasswordErrorEl = document.getElementById('login-password-error');
const loginErrorEl = document.getElementById('login-error');
const loginSubmitBtn = document.getElementById('login-submit-btn');
const registerNameEl = document.getElementById('register-name');
const registerNameErrorEl = document.getElementById('register-name-error');
const registerDobEl = document.getElementById('register-dob');
const registerDobErrorEl = document.getElementById('register-dob-error');
const registerEmailEl = document.getElementById('register-email');
const registerEmailErrorEl = document.getElementById('register-email-error');
const registerPasswordEl = document.getElementById('register-password');
const registerPasswordErrorEl = document.getElementById('register-password-error');
const registerConfirmPasswordEl = document.getElementById('register-confirm-password');
const registerConfirmPasswordErrorEl = document.getElementById('register-confirm-password-error');
const registerErrorEl = document.getElementById('register-error');
const registerSubmitBtn = document.getElementById('register-submit-btn');
const authSwitchToRegisterBtn = document.getElementById('auth-switch-to-register');
const authSwitchToLoginBtn = document.getElementById('auth-switch-to-login');

const prefUserNameEl = document.getElementById('pref-user-name');
const prefUserEmailEl = document.getElementById('pref-user-email');
const signOutBtn = document.getElementById('sign-out-btn');

const notesNavLink = document.getElementById('notes-nav-link');
const notesSidebarWrapEl = document.getElementById('notes-sidebar-wrap');
const notesSidebarTitleEl = document.getElementById('notes-sidebar-title');
const closeSidebarBtn = document.getElementById('close-sidebar-btn');
const addNotebookBtn = document.getElementById('add-notebook-btn');
const notebooksListEl = document.getElementById('notebooks-list');

const archiveNavLink = document.getElementById('archive-nav-link');
const archiveSidebarWrapEl = document.getElementById('archive-sidebar-wrap');
const closeArchiveSidebarBtn = document.getElementById('close-archive-sidebar-btn');
const archiveListEl = document.getElementById('archive-list');

const preferencesNavLink = document.getElementById('preferences-nav-link');
const preferencesSidebarWrapEl = document.getElementById('preferences-sidebar-wrap');
const closePreferencesSidebarBtn = document.getElementById('close-preferences-sidebar-btn');
const darkModeToggleBtn = document.getElementById('dark-mode-toggle');
const customFontInputEl = document.getElementById('custom-font-input');
const uploadFontBtn = document.getElementById('upload-font-btn');
const resetFontBtn = document.getElementById('reset-font-btn');
const customFontStatusEl = document.getElementById('custom-font-status');
const customFontMessageEl = document.getElementById('custom-font-message');

const sphereStageEl = document.getElementById('sphere-stage');
const sphereOrbitEl = document.getElementById('sphere-orbit');
const journalNavLink = document.getElementById('journal-nav-link');
const journalSphereStageEl = document.getElementById('journal-sphere-stage');
const journalSphereOrbitEl = document.getElementById('journal-sphere-orbit');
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

const journalModalEl = document.getElementById('journal-modal');
const journalModalTitleEl = document.getElementById('journal-modal-title');
const journalModalBodyEl = document.getElementById('journal-modal-body');
const journalModalDateEl = document.getElementById('journal-modal-date');
const closeJournalModalBtn = document.getElementById('close-journal-modal-btn');
const journalFontSizeSlider = document.getElementById('journal-font-size-slider');
const journalFontSizeLabel = document.getElementById('journal-font-size-label');
const journalFontFamilyBtn = document.getElementById('journal-font-family-btn');
const journalAlignButtons = [
    document.getElementById('journal-align-left'),
    document.getElementById('journal-align-center'),
    document.getElementById('journal-align-right')
].filter(Boolean);
const journalBoldBtn = document.getElementById('journal-bold-btn');
const journalItalicBtn = document.getElementById('journal-italic-btn');
const journalEmojiBtn = document.getElementById('journal-emoji-btn');
const journalEmojiPickerEl = document.getElementById('journal-emoji-picker');
const journalPhotoInputEl = document.getElementById('journal-photo-input');
const journalAttachPhotoBtn = document.getElementById('journal-attach-photo-btn');
const journalRemovePhotoBtn = document.getElementById('journal-remove-photo-btn');
const journalPhotoPreviewWrapEl = document.getElementById('journal-photo-preview-wrap');
const journalPhotoPreviewEl = document.getElementById('journal-photo-preview');
const journalCloseConfirmEl = document.getElementById('journal-close-confirm');
const journalConfirmKeepBtn = document.getElementById('journal-confirm-keep-btn');
const journalConfirmBurnBtn = document.getElementById('journal-confirm-burn-btn');

const TARGET_VOLUME = 0.85;
const FADE_DURATION_MS = 900;
const FALLBACK_STORAGE_KEY = 'oria_app_data_v2';
const FALLBACK_USERS_KEY = 'oria_fallback_users_v1';
const FALLBACK_SESSION_KEY = 'oria_fallback_session_v1';
const FALLBACK_USER_DATA_PREFIX = 'oria_user_data_v1:';
const AUTH_THEME_KEY = 'oria_auth_theme_v1';
const LEGACY_DEMO_STORAGE_KEY = 'oria_journal_notes_v1';

const ANGULAR_SPEED = 0.24; // radians/sec
const DRAG_THRESHOLD_PX = 5;
const NOTEBOOK_FONT_STYLE_ID = 'oria-notebook-custom-font';
const DEFAULT_NOTEBOOK_FONT_STACK = "'Boska', Georgia, serif";
const JOURNAL_FONT_PRESETS = [
    { key: 'boska', label: 'Boska', stack: "'Boska', Georgia, serif" },
    { key: 'georgia', label: 'Serif', stack: "Georgia, 'Times New Roman', serif" },
    { key: 'sans', label: 'Sans', stack: "system-ui, -apple-system, 'Segoe UI', sans-serif" },
    { key: 'mono', label: 'Mono', stack: "'Courier New', Courier, monospace" }
];
const JOURNAL_EMOJIS = [
    '✨', '🌙', '☀️', '☁️', '🌿',
    '🌸', '🌊', '🔥', '🍂', '📖',
    '☕', '🎧', '💭', '🤍', '🖤',
    '🫶', '📸', '🏔️', '🌃', '🐑'
];

let isAudioActive = false;
let fadeAnimationId = null;

let currentUser = null;
let authMode = 'login';
let sphereLoopStarted = false;

let notes = [];
let journals = [];
let preferences = {};
let apiAvailable = false;
let saveDebounceTimer = null;
let journalSaveDebounceTimer = null;

let activeMode = 'notes';
let pendingTargetMode = null;
let modeTransitionTimer = null;
let modeTransitionSeq = 0;
let isModeTransitioning = false;
let activeNoteId = null;
let activeJournalId = null;
let hoveredNoteId = null;
let hoveredJournalId = null;
let isSidebarOpen = false;
let isArchiveSidebarOpen = false;
let isPreferencesSidebarOpen = false;
let isConfirmOpen = false;
let isJournalConfirmOpen = false;
let isEmojiPickerOpen = false;

let orbitItems = [];
let sphereQuat = [1, 0, 0, 0];
let autoAxis = [0, 1, 0];
let journalOrbitItems = [];
let journalSphereQuat = [1, 0, 0, 0];
let journalAutoAxis = [0, 1, 0];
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

// --- Auth & Per-User JSON Persistence (notes.json API + localStorage fallback) ---
function readAuthThemePreference() {
    try {
        return localStorage.getItem(AUTH_THEME_KEY) === 'dark';
    } catch {
        return false;
    }
}

function writeAuthThemePreference(isDark) {
    try {
        localStorage.setItem(AUTH_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
        // Ignore storage errors gracefully.
    }
}

function syncAuthThemeButton(isDark) {
    if (!authThemeToggleBtn) {
        return;
    }
    authThemeToggleBtn.setAttribute('aria-pressed', String(Boolean(isDark)));
    authThemeToggleBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
}

function defaultUserData() {
    return {
        notes: [],
        journals: [],
        preferences: {
            audioActive: false,
            darkMode: false,
            notebookFontName: null,
            notebookFontDataUrl: null
        }
    };
}

function getFallbackUserDataKey(userId) {
    return `${FALLBACK_USER_DATA_PREFIX}${userId}`;
}

function readFallbackUsers() {
    try {
        const raw = localStorage.getItem(FALLBACK_USERS_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function writeFallbackUsers(usersList) {
    try {
        localStorage.setItem(FALLBACK_USERS_KEY, JSON.stringify(usersList));
    } catch {
        // Ignore storage errors gracefully.
    }
}

function readFallbackStorage(userId = currentUser && currentUser.id) {
    if (!userId) {
        return defaultUserData();
    }
    try {
        const raw = localStorage.getItem(getFallbackUserDataKey(userId));
        if (raw) {
            const parsed = JSON.parse(raw);
            return {
                notes: Array.isArray(parsed.notes) ? parsed.notes : [],
                journals: Array.isArray(parsed.journals) ? parsed.journals : [],
                preferences: parsed.preferences && typeof parsed.preferences === 'object' ? parsed.preferences : {}
            };
        }
    } catch {
        // Ignore storage errors gracefully.
    }
    return defaultUserData();
}

function writeFallbackStorage(userId = currentUser && currentUser.id, dataObj = { notes, journals, preferences }) {
    if (!userId) {
        return;
    }
    try {
        localStorage.setItem(getFallbackUserDataKey(userId), JSON.stringify(dataObj));
    } catch {
        // Ignore quota/private mode errors gracefully.
    }
}

async function hashClientPassword(password, salt) {
    const input = `${salt}:${password}`;
    if (typeof crypto !== 'undefined' && crypto.subtle && typeof TextEncoder !== 'undefined') {
        const encoded = new TextEncoder().encode(input);
        const digest = await crypto.subtle.digest('SHA-256', encoded);
        return Array.from(new Uint8Array(digest))
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('');
    }
    let hash = 2166136261;
    for (let i = 0; i < input.length; i++) {
        hash ^= input.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return `fnv-${(hash >>> 0).toString(16)}`;
}

function setAuthError(el, message) {
    if (!el) {
        return;
    }
    if (message) {
        el.textContent = message;
        el.hidden = false;
    } else {
        el.textContent = '';
        el.hidden = true;
    }
}

function setFieldInvalid(inputEl, errorEl, message, shake = true) {
    if (inputEl) {
        inputEl.classList.add('is-invalid');
        inputEl.setAttribute('aria-invalid', 'true');
        if (shake) {
            inputEl.classList.remove('is-shaking');
            void inputEl.offsetWidth;
            inputEl.classList.add('is-shaking');
            inputEl.addEventListener(
                'animationend',
                () => {
                    inputEl.classList.remove('is-shaking');
                },
                { once: true }
            );
        }
    }
    if (errorEl) {
        if (message) {
            errorEl.textContent = message;
            errorEl.hidden = false;
        } else {
            errorEl.textContent = '';
            errorEl.hidden = true;
        }
    }
}

function clearFieldInvalid(inputEl, errorEl) {
    if (inputEl) {
        inputEl.classList.remove('is-invalid', 'is-shaking');
        inputEl.removeAttribute('aria-invalid');
    }
    if (errorEl) {
        errorEl.textContent = '';
        errorEl.hidden = true;
    }
}

function clearAllAuthFieldErrors() {
    clearFieldInvalid(loginEmailEl, loginEmailErrorEl);
    clearFieldInvalid(loginPasswordEl, loginPasswordErrorEl);
    clearFieldInvalid(registerNameEl, registerNameErrorEl);
    clearFieldInvalid(registerDobEl, registerDobErrorEl);
    clearFieldInvalid(registerEmailEl, registerEmailErrorEl);
    clearFieldInvalid(registerPasswordEl, registerPasswordErrorEl);
    clearFieldInvalid(registerConfirmPasswordEl, registerConfirmPasswordErrorEl);
    setAuthError(loginErrorEl, '');
    setAuthError(registerErrorEl, '');
}

function setAuthMode(mode) {
    authMode = mode === 'register' ? 'register' : 'login';
    const isRegister = authMode === 'register';

    if (authTabLoginBtn) {
        authTabLoginBtn.classList.toggle('is-active', !isRegister);
        authTabLoginBtn.setAttribute('aria-selected', String(!isRegister));
    }
    if (authTabRegisterBtn) {
        authTabRegisterBtn.classList.toggle('is-active', isRegister);
        authTabRegisterBtn.setAttribute('aria-selected', String(isRegister));
    }
    if (authLoginForm) {
        authLoginForm.hidden = isRegister;
    }
    if (authRegisterForm) {
        authRegisterForm.hidden = !isRegister;
    }
    if (authSubtitleEl) {
        authSubtitleEl.textContent = isRegister
            ? 'Create an account to keep your notes & journals private'
            : 'Sign in to open your private notes & journals';
    }

    clearAllAuthFieldErrors();

    if (isRegister && registerNameEl) {
        registerNameEl.focus();
    } else if (!isRegister && loginEmailEl) {
        loginEmailEl.focus();
    }
}

function stopAudioForSignOut() {
    if (fadeAnimationId !== null) {
        cancelAnimationFrame(fadeAnimationId);
        fadeAnimationId = null;
    }
    isAudioActive = false;
    if (musicToggleBtn) {
        musicToggleBtn.setAttribute('aria-pressed', 'false');
        musicToggleBtn.classList.remove('is-playing');
    }
    if (bgMusic) {
        bgMusic.volume = 0;
        bgMusic.muted = true;
    }
}

function updateAccountSummaryUI(user) {
    if (prefUserNameEl) {
        prefUserNameEl.textContent = user && user.name ? user.name : 'Signed in';
    }
    if (prefUserEmailEl) {
        prefUserEmailEl.textContent = user && user.email ? user.email : '';
    }
}

function enterAuthenticatedWorkspace(user, payload) {
    currentUser = user;
    const safePayload = payload && typeof payload === 'object' ? payload : defaultUserData();
    notes = Array.isArray(safePayload.notes) ? safePayload.notes : [];
    journals = Array.isArray(safePayload.journals) ? safePayload.journals : [];
    preferences = safePayload.preferences && typeof safePayload.preferences === 'object'
        ? safePayload.preferences
        : {};

    writeFallbackStorage(user.id, { notes, journals, preferences });
    updateAccountSummaryUI(user);
    applyPreferences(preferences);
    syncSphereWithNotes();
    syncSphereWithJournals();
    renderSidebarList();
    renderArchiveList();
    setActiveMode('notes');

    if (authGateEl) {
        authGateEl.hidden = true;
        authGateEl.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('is-auth-locked');
    if (typeof window.scrollTo === 'function') {
        window.scrollTo(0, 0);
    }
}

function clearModeTransitionState() {
    modeTransitionSeq += 1;
    if (modeTransitionTimer !== null) {
        clearTimeout(modeTransitionTimer);
        modeTransitionTimer = null;
    }
    pendingTargetMode = null;
    isModeTransitioning = false;
    if (sphereStageEl) {
        sphereStageEl.classList.remove('is-transitioning-out', 'is-transitioning-in');
    }
    if (journalSphereStageEl) {
        journalSphereStageEl.classList.remove('is-transitioning-out', 'is-transitioning-in');
    }
}

function lockToAuthGate(noticeMessage = '') {
    clearModeTransitionState();
    if (saveDebounceTimer !== null) {
        clearTimeout(saveDebounceTimer);
        saveDebounceTimer = null;
    }
    if (journalSaveDebounceTimer !== null) {
        clearTimeout(journalSaveDebounceTimer);
        journalSaveDebounceTimer = null;
    }

    hideNoteTooltip();
    closeAllDrawers();
    finishClosingModal();
    finishClosingJournalModal();
    stopAudioForSignOut();

    currentUser = null;
    notes = [];
    journals = [];
    preferences = {};
    orbitItems = [];
    journalOrbitItems = [];
    hoveredNoteId = null;
    hoveredJournalId = null;

    if (sphereOrbitEl) {
        sphereOrbitEl.innerHTML = '';
    }
    if (journalSphereOrbitEl) {
        journalSphereOrbitEl.innerHTML = '';
    }
    if (notebooksListEl) {
        notebooksListEl.innerHTML = '';
    }
    if (archiveListEl) {
        archiveListEl.innerHTML = '';
    }

    applyCustomNotebookFont(null, null);
    const authDark = readAuthThemePreference();
    applyDarkMode(authDark);
    syncAuthThemeButton(authDark);
    updateAccountSummaryUI(null);

    if (authLoginForm) {
        authLoginForm.reset();
    }
    if (authRegisterForm) {
        authRegisterForm.reset();
    }

    document.body.classList.add('is-auth-locked');
    if (authGateEl) {
        authGateEl.hidden = false;
        authGateEl.setAttribute('aria-hidden', 'false');
    }
    setAuthMode('login');
    if (noticeMessage) {
        setAuthError(loginErrorEl, noticeMessage);
    }
}

async function apiFetch(url, options = {}) {
    const response = await fetch(url, {
        credentials: 'same-origin',
        ...options
    });
    if (response.status === 401 && !url.startsWith('/api/auth/')) {
        lockToAuthGate('Session ended. Please sign in again.');
    }
    return response;
}

async function loadAuthenticatedAppData() {
    // Clear legacy shared storage keys so one account's data is never reused for another.
    try {
        localStorage.removeItem(LEGACY_DEMO_STORAGE_KEY);
        localStorage.removeItem(FALLBACK_STORAGE_KEY);
    } catch {
        // Ignore storage errors gracefully.
    }

    if (typeof fetch === 'function') {
        try {
            const meRes = await fetch('/api/auth/me', {
                cache: 'no-store',
                credentials: 'same-origin'
            });
            if (meRes.ok) {
                apiAvailable = true;
                const mePayload = await meRes.json();
                if (mePayload && mePayload.authenticated && mePayload.user) {
                    const dataRes = await fetch('/api/data', {
                        cache: 'no-store',
                        credentials: 'same-origin'
                    });
                    if (dataRes.ok) {
                        const dataPayload = await dataRes.json();
                        enterAuthenticatedWorkspace(mePayload.user, dataPayload);
                        return;
                    }
                }
                lockToAuthGate();
                return;
            }
        } catch {
            // Fall back to localStorage when opened without the Node server.
        }
    }

    apiAvailable = false;
    let fallbackUser = null;
    try {
        const sessionUserId = localStorage.getItem(FALLBACK_SESSION_KEY);
        if (sessionUserId) {
            const users = readFallbackUsers();
            fallbackUser = users.find((u) => u.id === sessionUserId) || null;
        }
    } catch {
        fallbackUser = null;
    }

    if (fallbackUser) {
        const userPayload = readFallbackStorage(fallbackUser.id);
        enterAuthenticatedWorkspace(fallbackUser, userPayload);
    } else {
        lockToAuthGate();
    }
}

function flagLoginCredentialsInvalid(message = 'Incorrect email or password. Please check both fields and try again.') {
    setFieldInvalid(loginEmailEl, loginEmailErrorEl, '');
    setFieldInvalid(loginPasswordEl, loginPasswordErrorEl, message);
    if (loginPasswordEl) {
        loginPasswordEl.focus();
    }
}

async function handleLoginSubmit(event) {
    event.preventDefault();
    if (!authLoginForm) {
        return;
    }
    clearFieldInvalid(loginEmailEl, loginEmailErrorEl);
    clearFieldInvalid(loginPasswordEl, loginPasswordErrorEl);
    setAuthError(loginErrorEl, '');

    const email = loginEmailEl ? loginEmailEl.value.trim().toLowerCase() : '';
    const password = loginPasswordEl ? loginPasswordEl.value : '';
    let firstInvalidEl = null;

    if (!email) {
        setFieldInvalid(loginEmailEl, loginEmailErrorEl, 'Enter your email address.');
        firstInvalidEl = firstInvalidEl || loginEmailEl;
    } else if (!isLegitimateEmail(email)) {
        setFieldInvalid(loginEmailEl, loginEmailErrorEl, 'Enter a valid email address (e.g. name@example.com).');
        firstInvalidEl = firstInvalidEl || loginEmailEl;
    }

    if (!password) {
        setFieldInvalid(loginPasswordEl, loginPasswordErrorEl, 'Enter your password.');
        firstInvalidEl = firstInvalidEl || loginPasswordEl;
    }

    if (firstInvalidEl) {
        firstInvalidEl.focus();
        return;
    }

    if (loginSubmitBtn) {
        loginSubmitBtn.disabled = true;
    }
    try {
        if (typeof fetch === 'function') {
            try {
                const res = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'same-origin',
                    body: JSON.stringify({ email, password })
                });
                const payload = await res.json().catch(() => ({}));
                apiAvailable = true;
                if (!res.ok) {
                    flagLoginCredentialsInvalid(payload.error || 'Incorrect email or password. Please check both fields and try again.');
                    return;
                }
                enterAuthenticatedWorkspace(payload.user, payload.data);
                return;
            } catch (err) {
                if (apiAvailable) {
                    setAuthError(loginErrorEl, 'Unable to reach server. Please try again.');
                    return;
                }
            }
        }

        // Offline localStorage fallback login
        const users = readFallbackUsers();
        const user = users.find((u) => u.email === email);
        if (!user) {
            flagLoginCredentialsInvalid();
            return;
        }
        const computed = await hashClientPassword(password, user.salt || '');
        if (computed !== user.passwordHash) {
            flagLoginCredentialsInvalid();
            return;
        }
        localStorage.setItem(FALLBACK_SESSION_KEY, user.id);
        enterAuthenticatedWorkspace(user, readFallbackStorage(user.id));
    } finally {
        if (loginSubmitBtn) {
            loginSubmitBtn.disabled = false;
        }
    }
}

function isValidPersonName(name) {
    if (typeof name !== 'string') {
        return false;
    }
    const trimmed = name.trim();
    if (!trimmed || /\d/.test(trimmed)) {
        return false;
    }
    return /\p{L}/u.test(trimmed);
}

function isLegitimateEmail(email) {
    if (typeof email !== 'string') {
        return false;
    }
    const trimmed = email.trim();
    if (!trimmed || trimmed.length > 254 || trimmed.includes('..')) {
        return false;
    }
    const atIndex = trimmed.indexOf('@');
    if (atIndex <= 0) {
        return false;
    }
    const local = trimmed.slice(0, atIndex);
    if (local.startsWith('.') || local.endsWith('.')) {
        return false;
    }
    return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/.test(trimmed);
}

function isStrongPassword(password) {
    if (typeof password !== 'string' || password.length < 5) {
        return false;
    }
    return /\d/.test(password) && /[^A-Za-z0-9\s]/.test(password);
}

async function handleRegisterSubmit(event) {
    event.preventDefault();
    if (!authRegisterForm) {
        return;
    }
    clearFieldInvalid(registerNameEl, registerNameErrorEl);
    clearFieldInvalid(registerDobEl, registerDobErrorEl);
    clearFieldInvalid(registerEmailEl, registerEmailErrorEl);
    clearFieldInvalid(registerPasswordEl, registerPasswordErrorEl);
    clearFieldInvalid(registerConfirmPasswordEl, registerConfirmPasswordErrorEl);
    setAuthError(registerErrorEl, '');

    const name = registerNameEl ? registerNameEl.value.trim() : '';
    const dob = registerDobEl ? registerDobEl.value.trim() : '';
    const email = registerEmailEl ? registerEmailEl.value.trim().toLowerCase() : '';
    const password = registerPasswordEl ? registerPasswordEl.value : '';
    const confirmPassword = registerConfirmPasswordEl ? registerConfirmPasswordEl.value : '';

    let firstInvalidEl = null;

    if (!name) {
        setFieldInvalid(registerNameEl, registerNameErrorEl, 'Enter your name (cannot be blank).');
        firstInvalidEl = firstInvalidEl || registerNameEl;
    } else if (!isValidPersonName(name)) {
        setFieldInvalid(
            registerNameEl,
            registerNameErrorEl,
            'Use letters only — name cannot contain numbers or only spaces.'
        );
        firstInvalidEl = firstInvalidEl || registerNameEl;
    }

    if (!dob || Number.isNaN(Date.parse(dob))) {
        setFieldInvalid(registerDobEl, registerDobErrorEl, 'Select your date of birth.');
        firstInvalidEl = firstInvalidEl || registerDobEl;
    }

    if (!email) {
        setFieldInvalid(registerEmailEl, registerEmailErrorEl, 'Enter your email address.');
        firstInvalidEl = firstInvalidEl || registerEmailEl;
    } else if (!isLegitimateEmail(email)) {
        setFieldInvalid(
            registerEmailEl,
            registerEmailErrorEl,
            'Enter a legitimate email address (e.g. name@example.com).'
        );
        firstInvalidEl = firstInvalidEl || registerEmailEl;
    }

    if (!password) {
        setFieldInvalid(
            registerPasswordEl,
            registerPasswordErrorEl,
            'Create a password (at least 5 characters, a number, and a special symbol).'
        );
        firstInvalidEl = firstInvalidEl || registerPasswordEl;
    } else if (!isStrongPassword(password)) {
        setFieldInvalid(
            registerPasswordEl,
            registerPasswordErrorEl,
            'Use at least 5 characters, including a number and a special symbol.'
        );
        firstInvalidEl = firstInvalidEl || registerPasswordEl;
    }

    if (!confirmPassword) {
        setFieldInvalid(
            registerConfirmPasswordEl,
            registerConfirmPasswordErrorEl,
            'Re-enter your password to confirm.'
        );
        firstInvalidEl = firstInvalidEl || registerConfirmPasswordEl;
    } else if (password && password !== confirmPassword) {
        setFieldInvalid(
            registerConfirmPasswordEl,
            registerConfirmPasswordErrorEl,
            'Passwords do not match — enter the same password.'
        );
        firstInvalidEl = firstInvalidEl || registerConfirmPasswordEl;
    }

    if (firstInvalidEl) {
        firstInvalidEl.focus();
        return;
    }

    if (registerSubmitBtn) {
        registerSubmitBtn.disabled = true;
    }
    try {
        if (typeof fetch === 'function') {
            try {
                const res = await fetch('/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'same-origin',
                    body: JSON.stringify({ name, dob, email, password, confirmPassword })
                });
                const payload = await res.json().catch(() => ({}));
                apiAvailable = true;
                if (!res.ok) {
                    const errMsg = payload.error || 'Could not create account.';
                    if (/email/i.test(errMsg)) {
                        setFieldInvalid(registerEmailEl, registerEmailErrorEl, errMsg);
                        if (registerEmailEl) {
                            registerEmailEl.focus();
                        }
                    } else if (/name/i.test(errMsg)) {
                        setFieldInvalid(registerNameEl, registerNameErrorEl, errMsg);
                        if (registerNameEl) {
                            registerNameEl.focus();
                        }
                    } else if (/match/i.test(errMsg)) {
                        setFieldInvalid(registerConfirmPasswordEl, registerConfirmPasswordErrorEl, errMsg);
                        if (registerConfirmPasswordEl) {
                            registerConfirmPasswordEl.focus();
                        }
                    } else if (/password/i.test(errMsg)) {
                        setFieldInvalid(registerPasswordEl, registerPasswordErrorEl, errMsg);
                        if (registerPasswordEl) {
                            registerPasswordEl.focus();
                        }
                    } else {
                        setAuthError(registerErrorEl, errMsg);
                    }
                    return;
                }
                enterAuthenticatedWorkspace(payload.user, payload.data);
                return;
            } catch {
                if (apiAvailable) {
                    setAuthError(registerErrorEl, 'Unable to reach server. Please try again.');
                    return;
                }
            }
        }

        // Offline localStorage fallback registration
        const users = readFallbackUsers();
        if (users.some((u) => u.email === email)) {
            setFieldInvalid(
                registerEmailEl,
                registerEmailErrorEl,
                'An account with this email already exists. Try signing in instead.'
            );
            if (registerEmailEl) {
                registerEmailEl.focus();
            }
            return;
        }
        const salt = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
        const passwordHash = await hashClientPassword(password, salt);
        const newUser = {
            id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name,
            dob,
            email,
            salt,
            passwordHash,
            createdAt: new Date().toISOString()
        };
        users.push(newUser);
        writeFallbackUsers(users);
        const emptyData = defaultUserData();
        writeFallbackStorage(newUser.id, emptyData);
        localStorage.setItem(FALLBACK_SESSION_KEY, newUser.id);
        enterAuthenticatedWorkspace(newUser, emptyData);
    } finally {
        if (registerSubmitBtn) {
            registerSubmitBtn.disabled = false;
        }
    }
}

async function handleSignOut() {
    if (apiAvailable && typeof fetch === 'function') {
        try {
            await fetch('/api/auth/logout', {
                method: 'POST',
                credentials: 'same-origin'
            });
        } catch {
            // Proceed with local lock even if offline.
        }
    }
    try {
        localStorage.removeItem(FALLBACK_SESSION_KEY);
    } catch {
        // Ignore storage errors gracefully.
    }
    lockToAuthGate();
}

async function persistPreferences(nextPreferences) {
    if (!currentUser) {
        return;
    }
    writeFallbackStorage();
    if (!apiAvailable || typeof fetch !== 'function') {
        return;
    }
    try {
        await apiFetch('/api/preferences', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nextPreferences)
        });
    } catch {
        // Fallback already written.
    }
}

async function createCollectionRecord(basePath, record) {
    if (!currentUser) {
        return;
    }
    writeFallbackStorage();
    if (!apiAvailable || typeof fetch !== 'function') {
        return;
    }
    try {
        await apiFetch(basePath, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record)
        });
    } catch {
        // Fallback already written.
    }
}

async function persistCollectionImmediate(basePath, record, timerRef) {
    if (!record || !currentUser) {
        return;
    }
    if (timerRef === 'note' && saveDebounceTimer !== null) {
        clearTimeout(saveDebounceTimer);
        saveDebounceTimer = null;
    } else if (timerRef === 'journal' && journalSaveDebounceTimer !== null) {
        clearTimeout(journalSaveDebounceTimer);
        journalSaveDebounceTimer = null;
    }
    writeFallbackStorage();
    if (!apiAvailable || typeof fetch !== 'function') {
        return;
    }
    try {
        await apiFetch(`${basePath}/${encodeURIComponent(record.id)}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record)
        });
    } catch {
        // Fallback already written.
    }
}

async function deleteCollectionRecord(basePath, recordId, timerRef) {
    if (!currentUser) {
        return;
    }
    if (timerRef === 'note' && saveDebounceTimer !== null) {
        clearTimeout(saveDebounceTimer);
        saveDebounceTimer = null;
    } else if (timerRef === 'journal' && journalSaveDebounceTimer !== null) {
        clearTimeout(journalSaveDebounceTimer);
        journalSaveDebounceTimer = null;
    }
    writeFallbackStorage();
    if (!apiAvailable || typeof fetch !== 'function') {
        return;
    }
    try {
        await apiFetch(`${basePath}/${encodeURIComponent(recordId)}`, {
            method: 'DELETE'
        });
    } catch {
        // Fallback already updated.
    }
}

function createNoteRecord(note) {
    return createCollectionRecord('/api/notes', note);
}

function persistNoteImmediate(note) {
    return persistCollectionImmediate('/api/notes', note, 'note');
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

function deleteNoteRecord(noteId) {
    return deleteCollectionRecord('/api/notes', noteId, 'note');
}

function createJournalRecord(journal) {
    return createCollectionRecord('/api/journals', journal);
}

function persistJournalImmediate(journal) {
    return persistCollectionImmediate('/api/journals', journal, 'journal');
}

function scheduleJournalSave(journal) {
    writeFallbackStorage();
    if (!apiAvailable) {
        return;
    }
    if (journalSaveDebounceTimer !== null) {
        clearTimeout(journalSaveDebounceTimer);
    }
    journalSaveDebounceTimer = setTimeout(() => {
        journalSaveDebounceTimer = null;
        persistJournalImmediate(journal);
    }, 180);
}

function deleteJournalRecord(journalId) {
    return deleteCollectionRecord('/api/journals', journalId, 'journal');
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

function getActiveSphereOrbitEl() {
    return activeMode === 'journal' && journalSphereOrbitEl ? journalSphereOrbitEl : sphereOrbitEl;
}

function getSphereRadius(orbitEl = getActiveSphereOrbitEl()) {
    const stageRect = orbitEl.parentElement.getBoundingClientRect();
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

function buildSphereItems(orbitEl, listItems, labelPrefix, onOpen, onEnter, onLeave) {
    if (!orbitEl) {
        return [];
    }
    orbitEl.innerHTML = '';
    const points = generateSpherePoints(listItems.length);

    return listItems.map((entry, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'note-window';
        button.setAttribute('aria-label', `${labelPrefix}: ${entry.title || 'Untitled'}`);
        applyWindowPhotoVisual(button, entry);

        button.addEventListener('click', (event) => {
            if (suppressNextClick) {
                event.preventDefault();
                event.stopPropagation();
                suppressNextClick = false;
                return;
            }
            onOpen(entry.id);
        });
        button.addEventListener('mouseenter', () => onEnter(entry.id));
        button.addEventListener('mouseleave', () => onLeave(entry.id));

        orbitEl.appendChild(button);

        return {
            noteId: entry.id,
            el: button,
            basePos: points[index],
            screenX: 0,
            screenY: 0
        };
    });
}

function syncSphereWithNotes() {
    const activeNotes = notes.filter((n) => !n.archived);
    if (hoveredNoteId !== null && !activeNotes.some((n) => n.id === hoveredNoteId)) {
        hoveredNoteId = null;
        if (activeMode === 'notes') {
            hideNoteTooltip();
        }
    }

    orbitItems = buildSphereItems(
        sphereOrbitEl,
        activeNotes,
        'Open note',
        openNoteModal,
        (id) => {
            hoveredNoteId = id;
            updateNoteTooltipContent(notes.find((n) => n.id === id));
        },
        (id) => {
            if (hoveredNoteId === id) {
                hoveredNoteId = null;
                hideNoteTooltip();
            }
        }
    );
}

function syncSphereWithJournals() {
    if (!journalSphereOrbitEl) {
        return;
    }
    if (hoveredJournalId !== null && !journals.some((j) => j.id === hoveredJournalId)) {
        hoveredJournalId = null;
        if (activeMode === 'journal') {
            hideNoteTooltip();
        }
    }

    journalOrbitItems = buildSphereItems(
        journalSphereOrbitEl,
        journals,
        'Open journal',
        openJournalModal,
        (id) => {
            hoveredJournalId = id;
            updateNoteTooltipContent(journals.find((j) => j.id === id));
        },
        (id) => {
            if (hoveredJournalId === id) {
                hoveredJournalId = null;
                hideNoteTooltip();
            }
        }
    );
}

function initSphereMotion() {
    autoAxis = randomUnitVector();
    sphereQuat = quatFromAxisAngle(randomUnitVector(), Math.random() * Math.PI * 2);
    journalAutoAxis = randomUnitVector();
    journalSphereQuat = quatFromAxisAngle(randomUnitVector(), Math.random() * Math.PI * 2);
    syncSphereWithNotes();
    syncSphereWithJournals();
}

function renderSphereCollection(items, quat, orbitEl, hoveredId, lookupFn) {
    const radius = getSphereRadius(orbitEl);
    const perspective = 900;
    let hoveredItem = null;

    for (const item of items) {
        const unitPos = rotateVecByQuat(item.basePos, quat);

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

        if (item.noteId === hoveredId) {
            hoveredItem = item;
        }
    }

    const modalClosed = activeNoteId === null && activeJournalId === null;
    if (hoveredItem && modalClosed && !isGrabbed && !isModeTransitioning) {
        const hoveredEntry = lookupFn(hoveredItem.noteId);
        if (hoveredEntry) {
            updateNoteTooltipContent(hoveredEntry);
            noteTooltipEl.classList.add('is-visible');
            noteTooltipEl.setAttribute('aria-hidden', 'false');
            positionNoteTooltip(hoveredItem.el, hoveredItem.screenX, hoveredItem.screenY);
        }
    } else {
        hideNoteTooltip();
    }
}

function renderSphereFrame(timestamp) {
    if (lastFrameTimestamp === null) {
        lastFrameTimestamp = timestamp;
    }
    const dt = Math.min((timestamp - lastFrameTimestamp) / 1000, 0.05);
    lastFrameTimestamp = timestamp;

    const modalClosed = activeNoteId === null && activeJournalId === null;

    if (activeMode === 'journal' && journalSphereOrbitEl) {
        if (!isGrabbed && modalClosed && journalOrbitItems.length > 0) {
            const deltaQuat = quatFromAxisAngle(journalAutoAxis, ANGULAR_SPEED * dt);
            journalSphereQuat = quatNormalize(quatMultiply(deltaQuat, journalSphereQuat));
        }
        renderSphereCollection(
            journalOrbitItems,
            journalSphereQuat,
            journalSphereOrbitEl,
            hoveredJournalId,
            (id) => journals.find((j) => j.id === id)
        );
    } else {
        if (!isGrabbed && modalClosed && orbitItems.length > 0) {
            const deltaQuat = quatFromAxisAngle(autoAxis, ANGULAR_SPEED * dt);
            sphereQuat = quatNormalize(quatMultiply(deltaQuat, sphereQuat));
        }
        renderSphereCollection(
            orbitItems,
            sphereQuat,
            sphereOrbitEl,
            hoveredNoteId,
            (id) => notes.find((n) => n.id === id)
        );
    }

    requestAnimationFrame(renderSphereFrame);
}

// --- Grab-to-Rotate Sphere Controls ---
function setActiveSphereGrabbing(grabbing) {
    const activeStage = activeMode === 'journal' && journalSphereStageEl ? journalSphereStageEl : sphereStageEl;
    if (activeStage) {
        activeStage.classList.toggle('is-grabbing', grabbing);
    }
    if (!grabbing && sphereStageEl && journalSphereStageEl) {
        sphereStageEl.classList.remove('is-grabbing');
        journalSphereStageEl.classList.remove('is-grabbing');
    }
}

function handleSpherePointerDown(event) {
    if (
        !currentUser ||
        document.body.classList.contains('is-auth-locked') ||
        activeNoteId !== null ||
        activeJournalId !== null ||
        isSidebarOpen ||
        isArchiveSidebarOpen ||
        isPreferencesSidebarOpen
    ) {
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

    setActiveSphereGrabbing(true);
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
        if (activeMode === 'journal') {
            journalSphereQuat = quatNormalize(quatMultiply(dragQuat, journalSphereQuat));
        } else {
            sphereQuat = quatNormalize(quatMultiply(dragQuat, sphereQuat));
        }
    }
}

function handleSpherePointerUp(event) {
    if (!isGrabbed || event.pointerId !== activePointerId) {
        return;
    }

    isGrabbed = false;
    activePointerId = null;
    setActiveSphereGrabbing(false);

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
    const isJournalMode = activeMode === 'journal';
    if (notesSidebarTitleEl) {
        notesSidebarTitleEl.textContent = isJournalMode ? 'Journals' : 'Notebooks';
    }
    if (addNotebookBtn) {
        addNotebookBtn.textContent = isJournalMode ? 'Add Journal' : 'Add Notebook';
    }

    if (isJournalMode) {
        renderDrawerNoteList(
            notebooksListEl,
            journals,
            'No journals yet. Click Add Journal to begin.',
            (journal) => {
                closeNotesSidebar();
                openJournalModal(journal.id);
            }
        );
        return;
    }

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

function closeAllDrawers() {
    closeNotesSidebar();
    closeArchiveSidebar();
    closePreferencesSidebar();
}

function openNotesSidebar() {
    closeArchiveSidebar();
    closePreferencesSidebar();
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
    closePreferencesSidebar();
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

function openPreferencesSidebar() {
    if (!preferencesSidebarWrapEl) {
        return;
    }
    closeNotesSidebar();
    closeArchiveSidebar();
    isPreferencesSidebarOpen = true;
    preferencesSidebarWrapEl.classList.add('is-open');
    preferencesSidebarWrapEl.setAttribute('aria-hidden', 'false');
    if (closePreferencesSidebarBtn) {
        closePreferencesSidebarBtn.focus();
    }
}

function closePreferencesSidebar() {
    if (!isPreferencesSidebarOpen || !preferencesSidebarWrapEl) {
        return;
    }
    isPreferencesSidebarOpen = false;
    preferencesSidebarWrapEl.classList.remove('is-open');
    preferencesSidebarWrapEl.setAttribute('aria-hidden', 'true');
}

// --- Preferences (Dark Mode & Scoped .otf Notebook Font) ---
function applyDarkMode(enabled) {
    const isDark = Boolean(enabled);
    if (document.body) {
        document.body.classList.toggle('theme-dark', isDark);
    }
    if (darkModeToggleBtn) {
        darkModeToggleBtn.classList.toggle('is-on', isDark);
        darkModeToggleBtn.setAttribute('aria-checked', String(isDark));
    }
}

function normalizeOtfDataUrl(dataUrl) {
    if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) {
        return null;
    }
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx === -1) {
        return null;
    }
    const payload = dataUrl.slice(commaIdx + 1);
    return `data:font/otf;base64,${payload.replace(/^.*base64,/, '')}`;
}

function getOrCreateNotebookFontStyleEl() {
    let styleEl = document.getElementById(NOTEBOOK_FONT_STYLE_ID);
    if (!styleEl && document.head) {
        styleEl = document.createElement('style');
        styleEl.id = NOTEBOOK_FONT_STYLE_ID;
        document.head.appendChild(styleEl);
    }
    return styleEl;
}

function applyCustomNotebookFont(fontName, fontDataUrl) {
    const styleEl = getOrCreateNotebookFontStyleEl();
    const safeUrl = normalizeOtfDataUrl(fontDataUrl);

    if (fontName && safeUrl) {
        const escapedUrl = safeUrl.replace(/['\\\r\n]/g, '');
        if (styleEl) {
            styleEl.textContent =
                `@font-face {\n` +
                `    font-family: 'OriaNotebookCustom';\n` +
                `    src: url('${escapedUrl}') format('opentype');\n` +
                `    font-weight: 100 900;\n` +
                `    font-style: normal;\n` +
                `    font-display: swap;\n` +
                `}`;
        }
        if (document.documentElement && document.documentElement.style) {
            document.documentElement.style.setProperty(
                '--notebook-font-family',
                `'OriaNotebookCustom', ${DEFAULT_NOTEBOOK_FONT_STACK}`
            );
        }
        if (customFontStatusEl) {
            customFontStatusEl.textContent = `Active: ${fontName}`;
        }
        if (resetFontBtn) {
            resetFontBtn.hidden = false;
        }
        return;
    }

    if (styleEl) {
        styleEl.textContent = '';
    }
    if (document.documentElement && document.documentElement.style) {
        document.documentElement.style.removeProperty('--notebook-font-family');
    }
    if (customFontStatusEl) {
        customFontStatusEl.textContent = 'Default: Boska';
    }
    if (resetFontBtn) {
        resetFontBtn.hidden = true;
    }
}

function applyPreferences(prefs) {
    const safePrefs = prefs && typeof prefs === 'object' ? prefs : {};
    applyDarkMode(safePrefs.darkMode);
    applyCustomNotebookFont(safePrefs.notebookFontName, safePrefs.notebookFontDataUrl);
}

function setCustomFontError(message) {
    if (!customFontMessageEl) {
        return;
    }
    if (message) {
        customFontMessageEl.textContent = message;
        customFontMessageEl.hidden = false;
    } else {
        customFontMessageEl.textContent = '';
        customFontMessageEl.hidden = true;
    }
}

async function toggleDarkMode() {
    const nextDark = !Boolean(preferences.darkMode);
    preferences = { ...preferences, darkMode: nextDark };
    applyDarkMode(nextDark);
    await persistPreferences(preferences);
}

function handleCustomFontSelected(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) {
        return;
    }

    if (!file.name.toLowerCase().endsWith('.otf')) {
        setCustomFontError('Please choose a .otf OpenType font file.');
        customFontInputEl.value = '';
        return;
    }

    setCustomFontError('');
    const reader = new FileReader();
    reader.onload = async () => {
        const rawDataUrl = typeof reader.result === 'string' ? reader.result : null;
        const normalizedUrl = normalizeOtfDataUrl(rawDataUrl);
        if (!normalizedUrl) {
            setCustomFontError('Could not read the selected .otf file.');
            return;
        }
        preferences = {
            ...preferences,
            notebookFontName: file.name,
            notebookFontDataUrl: normalizedUrl
        };
        applyCustomNotebookFont(file.name, normalizedUrl);
        customFontInputEl.value = '';
        await persistPreferences(preferences);
    };
    reader.readAsDataURL(file);
}

async function handleResetCustomFont() {
    setCustomFontError('');
    if (customFontInputEl) {
        customFontInputEl.value = '';
    }
    preferences = {
        ...preferences,
        notebookFontName: null,
        notebookFontDataUrl: null
    };
    applyCustomNotebookFont(null, null);
    await persistPreferences(preferences);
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

// --- Journal Mode Toggle & Rich Journal Modal ---
const MODE_TRANSITION_OUT_MS = 270;
const MODE_TRANSITION_IN_MS = 300;

function setActiveMode(mode) {
    activeMode = mode === 'journal' ? 'journal' : 'notes';
    const isJournalMode = activeMode === 'journal';
    hideNoteTooltip();
    closeAllDrawers();

    if (sphereStageEl) {
        sphereStageEl.hidden = isJournalMode;
    }
    if (journalSphereStageEl) {
        journalSphereStageEl.hidden = !isJournalMode;
    }
    if (journalNavLink) {
        journalNavLink.classList.toggle('is-active', isJournalMode);
        journalNavLink.setAttribute('aria-pressed', String(isJournalMode));
        const labelSpan = journalNavLink.querySelector('span');
        if (labelSpan) {
            labelSpan.textContent = isJournalMode ? 'Notes' : 'Journal';
        }
        journalNavLink.setAttribute(
            'aria-label',
            isJournalMode ? 'Switch to Notes' : 'Switch to Journal'
        );
    }
    if (notesNavLink) {
        const secondLabelSpan = notesNavLink.querySelector('span');
        if (secondLabelSpan) {
            secondLabelSpan.textContent = isJournalMode ? 'Journals' : 'Notes';
        }
        notesNavLink.setAttribute('href', isJournalMode ? '#journals' : '#notes');
        notesNavLink.setAttribute(
            'aria-label',
            isJournalMode ? 'Open Journals drawer' : 'Open Notes drawer'
        );
    }
    renderSidebarList();
}

function transitionToMode(mode) {
    const targetMode = mode === 'journal' ? 'journal' : 'notes';
    if (targetMode === activeMode) {
        if (isModeTransitioning) {
            clearModeTransitionState();
        }
        return;
    }

    const outgoingStage = activeMode === 'journal' ? journalSphereStageEl : sphereStageEl;
    const incomingStage = targetMode === 'journal' ? journalSphereStageEl : sphereStageEl;

    if (!outgoingStage || !incomingStage) {
        clearModeTransitionState();
        setActiveMode(targetMode);
        return;
    }

    clearModeTransitionState();
    const seq = modeTransitionSeq;
    pendingTargetMode = targetMode;
    isModeTransitioning = true;
    hideNoteTooltip();
    closeAllDrawers();

    outgoingStage.classList.add('is-transitioning-out');

    modeTransitionTimer = setTimeout(() => {
        if (seq !== modeTransitionSeq) {
            return;
        }
        modeTransitionTimer = null;
        outgoingStage.classList.remove('is-transitioning-out');

        incomingStage.classList.add('is-transitioning-in');
        setActiveMode(targetMode);
        void incomingStage.offsetWidth;

        requestAnimationFrame(() => {
            if (seq !== modeTransitionSeq) {
                return;
            }
            incomingStage.classList.remove('is-transitioning-in');
            modeTransitionTimer = setTimeout(() => {
                if (seq !== modeTransitionSeq) {
                    return;
                }
                modeTransitionTimer = null;
                pendingTargetMode = null;
                isModeTransitioning = false;
            }, MODE_TRANSITION_IN_MS);
        });
    }, MODE_TRANSITION_OUT_MS);
}

function toggleJournalMode() {
    const baseMode = pendingTargetMode || activeMode;
    transitionToMode(baseMode === 'journal' ? 'notes' : 'journal');
}

function getJournalFontPreset(key) {
    return JOURNAL_FONT_PRESETS.find((preset) => preset.key === key) || JOURNAL_FONT_PRESETS[0];
}

function syncJournalPhotoUI(journal) {
    if (!journalAttachPhotoBtn || !journalRemovePhotoBtn || !journalPhotoPreviewWrapEl || !journalPhotoPreviewEl) {
        return;
    }
    const hasPhoto = Boolean(journal && journal.photo);
    journalAttachPhotoBtn.textContent = hasPhoto ? 'Change Photo' : 'Add Photo';
    journalRemovePhotoBtn.hidden = !hasPhoto;
    journalPhotoPreviewWrapEl.hidden = !hasPhoto;
    if (hasPhoto) {
        journalPhotoPreviewEl.src = journal.photo;
    } else {
        journalPhotoPreviewEl.removeAttribute('src');
    }
}

function syncJournalFormattingUI(journal) {
    if (!journal || !journalModalBodyEl) {
        return;
    }
    const fontSize = Math.max(12, Math.min(28, Number(journal.fontSize) || 15));
    const preset = getJournalFontPreset(journal.fontFamily);
    const align = ['left', 'center', 'right'].includes(journal.align) ? journal.align : 'left';
    const isBold = Boolean(journal.bold);
    const isItalic = Boolean(journal.italic);

    if (journalFontSizeSlider) {
        journalFontSizeSlider.value = String(fontSize);
    }
    if (journalFontSizeLabel) {
        journalFontSizeLabel.textContent = `${fontSize}px`;
    }
    if (journalFontFamilyBtn) {
        journalFontFamilyBtn.textContent = preset.label;
    }

    journalModalBodyEl.style.fontSize = `${fontSize}px`;
    journalModalBodyEl.style.fontFamily = preset.stack;
    journalModalBodyEl.style.textAlign = align;
    journalModalBodyEl.classList.toggle('is-bold', isBold);
    journalModalBodyEl.classList.toggle('is-italic', isItalic);

    for (const btn of journalAlignButtons) {
        const active = btn.getAttribute('data-journal-align') === align;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
    }
    if (journalBoldBtn) {
        journalBoldBtn.classList.toggle('is-active', isBold);
        journalBoldBtn.setAttribute('aria-pressed', String(isBold));
    }
    if (journalItalicBtn) {
        journalItalicBtn.classList.toggle('is-active', isItalic);
        journalItalicBtn.setAttribute('aria-pressed', String(isItalic));
    }
}

function closeEmojiPicker() {
    isEmojiPickerOpen = false;
    if (journalEmojiPickerEl) {
        journalEmojiPickerEl.hidden = true;
    }
    if (journalEmojiBtn) {
        journalEmojiBtn.setAttribute('aria-expanded', 'false');
    }
}

function toggleEmojiPicker() {
    if (!journalEmojiPickerEl) {
        return;
    }
    isEmojiPickerOpen = !isEmojiPickerOpen;
    journalEmojiPickerEl.hidden = !isEmojiPickerOpen;
    if (journalEmojiBtn) {
        journalEmojiBtn.setAttribute('aria-expanded', String(isEmojiPickerOpen));
    }
}

function buildJournalEmojiPicker() {
    if (!journalEmojiPickerEl) {
        return;
    }
    journalEmojiPickerEl.innerHTML = '';
    for (const emoji of JOURNAL_EMOJIS) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'journal-emoji-option';
        btn.textContent = emoji;
        btn.setAttribute('aria-label', `Insert ${emoji}`);
        btn.addEventListener('click', () => insertJournalEmoji(emoji));
        journalEmojiPickerEl.appendChild(btn);
    }
}

function insertJournalEmoji(emoji) {
    if (!journalModalBodyEl) {
        return;
    }
    const text = journalModalBodyEl.value || '';
    const start = typeof journalModalBodyEl.selectionStart === 'number'
        ? journalModalBodyEl.selectionStart
        : text.length;
    const end = typeof journalModalBodyEl.selectionEnd === 'number'
        ? journalModalBodyEl.selectionEnd
        : text.length;

    journalModalBodyEl.value = text.slice(0, start) + emoji + text.slice(end);
    const nextPos = start + emoji.length;
    if (typeof journalModalBodyEl.setSelectionRange === 'function') {
        journalModalBodyEl.setSelectionRange(nextPos, nextPos);
    }
    closeEmojiPicker();
    journalModalBodyEl.focus();
    handleActiveJournalEdit();
}

function hideJournalCloseConfirm() {
    isJournalConfirmOpen = false;
    if (journalCloseConfirmEl) {
        journalCloseConfirmEl.hidden = true;
        journalCloseConfirmEl.setAttribute('aria-hidden', 'true');
    }
}

function openJournalModal(journalId) {
    if (!journalModalEl) {
        return;
    }
    const journal = journals.find((j) => j.id === journalId);
    if (!journal) {
        return;
    }

    activeJournalId = journal.id;
    hoveredJournalId = null;
    hideJournalCloseConfirm();
    closeEmojiPicker();
    hideNoteTooltip();

    if (journalModalDateEl) {
        journalModalDateEl.textContent = journal.date || 'Journal';
    }
    if (journalModalTitleEl) {
        journalModalTitleEl.value = journal.title || '';
    }
    if (journalModalBodyEl) {
        journalModalBodyEl.value = journal.body || '';
    }
    if (journalPhotoInputEl) {
        journalPhotoInputEl.value = '';
    }
    syncJournalPhotoUI(journal);
    syncJournalFormattingUI(journal);

    journalModalEl.hidden = false;
    journalModalEl.setAttribute('aria-hidden', 'false');
    if (journalModalTitleEl) {
        journalModalTitleEl.focus();
    }
}

async function handleAddJournal() {
    const now = new Date();
    const newJournal = {
        id: `journal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: '',
        date: formatNotebookDate(now),
        body: '',
        photo: null,
        fontSize: 15,
        fontFamily: 'boska',
        align: 'left',
        bold: false,
        italic: false,
        createdAt: now.toISOString(),
        updatedAt: now.toISOString()
    };

    journals.push(newJournal);
    syncSphereWithJournals();
    renderSidebarList();
    await createJournalRecord(newJournal);

    if (activeMode !== 'journal') {
        setActiveMode('journal');
    }
    openJournalModal(newJournal.id);
}

function requestCloseJournalModal() {
    if (activeJournalId === null || !journalCloseConfirmEl) {
        return;
    }
    closeEmojiPicker();
    const activeJournal = journals.find((j) => j.id === activeJournalId);
    if (activeJournal) {
        persistJournalImmediate(activeJournal);
    }
    isJournalConfirmOpen = true;
    journalCloseConfirmEl.hidden = false;
    journalCloseConfirmEl.setAttribute('aria-hidden', 'false');
    if (journalConfirmKeepBtn) {
        journalConfirmKeepBtn.focus();
    }
}

function finishClosingJournalModal() {
    hideJournalCloseConfirm();
    closeEmojiPicker();
    activeJournalId = null;
    if (journalModalEl) {
        journalModalEl.hidden = true;
        journalModalEl.setAttribute('aria-hidden', 'true');
    }
}

async function handleKeepJournal() {
    if (activeJournalId === null) {
        return;
    }
    const journal = journals.find((j) => j.id === activeJournalId);
    if (journal) {
        journal.title = journalModalTitleEl ? journalModalTitleEl.value : journal.title;
        journal.body = journalModalBodyEl ? journalModalBodyEl.value : journal.body;
        journal.updatedAt = new Date().toISOString();
        await persistJournalImmediate(journal);
        renderSidebarList();
    }
    finishClosingJournalModal();
}

async function handleBurnJournal() {
    if (activeJournalId === null) {
        return;
    }
    const targetId = activeJournalId;
    journals = journals.filter((j) => j.id !== targetId);
    if (hoveredJournalId === targetId) {
        hoveredJournalId = null;
        hideNoteTooltip();
    }
    await deleteJournalRecord(targetId);
    syncSphereWithJournals();
    renderSidebarList();
    finishClosingJournalModal();
}

function getActiveJournal() {
    if (activeJournalId === null) {
        return null;
    }
    return journals.find((j) => j.id === activeJournalId) || null;
}

function handleActiveJournalEdit() {
    const journal = getActiveJournal();
    if (!journal) {
        return;
    }
    if (journalModalTitleEl) {
        journal.title = journalModalTitleEl.value;
    }
    if (journalModalBodyEl) {
        journal.body = journalModalBodyEl.value;
    }
    journal.updatedAt = new Date().toISOString();
    scheduleJournalSave(journal);

    const item = journalOrbitItems.find((entry) => entry.noteId === activeJournalId);
    if (item) {
        item.el.setAttribute('aria-label', `Open journal: ${journal.title || 'Untitled'}`);
    }
    if (hoveredJournalId === activeJournalId) {
        updateNoteTooltipContent(journal);
    }
    renderSidebarList();
}

function updateJournalFormatting(patch) {
    const journal = getActiveJournal();
    if (!journal) {
        return;
    }
    Object.assign(journal, patch);
    journal.updatedAt = new Date().toISOString();
    syncJournalFormattingUI(journal);
    scheduleJournalSave(journal);
}

function handleJournalFontSizeChange() {
    if (!journalFontSizeSlider) {
        return;
    }
    updateJournalFormatting({ fontSize: Number(journalFontSizeSlider.value) || 15 });
}

function handleCycleJournalFontFamily() {
    const journal = getActiveJournal();
    if (!journal) {
        return;
    }
    const idx = JOURNAL_FONT_PRESETS.findIndex((p) => p.key === journal.fontFamily);
    const nextPreset = JOURNAL_FONT_PRESETS[(idx + 1) % JOURNAL_FONT_PRESETS.length];
    updateJournalFormatting({ fontFamily: nextPreset.key });
}

function handleJournalPhotoSelected(event) {
    const file = event.target.files && event.target.files[0];
    const journal = getActiveJournal();
    if (!file || !journal) {
        return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
        const rawDataUrl = typeof reader.result === 'string' ? reader.result : null;
        if (!rawDataUrl) {
            return;
        }
        journal.photo = await resizeImageIfNeeded(rawDataUrl);
        journal.updatedAt = new Date().toISOString();
        syncJournalPhotoUI(journal);

        const item = journalOrbitItems.find((entry) => entry.noteId === journal.id);
        if (item) {
            applyWindowPhotoVisual(item.el, journal);
        }
        renderSidebarList();
        await persistJournalImmediate(journal);
    };
    reader.readAsDataURL(file);
}

async function handleJournalRemovePhoto() {
    const journal = getActiveJournal();
    if (!journal) {
        return;
    }
    journal.photo = null;
    journal.updatedAt = new Date().toISOString();
    if (journalPhotoInputEl) {
        journalPhotoInputEl.value = '';
    }
    syncJournalPhotoUI(journal);

    const item = journalOrbitItems.find((entry) => entry.noteId === journal.id);
    if (item) {
        applyWindowPhotoVisual(item.el, journal);
    }
    renderSidebarList();
    await persistJournalImmediate(journal);
}

async function init() {
    initAudio();
    buildJournalEmojiPicker();
    initSphereMotion();

    const initialAuthDark = readAuthThemePreference();
    applyDarkMode(initialAuthDark);
    syncAuthThemeButton(initialAuthDark);

    await loadAuthenticatedAppData();

    if (!sphereLoopStarted) {
        sphereLoopStarted = true;
        requestAnimationFrame(renderSphereFrame);
    }
}

document.addEventListener('DOMContentLoaded', init);

if (authThemeToggleBtn) {
    authThemeToggleBtn.addEventListener('click', () => {
        const nextDark = !document.body.classList.contains('theme-dark');
        writeAuthThemePreference(nextDark);
        applyDarkMode(nextDark);
        syncAuthThemeButton(nextDark);
    });
}
if (authTabLoginBtn) {
    authTabLoginBtn.addEventListener('click', () => setAuthMode('login'));
}
if (authTabRegisterBtn) {
    authTabRegisterBtn.addEventListener('click', () => setAuthMode('register'));
}
if (authSwitchToRegisterBtn) {
    authSwitchToRegisterBtn.addEventListener('click', () => setAuthMode('register'));
}
if (authSwitchToLoginBtn) {
    authSwitchToLoginBtn.addEventListener('click', () => setAuthMode('login'));
}
if (authLoginForm) {
    authLoginForm.addEventListener('submit', handleLoginSubmit);
}
if (authRegisterForm) {
    authRegisterForm.addEventListener('submit', handleRegisterSubmit);
}

for (const [inputEl, errorEl, isLoginField] of [
    [loginEmailEl, loginEmailErrorEl, true],
    [loginPasswordEl, loginPasswordErrorEl, true],
    [registerNameEl, registerNameErrorEl, false],
    [registerDobEl, registerDobErrorEl, false],
    [registerEmailEl, registerEmailErrorEl, false],
    [registerPasswordEl, registerPasswordErrorEl, false],
    [registerConfirmPasswordEl, registerConfirmPasswordErrorEl, false]
]) {
    if (!inputEl) {
        continue;
    }
    const clearHandler = () => {
        if (isLoginField) {
            clearFieldInvalid(loginEmailEl, loginEmailErrorEl);
            clearFieldInvalid(loginPasswordEl, loginPasswordErrorEl);
            setAuthError(loginErrorEl, '');
        } else {
            clearFieldInvalid(inputEl, errorEl);
            setAuthError(registerErrorEl, '');
        }
    };
    inputEl.addEventListener('input', clearHandler);
    inputEl.addEventListener('change', clearHandler);
}
if (signOutBtn) {
    signOutBtn.addEventListener('click', handleSignOut);
}

musicToggleBtn.addEventListener('click', toggleMusic);

if (journalNavLink) {
    journalNavLink.addEventListener('click', (event) => {
        event.preventDefault();
        toggleJournalMode();
    });
}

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
addNotebookBtn.addEventListener('click', () => {
    if (activeMode === 'journal') {
        closeNotesSidebar();
        handleAddJournal();
    } else {
        handleAddNotebook();
    }
});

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

if (preferencesNavLink) {
    preferencesNavLink.addEventListener('click', (event) => {
        event.preventDefault();
        if (isPreferencesSidebarOpen) {
            closePreferencesSidebar();
        } else {
            openPreferencesSidebar();
        }
    });
}

if (closePreferencesSidebarBtn) {
    closePreferencesSidebarBtn.addEventListener('click', closePreferencesSidebar);
}

if (preferencesSidebarWrapEl) {
    preferencesSidebarWrapEl.addEventListener('click', (event) => {
        if (event.target.hasAttribute('data-close-preferences-sidebar')) {
            closePreferencesSidebar();
        }
    });
}

if (darkModeToggleBtn) {
    darkModeToggleBtn.addEventListener('click', toggleDarkMode);
}

if (uploadFontBtn && customFontInputEl) {
    uploadFontBtn.addEventListener('click', () => customFontInputEl.click());
}

if (customFontInputEl) {
    customFontInputEl.addEventListener('change', handleCustomFontSelected);
}

if (resetFontBtn) {
    resetFontBtn.addEventListener('click', handleResetCustomFont);
}

sphereStageEl.addEventListener('pointerdown', handleSpherePointerDown);
if (journalSphereStageEl) {
    journalSphereStageEl.addEventListener('pointerdown', handleSpherePointerDown);
}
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

if (closeJournalModalBtn) {
    closeJournalModalBtn.addEventListener('click', requestCloseJournalModal);
}
if (journalModalEl) {
    journalModalEl.addEventListener('click', (event) => {
        if (isEmojiPickerOpen && event.target && typeof event.target.closest === 'function' && !event.target.closest('.journal-emoji-wrap')) {
            closeEmojiPicker();
        }
        if (event.target.hasAttribute('data-close-journal-modal')) {
            handleKeepJournal();
        } else if (event.target.hasAttribute('data-dismiss-journal-confirm')) {
            hideJournalCloseConfirm();
        }
    });
}
if (journalConfirmKeepBtn) {
    journalConfirmKeepBtn.addEventListener('click', handleKeepJournal);
}
if (journalConfirmBurnBtn) {
    journalConfirmBurnBtn.addEventListener('click', handleBurnJournal);
}
if (journalModalTitleEl) {
    journalModalTitleEl.addEventListener('input', handleActiveJournalEdit);
}
if (journalModalBodyEl) {
    journalModalBodyEl.addEventListener('input', handleActiveJournalEdit);
}
if (journalFontSizeSlider) {
    journalFontSizeSlider.addEventListener('input', handleJournalFontSizeChange);
}
if (journalFontFamilyBtn) {
    journalFontFamilyBtn.addEventListener('click', handleCycleJournalFontFamily);
}
for (const btn of journalAlignButtons) {
    btn.addEventListener('click', () => {
        updateJournalFormatting({ align: btn.getAttribute('data-journal-align') || 'left' });
    });
}
if (journalBoldBtn) {
    journalBoldBtn.addEventListener('click', () => {
        const journal = getActiveJournal();
        if (journal) {
            updateJournalFormatting({ bold: !journal.bold });
        }
    });
}
if (journalItalicBtn) {
    journalItalicBtn.addEventListener('click', () => {
        const journal = getActiveJournal();
        if (journal) {
            updateJournalFormatting({ italic: !journal.italic });
        }
    });
}
if (journalEmojiBtn) {
    journalEmojiBtn.addEventListener('click', toggleEmojiPicker);
}
if (journalAttachPhotoBtn && journalPhotoInputEl) {
    journalAttachPhotoBtn.addEventListener('click', () => journalPhotoInputEl.click());
}
if (journalPhotoInputEl) {
    journalPhotoInputEl.addEventListener('change', handleJournalPhotoSelected);
}
if (journalRemovePhotoBtn) {
    journalRemovePhotoBtn.addEventListener('click', handleJournalRemovePhoto);
}

document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !currentUser || document.body.classList.contains('is-auth-locked')) {
        return;
    }
    if (activeJournalId !== null) {
        if (isEmojiPickerOpen) {
            closeEmojiPicker();
        } else if (isJournalConfirmOpen) {
            hideJournalCloseConfirm();
        } else {
            requestCloseJournalModal();
        }
    } else if (activeNoteId !== null) {
        if (isConfirmOpen) {
            hideCloseConfirm();
        } else {
            requestCloseNoteModal();
        }
    } else if (isSidebarOpen) {
        closeNotesSidebar();
    } else if (isArchiveSidebarOpen) {
        closeArchiveSidebar();
    } else if (isPreferencesSidebarOpen) {
        closePreferencesSidebar();
    }
});

modalTitleEl.addEventListener('input', handleActiveNoteEdit);
modalBodyEl.addEventListener('input', handleActiveNoteEdit);
