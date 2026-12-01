const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || '127.0.0.1';
const ROOT_DIR = __dirname;
const DATA_FILE = path.join(ROOT_DIR, 'notes.json');
const MAX_BODY_BYTES = 16 * 1024 * 1024; // 16 MB to allow photo data URLs
const SESSION_COOKIE_NAME = 'oria_session';

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.otf': 'font/otf',
    '.ttf': 'font/ttf',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.mp3': 'audio/mpeg',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml'
};

const ALLOWED_STATIC_FILES = new Set([
    '/index.html',
    '/style.css',
    '/script.js'
]);

function defaultPreferences() {
    return {
        audioActive: false,
        darkMode: false,
        notebookFontName: null,
        notebookFontDataUrl: null
    };
}

function normalizeUserData(entry) {
    const safePrefs = entry && entry.preferences && typeof entry.preferences === 'object' && !Array.isArray(entry.preferences)
        ? { ...defaultPreferences(), ...entry.preferences }
        : defaultPreferences();
    return {
        notes: Array.isArray(entry && entry.notes) ? entry.notes : [],
        journals: Array.isArray(entry && entry.journals) ? entry.journals : [],
        preferences: safePrefs
    };
}

function normalizeData(data) {
    const rawUserData = data && data.userData && typeof data.userData === 'object' && !Array.isArray(data.userData)
        ? data.userData
        : {};
    const normalizedUserData = {};
    for (const [userId, entry] of Object.entries(rawUserData)) {
        normalizedUserData[userId] = normalizeUserData(entry);
    }

    return {
        users: Array.isArray(data && data.users) ? data.users : [],
        sessions: data && data.sessions && typeof data.sessions === 'object' && !Array.isArray(data.sessions)
            ? data.sessions
            : {},
        userData: normalizedUserData,
        notes: Array.isArray(data && data.notes) ? data.notes : [],
        journals: Array.isArray(data && data.journals) ? data.journals : [],
        preferences: data && data.preferences && typeof data.preferences === 'object' && !Array.isArray(data.preferences)
            ? data.preferences
            : defaultPreferences()
    };
}

function readDataFile() {
    try {
        if (!fs.existsSync(DATA_FILE)) {
            const initial = normalizeData({});
            fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2) + '\n', 'utf8');
            return initial;
        }
        const raw = fs.readFileSync(DATA_FILE, 'utf8');
        return normalizeData(JSON.parse(raw));
    } catch {
        return normalizeData({});
    }
}

function writeDataFile(data) {
    const normalized = normalizeData(data);
    fs.writeFileSync(DATA_FILE, JSON.stringify(normalized, null, 2) + '\n', 'utf8');
    return normalized;
}

function sanitizeUser(user) {
    if (!user) {
        return null;
    }
    return {
        id: user.id,
        name: user.name,
        dob: user.dob,
        email: user.email,
        createdAt: user.createdAt
    };
}

function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
    return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
    if (typeof storedHash !== 'string' || !storedHash.includes(':')) {
        return false;
    }
    const [salt, hashHex] = storedHash.split(':');
    if (!salt || !hashHex) {
        return false;
    }
    const expectedBuf = Buffer.from(hashHex, 'hex');
    const actualBuf = crypto.scryptSync(String(password), salt, 64);
    if (expectedBuf.length !== actualBuf.length) {
        return false;
    }
    return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

function parseCookies(req) {
    const header = req.headers.cookie;
    const cookies = {};
    if (!header || typeof header !== 'string') {
        return cookies;
    }
    for (const part of header.split(';')) {
        const idx = part.indexOf('=');
        if (idx === -1) {
            continue;
        }
        const key = part.slice(0, idx).trim();
        const val = part.slice(idx + 1).trim();
        if (key) {
            cookies[key] = decodeURIComponent(val);
        }
    }
    return cookies;
}

function extractSessionToken(req) {
    const authHeader = req.headers.authorization;
    if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
        return authHeader.slice(7).trim();
    }
    const cookies = parseCookies(req);
    return cookies[SESSION_COOKIE_NAME] || null;
}

function getAuthenticatedSession(req, data) {
    const token = extractSessionToken(req);
    if (!token || !data.sessions || !data.sessions[token]) {
        return null;
    }
    const session = data.sessions[token];
    const user = data.users.find((u) => u.id === session.userId);
    if (!user) {
        return null;
    }
    return { token, user };
}

function getUserBucket(data, userId) {
    if (!data.userData[userId]) {
        data.userData[userId] = normalizeUserData({});
    }
    return data.userData[userId];
}

function buildSessionCookie(token, maxAgeSeconds) {
    const parts = [
        `${SESSION_COOKIE_NAME}=${encodeURIComponent(token || '')}`,
        'HttpOnly',
        'SameSite=Lax',
        'Path=/'
    ];
    if (typeof maxAgeSeconds === 'number') {
        parts.push(`Max-Age=${maxAgeSeconds}`);
    }
    return parts.join('; ');
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
    const body = JSON.stringify(payload);
    res.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        ...extraHeaders
    });
    res.end(body);
}

function readJsonBody(req) {
    return new Promise((resolve, reject) => {
        let size = 0;
        const chunks = [];
        req.on('data', (chunk) => {
            size += chunk.length;
            if (size > MAX_BODY_BYTES) {
                reject(new Error('Payload too large'));
                req.destroy();
                return;
            }
            chunks.push(chunk);
        });
        req.on('end', () => {
            if (chunks.length === 0) {
                resolve({});
                return;
            }
            try {
                resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
            } catch {
                reject(new Error('Invalid JSON body'));
            }
        });
        req.on('error', reject);
    });
}

function isAllowedStaticPath(urlPath) {
    if (ALLOWED_STATIC_FILES.has(urlPath)) {
        return true;
    }
    if (urlPath.startsWith('/Fonts/') || urlPath.startsWith('/Audio/') || urlPath.startsWith('/Photos/')) {
        return !urlPath.includes('..');
    }
    return false;
}

function serveStatic(req, res, urlPath) {
    const targetPath = urlPath === '/' ? '/index.html' : urlPath;
    if (!isAllowedStaticPath(targetPath)) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not found');
        return;
    }

    const resolved = path.resolve(ROOT_DIR, '.' + targetPath);
    if (!resolved.startsWith(ROOT_DIR + path.sep)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Forbidden');
        return;
    }

    fs.stat(resolved, (err, stat) => {
        if (err || !stat.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Not found');
            return;
        }

        const ext = path.extname(resolved).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        const rangeHeader = req.headers.range;

        if (rangeHeader) {
            const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
            if (match) {
                const start = match[1] ? Number(match[1]) : 0;
                const end = match[2] ? Math.min(Number(match[2]), stat.size - 1) : stat.size - 1;
                if (start <= end && start < stat.size) {
                    res.writeHead(206, {
                        'Content-Type': contentType,
                        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
                        'Accept-Ranges': 'bytes',
                        'Content-Length': end - start + 1
                    });
                    fs.createReadStream(resolved, { start, end }).pipe(res);
                    return;
                }
            }
        }

        res.writeHead(200, {
            'Content-Type': contentType,
            'Content-Length': stat.size,
            'Accept-Ranges': 'bytes',
            'Cache-Control': 'no-store'
        });
        fs.createReadStream(resolved).pipe(res);
    });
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

async function handleAuthApi(req, res, pathname) {
    if (pathname === '/api/auth/me' && req.method === 'GET') {
        const data = readDataFile();
        const auth = getAuthenticatedSession(req, data);
        if (!auth) {
            return sendJson(res, 200, { authenticated: false, user: null });
        }
        return sendJson(res, 200, { authenticated: true, user: sanitizeUser(auth.user) });
    }

    if (pathname === '/api/auth/register' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const name = typeof body.name === 'string' ? body.name.trim() : '';
        const dob = typeof body.dob === 'string' ? body.dob.trim() : '';
        const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
        const password = typeof body.password === 'string' ? body.password : '';
        const confirmPassword = typeof body.confirmPassword === 'string' ? body.confirmPassword : '';

        if (!name || !dob || !email || !password || !confirmPassword) {
            return sendJson(res, 400, { error: 'All registration fields are required.' });
        }
        if (!isValidPersonName(name)) {
            return sendJson(res, 400, { error: 'Name must contain letters and cannot be blank or include numbers.' });
        }
        if (!isLegitimateEmail(email)) {
            return sendJson(res, 400, { error: 'Please enter a legitimate email address.' });
        }
        if (!isStrongPassword(password)) {
            return sendJson(res, 400, {
                error: 'Password must be at least 5 characters long and include a number and a special symbol.'
            });
        }
        if (password !== confirmPassword) {
            return sendJson(res, 400, { error: 'Passwords do not match.' });
        }

        const data = readDataFile();
        if (data.users.some((u) => u.email === email)) {
            return sendJson(res, 409, { error: 'An account with this email already exists.' });
        }

        const now = new Date().toISOString();
        const userId = `user-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
        const newUser = {
            id: userId,
            name,
            dob,
            email,
            passwordHash: hashPassword(password),
            createdAt: now
        };
        const token = crypto.randomBytes(32).toString('hex');

        data.users.push(newUser);
        data.sessions[token] = { userId, createdAt: now };
        const bucket = normalizeUserData({});
        data.userData[userId] = bucket;
        writeDataFile(data);

        return sendJson(
            res,
            201,
            { user: sanitizeUser(newUser), data: bucket, token },
            { 'Set-Cookie': buildSessionCookie(token) }
        );
    }

    if (pathname === '/api/auth/login' && req.method === 'POST') {
        const body = await readJsonBody(req);
        const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
        const password = typeof body.password === 'string' ? body.password : '';

        if (!email || !password) {
            return sendJson(res, 400, { error: 'Email and password are required.' });
        }

        const data = readDataFile();
        const user = data.users.find((u) => u.email === email);
        if (!user || !verifyPassword(password, user.passwordHash)) {
            return sendJson(res, 401, { error: 'Invalid email or password.' });
        }

        const token = crypto.randomBytes(32).toString('hex');
        data.sessions[token] = { userId: user.id, createdAt: new Date().toISOString() };
        const bucket = getUserBucket(data, user.id);
        writeDataFile(data);

        return sendJson(
            res,
            200,
            { user: sanitizeUser(user), data: bucket, token },
            { 'Set-Cookie': buildSessionCookie(token) }
        );
    }

    if (pathname === '/api/auth/logout' && req.method === 'POST') {
        const data = readDataFile();
        const token = extractSessionToken(req);
        if (token && data.sessions[token]) {
            delete data.sessions[token];
            writeDataFile(data);
        }
        return sendJson(
            res,
            200,
            { ok: true },
            { 'Set-Cookie': buildSessionCookie('', 0) }
        );
    }

    return false;
}

async function handleCollectionApi(req, res, pathname, basePath, collectionKey, userId) {
    if (pathname === basePath) {
        if (req.method === 'GET') {
            const current = readDataFile();
            const bucket = getUserBucket(current, userId);
            return sendJson(res, 200, { [collectionKey]: bucket[collectionKey] });
        }
        if (req.method === 'POST') {
            const body = await readJsonBody(req);
            if (!body || !body.id) {
                return sendJson(res, 400, { error: 'Item id is required' });
            }
            const current = readDataFile();
            const bucket = getUserBucket(current, userId);
            const list = bucket[collectionKey];
            const existingIndex = list.findIndex((item) => item.id === body.id);
            if (existingIndex >= 0) {
                list[existingIndex] = body;
            } else {
                list.push(body);
            }
            writeDataFile(current);
            return sendJson(res, 201, { item: body, note: body });
        }
    }

    if (pathname.startsWith(`${basePath}/`)) {
        const itemId = decodeURIComponent(pathname.slice(basePath.length + 1));
        if (!itemId) {
            return sendJson(res, 400, { error: 'Item id is required' });
        }

        if (req.method === 'PUT') {
            const body = await readJsonBody(req);
            const current = readDataFile();
            const bucket = getUserBucket(current, userId);
            const list = bucket[collectionKey];
            const idx = list.findIndex((item) => item.id === itemId);
            const updatedItem = { ...body, id: itemId };
            if (idx >= 0) {
                list[idx] = updatedItem;
            } else {
                list.push(updatedItem);
            }
            writeDataFile(current);
            return sendJson(res, 200, { item: updatedItem, note: updatedItem });
        }

        if (req.method === 'DELETE') {
            const current = readDataFile();
            const bucket = getUserBucket(current, userId);
            const nextList = bucket[collectionKey].filter((item) => item.id !== itemId);
            const deleted = nextList.length !== bucket[collectionKey].length;
            bucket[collectionKey] = nextList;
            writeDataFile(current);
            return sendJson(res, 200, { deleted, id: itemId, [collectionKey]: nextList });
        }
    }

    return false;
}

async function handleApi(req, res, pathname) {
    if (pathname.startsWith('/api/auth/')) {
        const handledAuth = await handleAuthApi(req, res, pathname);
        if (handledAuth !== false) {
            return handledAuth;
        }
        return sendJson(res, 404, { error: 'Auth route not found' });
    }

    const current = readDataFile();
    const auth = getAuthenticatedSession(req, current);
    if (!auth) {
        return sendJson(res, 401, { error: 'Authentication required' });
    }
    const userId = auth.user.id;

    if (pathname === '/api/data') {
        const bucket = getUserBucket(current, userId);
        if (req.method === 'GET') {
            return sendJson(res, 200, bucket);
        }
        if (req.method === 'PUT') {
            const body = await readJsonBody(req);
            current.userData[userId] = normalizeUserData({
                notes: Array.isArray(body.notes) ? body.notes : bucket.notes,
                journals: Array.isArray(body.journals) ? body.journals : bucket.journals,
                preferences: body.preferences && typeof body.preferences === 'object'
                    ? { ...bucket.preferences, ...body.preferences }
                    : bucket.preferences
            });
            writeDataFile(current);
            return sendJson(res, 200, current.userData[userId]);
        }
    }

    if (pathname === '/api/preferences' && req.method === 'PUT') {
        const body = await readJsonBody(req);
        const bucket = getUserBucket(current, userId);
        bucket.preferences = {
            ...bucket.preferences,
            ...(body && typeof body === 'object' ? body : {})
        };
        writeDataFile(current);
        return sendJson(res, 200, { preferences: bucket.preferences });
    }

    if (pathname === '/api/notes' || pathname.startsWith('/api/notes/')) {
        const handled = await handleCollectionApi(req, res, pathname, '/api/notes', 'notes', userId);
        if (handled !== false) {
            return handled;
        }
    }

    if (pathname === '/api/journals' || pathname.startsWith('/api/journals/')) {
        const handled = await handleCollectionApi(req, res, pathname, '/api/journals', 'journals', userId);
        if (handled !== false) {
            return handled;
        }
    }

    return sendJson(res, 404, { error: 'API route not found' });
}

function createServer() {
    readDataFile();
    return http.createServer(async (req, res) => {
        try {
            const parsedUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
            const pathname = parsedUrl.pathname;

            if (pathname.startsWith('/api/')) {
                await handleApi(req, res, pathname);
                return;
            }

            if (req.method !== 'GET' && req.method !== 'HEAD') {
                res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('Method not allowed');
                return;
            }

            serveStatic(req, res, pathname);
        } catch (err) {
            const status = err && err.message === 'Payload too large' ? 413 : 400;
            sendJson(res, status, { error: err ? err.message : 'Request failed' });
        }
    });
}

if (require.main === module) {
    const server = createServer();
    server.listen(PORT, HOST, () => {
        console.log(`ORIA server running at http://${HOST}:${PORT}/`);
    });
}

module.exports = { createServer, readDataFile, writeDataFile };
