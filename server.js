const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || '127.0.0.1';
const ROOT_DIR = __dirname;
const DATA_FILE = path.join(ROOT_DIR, 'notes.json');
const MAX_BODY_BYTES = 16 * 1024 * 1024; // 16 MB to allow photo data URLs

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

function readDataFile() {
    try {
        if (!fs.existsSync(DATA_FILE)) {
            const initial = { notes: [], preferences: {} };
            fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2) + '\n', 'utf8');
            return initial;
        }
        const raw = fs.readFileSync(DATA_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        return {
            notes: Array.isArray(parsed.notes) ? parsed.notes : [],
            preferences: parsed.preferences && typeof parsed.preferences === 'object' && !Array.isArray(parsed.preferences)
                ? parsed.preferences
                : {}
        };
    } catch {
        return { notes: [], preferences: {} };
    }
}

function writeDataFile(data) {
    const normalized = {
        notes: Array.isArray(data.notes) ? data.notes : [],
        preferences: data.preferences && typeof data.preferences === 'object' && !Array.isArray(data.preferences)
            ? data.preferences
            : {}
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(normalized, null, 2) + '\n', 'utf8');
    return normalized;
}

function sendJson(res, statusCode, payload) {
    const body = JSON.stringify(payload);
    res.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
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

async function handleApi(req, res, pathname) {
    if (pathname === '/api/data') {
        if (req.method === 'GET') {
            return sendJson(res, 200, readDataFile());
        }
        if (req.method === 'PUT') {
            const body = await readJsonBody(req);
            const current = readDataFile();
            const updated = writeDataFile({
                notes: Array.isArray(body.notes) ? body.notes : current.notes,
                preferences: body.preferences && typeof body.preferences === 'object'
                    ? { ...current.preferences, ...body.preferences }
                    : current.preferences
            });
            return sendJson(res, 200, updated);
        }
    }

    if (pathname === '/api/preferences' && req.method === 'PUT') {
        const body = await readJsonBody(req);
        const current = readDataFile();
        const updated = writeDataFile({
            notes: current.notes,
            preferences: { ...current.preferences, ...(body && typeof body === 'object' ? body : {}) }
        });
        return sendJson(res, 200, { preferences: updated.preferences });
    }

    if (pathname === '/api/notes') {
        if (req.method === 'GET') {
            return sendJson(res, 200, { notes: readDataFile().notes });
        }
        if (req.method === 'POST') {
            const body = await readJsonBody(req);
            if (!body || !body.id) {
                return sendJson(res, 400, { error: 'Note id is required' });
            }
            const current = readDataFile();
            const existingIndex = current.notes.findIndex((n) => n.id === body.id);
            if (existingIndex >= 0) {
                current.notes[existingIndex] = body;
            } else {
                current.notes.push(body);
            }
            writeDataFile(current);
            return sendJson(res, 201, { note: body });
        }
    }

    if (pathname.startsWith('/api/notes/')) {
        const noteId = decodeURIComponent(pathname.slice('/api/notes/'.length));
        if (!noteId) {
            return sendJson(res, 400, { error: 'Note id is required' });
        }

        if (req.method === 'PUT') {
            const body = await readJsonBody(req);
            const current = readDataFile();
            const idx = current.notes.findIndex((n) => n.id === noteId);
            const updatedNote = { ...body, id: noteId };
            if (idx >= 0) {
                current.notes[idx] = updatedNote;
            } else {
                current.notes.push(updatedNote);
            }
            writeDataFile(current);
            return sendJson(res, 200, { note: updatedNote });
        }

        if (req.method === 'DELETE') {
            const current = readDataFile();
            const nextNotes = current.notes.filter((n) => n.id !== noteId);
            const deleted = nextNotes.length !== current.notes.length;
            writeDataFile({ notes: nextNotes, preferences: current.preferences });
            return sendJson(res, 200, { deleted, id: noteId, notes: nextNotes });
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
