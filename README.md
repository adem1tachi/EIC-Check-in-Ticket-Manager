<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
</p>

# 🎮 EIC Games Day — Event Management System

A lightweight, real-time web application built to manage player registrations, scoring, and rankings for the **EIC Club "Journée des Jeux"** event. Designed to be used on-site across multiple devices by organizers, judges, and players simultaneously.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎟️ **Player Registration** | Players register with their name & phone number and receive a unique 4-digit ticket number displayed as a beautiful on-screen ticket |
| ⚖️ **Judges Panel** | Judges search players by ticket number and assign scores per game — with duplicate-score protection |
| 📊 **Admin Dashboard** | Admins manage games, view live rankings, and track player qualification status (top 24 players with ≥ 7 games) |
| 🔒 **Secure Access** | Judge and Admin pages use obfuscated URLs (`judge-93a7f.html`, `admin-7bd2e.html`) to prevent unauthorized access |
| ⚡ **Real-time Data** | All data is stored and retrieved in real-time via Supabase (PostgreSQL) |

---

## 📂 Project Structure

```
EIC_Project_Official/
├── index.html              # 🎟️ Player Registration & Ticket page
├── judge-93a7f.html        # ⚖️ Judges Panel — score players
├── admin-7bd2e.html        # 📊 Admin Dashboard — manage games & rankings
├── config.js               # 🔑 Supabase credentials (not committed)
├── config.example.js       # 📝 Template for config.js
├── schema.sql              # 🗄️ Database schema & RLS policies
├── netlify.toml            # 🌐 Netlify deployment config
├── assets/
│   ├── styles.css          # 🎨 Shared styles
│   └── common.js           # 🔧 Supabase client init & helpers
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- A [Supabase](https://supabase.com) account (free tier works perfectly)
- A modern web browser
- Any static file server (or simply open the HTML files directly)

### 1. Set Up the Database

1. Create a new project on [Supabase](https://supabase.com).
2. Go to the **SQL Editor** in your Supabase dashboard.
3. Copy the contents of [`schema.sql`](schema.sql) and run it.  
   This will create the following:
   - `players` table — stores registered players & ticket numbers
   - `games` table — stores available games
   - `game_scores` table — stores per-player, per-game scores
   - `get_player_rankings()` function — computes live rankings
   - **Row Level Security (RLS)** policies for public access

### 2. Configure Credentials

1. Copy the example config file:
   ```bash
   cp config.example.js config.js
   ```
2. Open `config.js` and replace the placeholder values with your Supabase credentials (found in **Settings → API**):
   ```javascript
   window.APP_CONFIG = {
     SUPABASE_URL: "https://your-project-id.supabase.co",
     SUPABASE_ANON_KEY: "eyJhbGciOiJI..."
   };
   ```

> [!CAUTION]
> **Never commit `config.js` with real credentials to a public repository.** Make sure it's listed in your `.gitignore`.

### 3. Run the App

Since this is a pure static site, you can serve it with any method:

```bash
# Using Python
python3 -m http.server 8000

# Using Node.js (npx)
npx serve .

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

---

## 🎯 How It Works

```
  Player registers          Judge scores             Admin views
  ┌─────────────┐       ┌──────────────────┐     ┌───────────────────┐
  │  index.html  │       │ judge-93a7f.html │     │  admin-7bd2e.html │
  │              │       │                  │     │                   │
  │ Name + Phone │──────▶│ Ticket # lookup  │────▶│ Live Rankings     │
  │     ↓        │       │ Select game      │     │ Game Management   │
  │ 🎟️ Ticket    │       │ Enter points     │     │ Player Management │
  └─────────────┘       └──────────────────┘     └───────────────────┘
        │                       │                        │
        └───────────────────────┼────────────────────────┘
                                │
                         ┌──────▼──────┐
                         │  Supabase   │
                         │ (PostgreSQL)│
                         └─────────────┘
```

### Qualification Rules
- A player must play **at least 7 games** to be eligible.
- The **top 24 eligible players** (by total points) are marked as **Qualified**.

---

## 🌐 Deployment

This project can be deployed on any static hosting platform. A [`netlify.toml`](netlify.toml) is included for easy deployment on [Netlify](https://www.netlify.com):

1. Push the project to a GitHub repository.
2. Connect the repo to Netlify.
3. Set the build command to empty and publish directory to `.`.
4. Make sure `config.js` contains your production Supabase credentials.

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: [Supabase](https://supabase.com) (PostgreSQL + auto-generated REST API)
- **Deployment**: [Netlify](https://www.netlify.com) (optional)

---

<p align="center">
  Designed with ❤️ by <strong>Adem Tachi</strong> — EIC Club
</p>
