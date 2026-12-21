#!/usr/bin/env node
// Regenerates the PIECES array in index.html from metadata comments embedded
// in each pieces/*.html file. Run after adding or editing a piece:
//   node build-gallery.js
//
// Each piece must have a comment right after <!DOCTYPE html>, e.g.:
//   <!-- gallery:
//   title: Flow Field
//   category: screensaver
//   tag: generative
//   desc: A grid of line segments whose angle comes from sin/cos of position and time.
//   -->

const fs = require('fs');
const path = require('path');

const PIECES_DIR = path.join(__dirname, 'pieces');
const INDEX_FILE = path.join(__dirname, 'index.html');

const META_RE = /<!--\s*gallery:([\s\S]*?)-->/;
const FIELDS = ['title', 'category', 'tag', 'desc'];

function parseMeta(raw, file) {
  const block = raw.match(META_RE);
  if (!block) return null;

  const meta = {};
  for (const line of block[1].split('\n')) {
    const m = line.match(/^\s*(\w+):\s*(.*)$/);
    if (m) meta[m[1]] = m[2].trim();
  }

  const missing = FIELDS.filter(f => !meta[f]);
  if (missing.length) {
    throw new Error(`${file}: gallery comment missing field(s): ${missing.join(', ')}`);
  }
  return meta;
}

function esc(str) {
  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

const files = fs.readdirSync(PIECES_DIR)
  .filter(f => f.endsWith('.html'))
  .sort();

const pieces = files.map(file => {
  const raw = fs.readFileSync(path.join(PIECES_DIR, file), 'utf8');
  const meta = parseMeta(raw, file);
  if (!meta) {
    throw new Error(`${file}: missing <!-- gallery: ... --> metadata comment (add one after <!DOCTYPE html>)`);
  }
  return { file: `pieces/${file}`, ...meta };
});

const entries = pieces.map(p => `    {
      file: '${esc(p.file)}',
      title: '${esc(p.title)}',
      category: '${esc(p.category)}',
      tag: '${esc(p.tag)}',
      desc: '${esc(p.desc)}',
    },`).join('\n');

const newBlock = `const PIECES = [\n${entries}\n  ];`;

const indexHtml = fs.readFileSync(INDEX_FILE, 'utf8');
const PIECES_RE = /const PIECES = \[[\s\S]*?\n  \];/;

if (!PIECES_RE.test(indexHtml)) {
  throw new Error('Could not find "const PIECES = [ ... ];" block in index.html');
}

fs.writeFileSync(INDEX_FILE, indexHtml.replace(PIECES_RE, newBlock));

console.log(`Regenerated index.html with ${pieces.length} piece(s):`);
for (const p of pieces) console.log(`  - ${p.file} (${p.category})`);
