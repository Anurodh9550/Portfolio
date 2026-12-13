# PDF Export Guide — StreamVault Documentation

## Files Ready for PDF

| File | Description |
|------|-------------|
| `STREAMVAULT_COMPLETE_DOCUMENTATION.md` | Master document (all sections combined) |
| `StreamVault_OTT_Documentation.html` | Print-ready HTML (auto-generated) |
| `USE_CASES.md` | Use cases only |
| `DATABASE_SCHEMA.md` | Database schema only |
| `API_REFERENCE.md` | API reference only |
| `DEPLOYMENT.md` | Deployment guide only |

---

## Method 1: Chrome Print (Recommended — No Install)

1. Open file in Chrome:
   ```
   ott-platform/docs/StreamVault_OTT_Documentation.html
   ```
2. Press **Ctrl + P** (Print)
3. Destination: **Save as PDF**
4. Paper size: **A4**
5. Margins: **Default**
6. Enable: **Background graphics** ✓
7. Click **Save**

Output: Professional PDF with cover page, page numbers, and tables.

---

## Method 2: VS Code / Cursor Extension

1. Install extension: **Markdown PDF** (yzane.markdown-pdf)
2. Open `STREAMVAULT_COMPLETE_DOCUMENTATION.md`
3. Right-click → **Markdown PDF: Export (pdf)**

---

## Method 3: Auto Script

```bash
cd ott-platform/docs
node generate-pdf.js
```

For automatic PDF (requires puppeteer once):
```bash
npm install puppeteer --save-dev
node generate-pdf.js
```

---

## Method 4: md-to-pdf CLI

```bash
cd ott-platform/docs
npx md-to-pdf STREAMVAULT_COMPLETE_DOCUMENTATION.md
```

Output: `STREAMVAULT_COMPLETE_DOCUMENTATION.pdf`

---

## Document Contents (14 Sections)

1. Executive Summary
2. Actors & User Roles (Permission Matrix)
3. System Architecture Diagram
4. Use Case Diagrams (Auth, Content, Subscription, Admin)
5. Detailed Use Cases (UC-001 to UC-041)
6. Business Rules (BR-001 to BR-012)
7. Database Schema (15 tables)
8. API Reference (30+ endpoints)
9. Project Folder Structure
10. AWS Integration (S3, CloudFront, MediaConvert)
11. Razorpay Integration
12. Security Requirements
13. Deployment Guide
14. Non-Functional Requirements

---

*StreamVault Documentation v1.0 — June 19, 2026*
