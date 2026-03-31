# Medical Records App 🏥

> A modern, local-first desktop application for tracking medical records - built with love for my grandparents.

## 💝 Why This App Exists

This application was created as a personal project for my grandparents, **Maria Joseph** and **Jothy Maria Joseph**, to help them easily track and manage their daily health metrics. As they monitor their blood pressure and blood sugar levels regularly, I wanted to give them a simple, beautiful, and reliable tool that:

- **Respects their privacy** - All data stays on their device, no cloud, no tracking
- **Is easy to use** - Large text, clear buttons, minimal clutter designed for elderly users
- **Looks modern** - Beautiful claymorphism-inspired UI that feels premium yet approachable
- **Works offline** - No internet required, works anytime, anywhere
- **Provides insights** - Visual charts and statistics to understand health trends
- **Prints reports** - Clean printable reports for doctor visits

This is more than just a medical tracking app - it's a tool built with care for the people I love most.

## Features

- **Local-First**: All data is stored locally using SQLite - no cloud sync, no external API calls
- **Two Person Profiles**: Pre-configured for Maria Joseph and Jothy Maria Joseph
- **Blood Pressure Tracking**: Record systolic, diastolic, pulse, position, and notes
- **Blood Sugar Tracking**: Record glucose readings, test type, medication, and notes
- **Visual Insights**: Charts and statistics for both BP and Sugar data
- **Edit & Delete**: Full CRUD operations on all records
- **Print Reports**: Generate clean printable reports for medical visits
- **Modern UI**: Claymorphism-inspired design with white and blue color scheme
- **Elderly-Friendly**: Large text, clear buttons, high contrast, minimal clutter

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Desktop Framework**: Tauri 1.5
- **Database**: SQLite (via Rusqlite)
- **Charts**: Recharts
- **Build Tool**: Vite

## Prerequisites

Before running this app, you need to install:

1. **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
2. **Rust** (latest stable) - [Install here](https://www.rust-lang.org/tools/install)
3. **System Dependencies** (Windows):
   - Microsoft Visual Studio C++ Build Tools
   - WebView2 (usually pre-installed on Windows 10/11)

## Installation

1. **Install Node.js dependencies**:
   ```bash
   npm install
   ```

2. **The Rust dependencies will be automatically installed when you run the app**

## Running the App

### Development Mode

To run the app in development mode with hot-reload:

```bash
npm run tauri dev
```

This will:
- Start the Vite dev server
- Compile the Rust backend
- Launch the Tauri desktop app
- Enable hot-reload for frontend changes

### Production Build

To build a production-ready executable:

```bash
npm run tauri build
```

The built executable will be in `src-tauri/target/release/`

## Project Structure

```
med app/
├── src/                          # React frontend source
│   ├── components/               # Reusable React components
│   │   ├── BPForm.tsx           # Blood Pressure entry form
│   │   ├── SugarForm.tsx        # Blood Sugar entry form
│   │   ├── InsightsPanel.tsx    # Charts and statistics
│   │   ├── RecordsList.tsx      # History table with edit/delete
│   │   └── *.css                # Component styles
│   ├── pages/                    # Main page components
│   │   ├── WelcomeScreen.tsx    # Person selection screen
│   │   └── Dashboard.tsx        # Main data entry/view screen
│   ├── styles/                   # Global styles
│   │   └── global.css           # Global CSS variables and styles
│   ├── types/                    # TypeScript type definitions
│   │   └── index.ts             # Shared types
│   ├── utils/                    # Utility functions
│   │   └── database.ts          # Database API wrapper
│   ├── App.tsx                   # Root component
│   └── main.tsx                  # React entry point
├── src-tauri/                    # Tauri/Rust backend
│   ├── src/
│   │   ├── main.rs              # Tauri app entry point
│   │   └── database.rs          # SQLite database logic
│   ├── Cargo.toml               # Rust dependencies
│   └── tauri.conf.json          # Tauri configuration
├── index.html                    # HTML entry point
├── package.json                  # Node.js dependencies
└── vite.config.ts               # Vite configuration
```

## Database Schema

The app uses SQLite with three tables:

### `people`
- `id` (INTEGER PRIMARY KEY)
- `name` (TEXT)

### `bp_records`
- `id` (INTEGER PRIMARY KEY)
- `person_id` (INTEGER, foreign key)
- `date` (TEXT)
- `time` (TEXT)
- `systolic` (INTEGER)
- `diastolic` (INTEGER)
- `pulse` (INTEGER)
- `position` (TEXT)
- `notes` (TEXT)
- `created_at` (DATETIME)

### `sugar_records`
- `id` (INTEGER PRIMARY KEY)
- `person_id` (INTEGER, foreign key)
- `date` (TEXT)
- `time` (TEXT)
- `reading` (REAL)
- `record_type` (TEXT: Fasting/Post-meal/Random)
- `medication` (TEXT)
- `notes` (TEXT)
- `created_at` (DATETIME)

## Database Location

The SQLite database is stored in:
- **Windows**: `C:\Users\<username>\AppData\Local\medical-records\medical.db`
- **macOS**: `~/Library/Application Support/medical-records/medical.db`
- **Linux**: `~/.local/share/medical-records/medical.db`

## Usage Guide

1. **Launch the app** - You'll see the Welcome screen
2. **Select a person** - Click on Maria Joseph or Jothy Maria Joseph
3. **Choose data type** - Toggle between "Blood Pressure" and "Blood Sugar"
4. **Enter data** - Fill out the form and click "Save Record"
5. **View insights** - Charts and statistics update automatically
6. **Manage records** - Edit or delete records in the history table
7. **Print reports** - Click "Print Records" to generate a printable report
8. **Go back** - Click the "← Back" button to return to person selection

## Troubleshooting

### App won't start
- Ensure Node.js and Rust are properly installed
- Run `npm install` to install dependencies
- Check that no other process is using port 1420

### Database errors
- The database is created automatically on first run
- If corrupted, delete the database file (see Database Location above)
- The app will recreate it with the two people pre-seeded

### Build errors
- Ensure you have the latest Rust toolchain: `rustup update`
- Clear the build cache: `npm run tauri build -- --clean`
- On Windows, ensure Visual Studio C++ Build Tools are installed

## Privacy & Security

- **100% Local**: All data stays on your device
- **No Internet Required**: App works completely offline
- **No Tracking**: No analytics or telemetry
- **No Login**: No accounts or authentication needed
- **Backup Recommended**: Manually backup the database file for safety

## 🙏 Acknowledgments

Built with love for Maria Joseph and Jothy Maria Joseph.

Special thanks to:
- The Tauri team for making cross-platform desktop apps accessible
- The React and Recharts communities for excellent libraries
- Everyone who builds open-source tools that make projects like this possible

## 📄 License

This is a personal project built for family use. Feel free to fork and adapt for your own loved ones.

MIT License - See LICENSE file for details.

## 👨‍💻 Author

**Kevin Sudhan**
- GitHub: [@kevinsudhan](https://github.com/kevinsudhan)
- Built with ❤️ for family

---

*"The best technology is the one that helps the people we care about."*
