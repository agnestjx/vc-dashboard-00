# Sales Analytics Dashboard 🚀

A modern, high-performance SaaS dashboard for visualizing sales performance data. Built with **Next.js 15 (App Router)** and **Tailwind CSS 4**, it provides real-time insights from CSV or Supabase data sources.

## ✨ Features

- **📊 Real-time KPIs**: Instant tracking of Total Revenue, Order Volume, Gross Profit, and Average Order Value (AOV).
- **🤖 AI Strategy Engine**: Deep business intelligence and strategic recommendations powered by Gemini AI.
- **🗂️ Data Explorer**: A sleek, interactive table for auditing transactional data with currency and status highlighting.
- **🎨 Premium UI/UX**: Glassmorphism aesthetics, dark mode by default, and responsive design.
- **⚡ Next.js Powered**: Serverless API routes and optimized client components for maximum speed.

## 🚀 Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment**:
   Copy `.env.example` to `.env` and add your keys.
   ```bash
   cp .env.example .env
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **View the Dashboard**:
   Open [http://localhost:3000](http://localhost:3000)

## 🌐 Deployment (Vercel)

This project is optimized for **Vercel** deployment.

1. **Push your code** to GitHub.
2. **Import to Vercel**: Connect your repository.
3. **Set Env Vars**: Add `NEXT_PUBLIC_GEMINI_API_KEY`, `DATA_SOURCE`, etc. (See `production.md` for details).

## 🗄️ Data Sources

You can toggle between local CSV and Supabase by changing `DATA_SOURCE` in your `.env`:

- `DATA_SOURCE=csv` (Default, uses `/data/sales_data.csv`)
- `DATA_SOURCE=supabase` (Uses your Supabase project)

---
Built with ❤️ by Antigravity.



