# Invoice Generator

A pixel-accurate replica of [Invoice-Generator.com](https://invoice-generator.com) built with **React 18** and **Tailwind CSS 3**, bundled with **Vite**.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Tailwind CSS 3 | Utility-first styling |
| Vite 5 | Dev server & bundler |

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

---

## Project Structure

```
invoice-generator/
├── index.html
├── package.json
├── vite.config.js          # @ alias → /src
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx            # React DOM entry
    ├── App.jsx             # Root layout (NavBar + InvoiceForm + Sidebar + Footer)
    ├── index.css           # Tailwind base layers
    │
    ├── hooks/
    │   └── useInvoice.js   # All invoice state + derived calculations
    │
    ├── utils/
    │   └── invoiceHelpers.js  # createLineItem(), formatCurrency()
    │
    └── components/
        ├── ui/
        │   └── icons.jsx          # SVG icon library
        │
        ├── layout/
        │   ├── NavBar.jsx         # Sticky top navigation bar
        │   └── Footer.jsx         # Three-column footer
        │
        └── invoice/
            ├── InvoiceForm.jsx        # Card wrapper — composes all sections
            ├── InvoiceHeader.jsx      # Logo upload, INVOICE title, date fields
            ├── InvoiceBillingRow.jsx  # Bill To / Ship To textareas
            ├── InvoiceLineItems.jsx   # Line items table with add/remove
            ├── InvoiceFooterSection.jsx  # Notes, Terms, Totals panel
            └── InvoiceSidebar.jsx     # Download button + Settings accordion
```

---

## Features

- **Logo upload** — click the logo area to upload a company image
- **Dynamic line items** — add/remove rows; amount auto-calculated
- **Live totals** — subtotal, tax %, optional discount & shipping, amount paid, balance due all update in real time
- **Invoice Settings** — collapsible accordion for currency, date format, tax label
- **Accessible** — `aria-*` attributes on interactive controls, proper `<label>` associations
- **No inline styles** — 100 % Tailwind utility classes

---

## Coding Standards

- **One responsibility per file** — each component owns a single concern
- **Custom hook for state** — `useInvoice` centralises all form state and calculations; components are purely presentational
- **Pure utilities** — `invoiceHelpers.js` contains stateless helper functions
- **Named exports for icons** — tree-shakeable icon library in `ui/icons.jsx`
- **Path alias** — `@/` maps to `src/` for clean, portable imports
