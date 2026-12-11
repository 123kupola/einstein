import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'parse5';

function collectHtmlFiles(dir, out = []) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			collectHtmlFiles(full, out);
		} else if (entry.name.endsWith('.html')) {
			out.push(full);
		}
	}
	return out;
}

const walk = (n, cb) => {
	cb(n);
	for (const c of n.childNodes ?? []) walk(c, cb);
};

const find = (n, name) => {
	if (n.tagName === name) return n;
	for (const c of n.childNodes ?? []) {
		const r = find(c, name);
		if (r) return r;
	}
	return null;
};

const isCss = (n) =>
	n.tagName === 'link' &&
	n.attrs?.some((a) => a.name === 'rel' && a.value === 'stylesheet');

const distDir = path.resolve('dist');
const htmlFiles = collectHtmlFiles(distDir);
if (htmlFiles.length === 0) {
	console.error('No HTML files found in dist/. Run npm run build first.');
	process.exit(1);
}

let failures = 0;
for (const file of htmlFiles) {
	const doc = parse(fs.readFileSync(file, 'utf8'));
	const head = find(doc, 'head');
	const body = find(doc, 'body');
	let cssHead = 0;
	let cssBody = 0;
	if (head) walk(head, (n) => { if (isCss(n)) cssHead++; });
	if (body) walk(body, (n) => { if (isCss(n)) cssBody++; });
	if (cssBody > 0) {
		console.error(`FAIL ${path.relative(distDir, file)}: cssHead=${cssHead}, cssBody=${cssBody}`);
		failures++;
	}
}

if (failures > 0) {
	process.exit(1);
}
console.log(`OK: Verified ${htmlFiles.length} built HTML pages — 0 leaked <link rel="stylesheet"> in <body>!`);
