# Sales Analytics Dashboard 🚀

A modern, high-performance SaaS dashboard for visualizing sales performance data. Built with React 19, Vite, and Tailwind CSS 4, it provides real-time insights from CSV-based data sources.

## ✨ Features

- **📊 Real-time KPIs**: Instant tracking of Total Revenue, Order Volume, Gross Profit, and Average Order Value (AOV).
- **🗂️ Data Explorer**: A sleek,interactive table for auditing transactional data with currency and status highlighting.
- **🎨 Premium UI/UX**: Glassmorphism aesthetics, dark mode by default, and responsive design for all screen sizes.
- **⚡ Fast Performance**: Powered by Vite and custom React hooks for efficient data parsing and state management.

## 🛠️ Tech Stack

- **React 19**: Modern component-based architecture.
- **Vite**: Ultra-fast build tool and dev server.
- **Tailwind CSS 4**: Next-gen utility-first styling.
- **PapaParse**: Robust CSV parsing and data handling.
- **Lucide React**: Beautifully crafted open-source icons.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (installed with Node.js)

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd "Data Dashboard"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the local URL (usually `http://localhost:5173` or `http://localhost:5180`).

## 📁 Project Structure

- `src/components/`: Reusable UI components (Layout, Cards, Table).
- `src/hooks/`: Custom React hooks for data fetching and logic.
- `src/utils/`: Utility functions for CSV parsing.
- `data/`: Local data storage for `sales_data.csv`.

## 🗄️ Database Setup (Supabase)

The backend API is configured to read data from a local CSV by default, but is fully ready to connect to Supabase. This is designed to be easy for non-coders to set up.

### 1. Create Supabase Project
1. Go to [Supabase](https://supabase.com/) and create a new project.
2. Navigate to the **SQL Editor** in your Supabase dashboard.
3. Create the `sales_data` table by running this SQL snippet:

```sql
create table sales_data (
  id uuid default gen_random_uuid() primary key,
  date date not null,
  product text not null,
  channel text not null,
  orders integer default 0,
  revenue decimal(12,2) default 0,
  cost decimal(12,2) default 0,
  visitors integer default 0,
  customers integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable access
alter table sales_data enable row level security;
create policy "Allow public read access" on sales_data for select using (true);
```

### 2. Import Data
1. Go to the **Table Editor** on Supabase.
2. Select the `sales_data` table.
3. Use the **Import** feature to upload your `sales_data.csv` directly.

### 3. Connect Local App to Supabase
1. **Find your keys**:
   - In your [Supabase Dashboard](https://supabase.com/dashboard/projects), open your project.
   - Click the **⚙️ Settings** (Gear icon) at the bottom left of the sidebar.
   - Select **API** from the settings menu.
   - Copy the **Project URL** (this goes in `VITE_SUPABASE_URL`).
   - Copy the **`anon public` API Key** (this goes in `VITE_SUPABASE_ANON_KEY`).
2. **Setup your `.env` file**:
   - Open your local `.env` file in the project folder.
   - Update your credentials and set the `DATA_SOURCE` to `supabase`:

```env
DATA_SOURCE=supabase
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-long-random-key-here
```


### 4. Restart
Restart your development server. The API will now serve data directly from Supabase!

---
Built with ❤️ by Antigravity.


