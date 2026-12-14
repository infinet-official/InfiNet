// Both entry points use classic scripts and relative asset paths.
import { cp, mkdir } from 'node:fs/promises';

const files = ['index.html', 'dashboard.html', 'robots.txt', 'sitemap.xml',
    'css', 'js', 'img', 'vendor', 'fonts'];
await mkdir('dist', { recursive: true });
await Promise.all(files.map(file => cp(file, 'dist/' + file, { recursive: true })));
