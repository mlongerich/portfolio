/**
 * Generates public/Michael-Longerich-Resume.pdf (the file the site links to)
 * from resume.md, and copies it to public/resume.pdf so the older URL stays current.
 * Needs Google Chrome installed.
 * Run: npm run resume
 */
import { copyFileSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { chromium } from '@playwright/test';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const md = readFileSync(join(root, 'resume.md'), 'utf8');

const inline = (text) => text
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/(^|[\s(])_(.+?)_(?=$|[\s).,])/g, '$1<em>$2</em>');

function block(text) {
  const lines = text.split('\n');
  if (lines[0].startsWith('- ')) {
    return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
  }
  if (lines[0].startsWith('|')) {
    const rows = lines.slice(2).map((l) => l.split('|').slice(1, -1).map((c) => inline(c.trim())));
    return `<table>${rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table>`;
  }
  if (/^_.+_$/.test(text)) return `<p class="meta">${inline(text.slice(1, -1))}</p>`;
  return `<p>${inline(text)}</p>`;
}

const blocks = (text) => text.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean).map(block).join('');

function item(text) {
  const [heading, ...rest] = text.split('\n');
  const [name, ...role] = heading.split(' · ');
  const suffix = role.length ? ` <span class="role"><span class="dot">· </span>${inline(role.join(' · '))}</span>` : '';
  return `<div class="item"><h3>${inline(name)}${suffix}</h3>${blocks(rest.join('\n'))}</div>`;
}

function section(text) {
  const [title, ...rest] = text.split('\n');
  const [intro, ...items] = rest.join('\n').split(/^### /m);
  const slug = title.split(' ').slice(0, 2).join('-').replace(/-·$/, '');
  return `<section class="${slug}"><h2>${inline(title)}</h2><div class="body">${blocks(intro)}${items.map(item).join('')}</div></section>`;
}

const [head, ...sections] = md.split(/^## /m);
const [name, role, location, contact] = head.split(/\n{2,}/).map((s) => s.trim());

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Michael Longerich · Resume</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=block">
<style>
  @page { size: Letter; margin: 0.5in 0.62in; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font: 11.5px/1.5 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333; }
  a { color: inherit; text-decoration: none; }
  h1, h2, th, .meta, .location, .contact { font-family: 'JetBrains Mono', monospace; }
  h1 { font-size: 34px; line-height: 1.2; color: #1a1a1a; }
  .headline { font-size: 14px; margin: 4px 0 10px; }
  .location, .contact { font-size: 10.5px; color: #666; margin-top: 4px; }
  header { border-bottom: 1px solid #ddd; padding-bottom: 16px; }
  h2 { display: flex; align-items: center; gap: 12px; font-size: 11.5px; font-weight: 400; color: #1a1a1a; margin: 15px 0 7px; break-after: avoid; }
  h2::after { content: ''; flex: 1; border-top: 1px dashed #ccc; }
  h3 { font-size: 13px; color: #1a1a1a; break-after: avoid; }
  .role { font-weight: 400; color: #888; }
  .meta { font-size: 10px; color: #999; }
  p + p { margin-top: 6px; }
  ul { list-style: none; }
  li { position: relative; padding-left: 16px; margin-top: 4px; break-inside: avoid; }
  li::before { content: '›'; position: absolute; left: 1px; color: #1a7f37; }
  strong { color: #1a1a1a; }
  .experience .item + .item { margin-top: 14px; }
  .core-areas .body, .personal-projects .body { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .core-areas .item, .personal-projects .item { border: 1px solid #e2e2e2; border-radius: 7px; background: #fcfcfc; padding: 10px 14px; break-inside: avoid; }
  .core-areas p, .personal-projects p { font-size: 10.5px; color: #666; margin-top: 3px; }
  .personal-projects .body { grid-template-columns: 1fr 1fr 1fr; }
  .personal-projects .role { display: block; font-size: 10.5px; }
  .personal-projects .dot { display: none; }
  .experience .item + .item { break-inside: avoid; }
  .personal-projects, .certifications, .technical-skills, .columns { break-inside: avoid; }
  table { width: 100%; border: 1px solid #e2e2e2; border-radius: 7px; border-spacing: 0; }
  th { width: 25%; text-align: left; font-size: 10px; font-weight: 400; color: #666; background: #fcfcfc; border-right: 1px solid #e2e2e2; }
  th, td { padding: 5px 12px; vertical-align: top; }
  tr + tr > * { border-top: 1px solid #e2e2e2; }
  .columns { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
  .education .item + .item { margin-top: 8px; }
  .education p + p { margin-top: 0; }
  .environment li { padding-left: 0; }
  .environment li::before { content: none; }
  .environment strong { font: 400 10.5px 'JetBrains Mono', monospace; color: #999; }
</style>
</head>
<body>
<header>
  <h1>${inline(name.replace(/^# /, ''))}</h1>
  <p class="headline">${inline(role)}</p>
  <p class="location">location: ${inline(location)}</p>
  <p class="contact">${inline(contact)}</p>
</header>
${sections.slice(0, -2).map(section).join('\n')}
<div class="columns">${sections.slice(-2).map(section).join('\n')}</div>
</body>
</html>`;

const pdf = join(root, 'public', 'Michael-Longerich-Resume.pdf');
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true });
await browser.close();
copyFileSync(pdf, join(root, 'public', 'resume.pdf'));
console.log('Generated: public/Michael-Longerich-Resume.pdf and public/resume.pdf');
