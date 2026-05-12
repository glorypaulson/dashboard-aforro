# Sales Dashboard – Aforro Assignment

A responsive **Sales Dashboard** built with **React + Vite + Tailwind CSS**, featuring live API data from JSONPlaceholder.

---

## 🚀 Project Setup

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd dashboard_assignment_aforro

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## ✅ Features Implemented

### Part 1 – Dashboard UI

| Section | Description |
|---|---|
| Sidebar | Navigation with active state, Dabang logo, Pro banner |
| Header | Title, search bar, language toggle, notification bell, user avatar |
| Today's Sales | 4 KPI cards (Total Sales, Orders, Products Sold, New Customers) |
| Visitor Insights | Recharts LineChart (Loyal / New / Unique Customers over 12 months) |
| Total Revenue | Recharts BarChart (Online vs Offline, Mon–Sun) |
| Customer Satisfaction | Recharts AreaChart (Last Month vs This Month) |
| Target vs Reality | Recharts BarChart with legend values |
| Top Products | Table with colour-coded progress bars |
| Sales Mapping | SVG world map with continent highlights |
| Volume vs Service Level | Recharts BarChart |

### Part 2 – API Integration

| Feature | Details |
|---|---|
| **API** | `https://jsonplaceholder.typicode.com/users` via `fetch()` |
| **Columns** | Name, Email, Company Name, City |
| **Search** | Real-time filter by name or email |
| **Sort** | Name A→Z / Z→A toggle |
| **Filter** | Dropdown filter by City |
| **Loading state** | Animated spinner while fetching |
| **Error state** | Friendly error message with retry hint |
| **Empty state** | "No users found" message |

---

## 🏗️ Tech Stack

- **React 18** with Functional Components + Hooks
- **Vite 5** – lightning-fast bundler
- **Tailwind CSS v3** – utility-first styling
- **Google Fonts (Inter)** – typography
- **Recharts** – interactive, responsive charts
- **Axios** – data fetching, cancelable requests, error handling

---

## 📐 Design Reference

Inspired by [Dabang Sales Dashboard – Figma Community](https://www.figma.com/design/4uElaIOstOmgCYqGHMdX7C/Sales-Dashboard-Design--Community-)

---

## 🔧 Assumptions & Decisions

1. **Recharts Library** — implemented for all major charts because it provides responsive resizing, interactive hover tooltips, and animated rendering right out of the box.
2. **Pixel-perfect not enforced** — layout and visual hierarchy closely match the Figma reference; minor adjustments made for responsiveness.
3. **Other sidebar pages** show a "Coming Soon" placeholder since only the Dashboard was in scope.
4. **Tailwind CSS v3** was chosen (not v4) for maximum compatibility with Vite + PostCSS on the existing Node 18 environment.
5. **Color palette** extracted from the Figma reference: primary purple `#6c5ce7`, accent green `#00b894`, accent orange `#e17055`.
