/**
 * StreamVault PDF Generator
 * Converts STREAMVAULT_COMPLETE_DOCUMENTATION.md to PDF
 *
 * Usage: node docs/generate-pdf.js
 * Output: docs/StreamVault_OTT_Documentation.pdf
 */

const fs = require('fs');
const path = require('path');

const DOCS_DIR = __dirname;
const MD_FILE = path.join(DOCS_DIR, 'STREAMVAULT_COMPLETE_DOCUMENTATION.md');
const OUT_PDF = path.join(DOCS_DIR, 'StreamVault_OTT_Documentation.pdf');
const OUT_HTML = path.join(DOCS_DIR, 'StreamVault_OTT_Documentation.html');

function mdToHtml(md) {
  let html = md;

  // Remove HTML page-break divs (handled by CSS)
  html = html.replace(/<div style="page-break-after: always;?"><\/div>/g, '<div class="page-break"></div>');
  html = html.replace(/<div style="page-break-after: always;[^"]*">([\s\S]*?)<\/div>/g, (_, inner) => {
    return `<div class="page-break">${inner}</div>`;
  });

  // Headers
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^#### (.+)$/gm, '<h4>$1</h4>');

  // Bold / italic
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // Code blocks
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Horizontal rules
  html = html.replace(/^---$/gm, '<hr/>');

  // Tables
  html = html.replace(/(\|.+\|\n)+/g, (tableBlock) => {
    const rows = tableBlock.trim().split('\n').filter(r => r.trim());
    if (rows.length < 2) return tableBlock;
    let out = '<table>';
    rows.forEach((row, i) => {
      if (row.match(/^\|[\s\-:|]+\|$/)) return;
      const cells = row.split('|').filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
      const tag = i === 0 ? 'th' : 'td';
      out += '<tr>' + cells.map(c => `<${tag}>${c.trim()}</${tag}>`).join('') + '</tr>';
    });
    return out + '</table>';
  });

  // Unordered lists
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>[\s\S]*?<\/li>)/g, (match) => {
    if (!match.startsWith('<ul>')) return '<ul>' + match + '</ul>';
    return match;
  });

  // Numbered lists in TOC style
  html = html.replace(/^(\d+)\. (.+)$/gm, '<li value="$1">$2</li>');

  // Paragraphs (lines not already tagged)
  html = html.split('\n').map(line => {
    line = line.trim();
    if (!line) return '';
    if (line.startsWith('<')) return line;
    if (line.startsWith('|')) return line;
    return `<p>${line}</p>`;
  }).join('\n');

  // Pre/code blocks (preserve)
  html = html.replace(/<p><pre>/g, '<pre>');
  html = html.replace(/<\/pre><\/p>/g, '</pre>');
  html = html.replace(/<p><table>/g, '<table>');
  html = html.replace(/<\/table><\/p>/g, '</table>');
  html = html.replace(/<p><hr\/><\/p>/g, '<hr/>');
  html = html.replace(/<p><h([1-4])>/g, '<h$1>');
  html = html.replace(/<\/h([1-4])><\/p>/g, '</h$1>');
  html = html.replace(/<p><ul>/g, '<ul>');
  html = html.replace(/<\/ul><\/p>/g, '</ul>');
  html = html.replace(/<p><div/g, '<div');
  html = html.replace(/<\/div><\/p>/g, '</div>');

  return html;
}

function buildHtml(content) {
  const css = fs.readFileSync(path.join(DOCS_DIR, 'pdf-template.html'), 'utf8');
  const styleMatch = css.match(/<style>([\s\S]*?)<\/style>/);
  const styles = styleMatch ? styleMatch[1] : '';

  const cover = `
<div class="cover">
  <div class="logo">🎬</div>
  <h1>STREAMVAULT</h1>
  <h2>OTT Streaming Platform</h2>
  <p class="subtitle">Complete Technical Documentation<br/>Use Cases · Architecture · Database · APIs · Deployment</p>
  <div class="meta">
    <strong>Version:</strong> 1.0 &nbsp;|&nbsp; <strong>Date:</strong> June 19, 2026<br/>
    <strong>Status:</strong> <span class="badge">Production Ready</span><br/><br/>
    <strong>Tech Stack:</strong> Next.js 15 · Django REST · PostgreSQL · AWS · Razorpay
  </div>
</div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <title>StreamVault OTT Platform Documentation</title>
  <style>${styles}</style>
</head>
<body>
${cover}
<div class="content">${content}</div>
</body>
</html>`;
}

async function generatePdf(htmlPath, pdfPath) {
  try {
    const puppeteer = require('puppeteer');
    const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.goto(`file:///${htmlPath.replace(/\\/g, '/')}`, { waitUntil: 'networkidle0' });
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      margin: { top: '18mm', bottom: '22mm', left: '16mm', right: '16mm' },
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate: '<div style="width:100%;text-align:center;font-size:8pt;color:#888;padding-top:5mm;">StreamVault OTT Platform Documentation v1.0 — Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>',
    });
    await browser.close();
    return true;
  } catch (e) {
    console.log('Puppeteer not available:', e.message);
    return false;
  }
}

async function main() {
  if (!fs.existsSync(MD_FILE)) {
    console.error('Markdown file not found:', MD_FILE);
    process.exit(1);
  }

  const md = fs.readFileSync(MD_FILE, 'utf8');
  const bodyHtml = mdToHtml(md);
  const fullHtml = buildHtml(bodyHtml);

  fs.writeFileSync(OUT_HTML, fullHtml, 'utf8');
  console.log('✓ HTML generated:', OUT_HTML);

  const pdfOk = await generatePdf(OUT_HTML, OUT_PDF);
  if (pdfOk) {
    console.log('✓ PDF generated:', OUT_PDF);
  } else {
    console.log('\n📄 PDF auto-generation requires puppeteer.');
    console.log('   Install: npm install puppeteer --save-dev');
    console.log('   Then re-run: node docs/generate-pdf.js');
    console.log('\n   OR manually: Open StreamVault_OTT_Documentation.html in Chrome');
    console.log('   → Ctrl+P → Save as PDF (A4, Background graphics ON)');
  }
}

main();
