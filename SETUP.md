# Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **Rust** (latest stable)
   - Install from: https://rustup.rs/
   - On Windows, run: `rustup-init.exe`
   - Verify installation: `rustc --version`

3. **System Dependencies (Windows)**
   - Microsoft Visual Studio C++ Build Tools
   - WebView2 (pre-installed on Windows 10/11)

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/kevinsudhan/med-rec.git
cd med-rec
```

### 2. Install Dependencies

```bash
npm install
```

This will install all the required Node.js packages including React, Vite, Recharts, and Tauri CLI.

### 3. Run in Development Mode

```bash
npm run tauri dev
```

The first run will take a few minutes as Rust compiles all dependencies. Subsequent runs will be much faster.

### 4. Build for Production

To create a standalone executable:

```bash
npm run tauri build
```

The built files will be located at:
- **Executable**: `src-tauri/target/release/Medical Records.exe`
- **MSI Installer**: `src-tauri/target/release/bundle/msi/Medical Records_0.1.0_x64_en-US.msi`
- **NSIS Installer**: `src-tauri/target/release/bundle/nsis/Medical Records_0.1.0_x64-setup.exe`

## Creating a Desktop Shortcut

### Quick Method

Double-click `START_APP.bat` in the project folder, or run:

```bash
powershell -ExecutionPolicy Bypass -File fix-shortcut.ps1
```

This will create a desktop shortcut with the custom medical icon.

### Manual Method

1. Navigate to `src-tauri/target/release/`
2. Right-click on `Medical Records.exe`
3. Select "Send to" → "Desktop (create shortcut)"
4. Rename to "Medical Records"

## Troubleshooting

### Build Errors

**Issue**: `failed to get cargo metadata: program not found`
- **Solution**: Install Rust from https://rustup.rs/

**Issue**: Icon-related errors during build
- **Solution**: Ensure `src-tauri/icons/icon.ico` exists

**Issue**: WebView2 errors
- **Solution**: Update Windows or install WebView2 Runtime

### Runtime Errors

**Issue**: App won't start
- **Solution**: Run `npm install` again and ensure all dependencies are installed

**Issue**: Database errors
- **Solution**: Delete the database file at `C:\Users\<username>\AppData\Local\medical-records\medical.db` and restart the app

## Development

### Project Structure

```
med-rec/
├── src/                    # React frontend
│   ├── components/         # Reusable components
│   ├── pages/             # Main pages
│   ├── styles/            # CSS files
│   ├── types/             # TypeScript types
│   └── utils/             # Utility functions
├── src-tauri/             # Rust backend
│   ├── src/
│   │   ├── main.rs        # Tauri entry point
│   │   └── database.rs    # SQLite logic
│   └── icons/             # App icons
├── public/                # Static assets
└── dist/                  # Build output
```

### Available Scripts

- `npm run dev` - Start Vite dev server
- `npm run build` - Build frontend for production
- `npm run tauri dev` - Run Tauri in development mode
- `npm run tauri build` - Build production executable

### Hot Reload

When running in development mode (`npm run tauri dev`), the frontend will automatically reload when you make changes to React components or styles.

## Database

The app uses SQLite for local storage. The database is automatically created at:

**Windows**: `C:\Users\<username>\AppData\Local\medical-records\medical.db`

### Schema

- **people**: Stores person profiles (Maria Joseph, Jothy Maria Joseph)
- **bp_records**: Blood pressure readings
- **sugar_records**: Blood sugar readings

### Backup

To backup your data, simply copy the `medical.db` file to a safe location.

## Customization

### Changing Colors

Edit `src/styles/global.css` to modify the color scheme:

```css
:root {
  --primary-blue: #4A90E2;
  --primary-blue-dark: #357ABD;
  --primary-blue-light: #6BA3E8;
  /* ... */
}
```

### Adding More People

Edit `src-tauri/src/database.rs` to add more people to the initial seed data.

### Modifying Fields

Update the form components in `src/components/` to add or remove fields from the data entry forms.

## Support

For issues or questions, please open an issue on GitHub:
https://github.com/kevinsudhan/med-rec/issues
