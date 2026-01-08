# DTF Productivity Tracker

A complete employee productivity tracking web application for print-on-demand warehouses. Track daily output across 4 production steps: Picking, Printing, Heat-Pressing, and Shipping.

---

## COMPLETE SETUP GUIDE (For Non-Coders)

Follow these steps EXACTLY in order. Don't skip any steps.

---

### STEP 1: Install Node.js

Node.js is the software that runs this application on your computer.

1. Open your web browser (Chrome, Safari, etc.)
2. Go to: **https://nodejs.org**
3. Click the big green button that says **"LTS"** (the version number doesn't matter, just click LTS)
4. A file will download (it's about 30MB)
5. **Find the downloaded file** in your Downloads folder and double-click it
6. Follow the installer:
   - Click "Continue" through each screen
   - Agree to the license
   - Click "Install"
   - Enter your computer password if asked
   - Click "Close" when done

**To verify Node.js installed correctly:**
1. Open **Terminal** (on Mac: press `Cmd + Space`, type "Terminal", press Enter)
2. Type this command and press Enter:
   ```
   node --version
   ```
3. You should see something like `v20.10.0` (the numbers might be different, that's OK)

---

### STEP 2: Install Visual Studio Code

Visual Studio Code (VS Code) is where you can view and edit the code.

1. Go to: **https://code.visualstudio.com**
2. Click the big blue **"Download"** button
3. A file will download
4. **On Mac:** Open the downloaded zip file, then drag the "Visual Studio Code" app to your Applications folder
5. **On Windows:** Run the downloaded installer and click through the setup

---

### STEP 3: Open the Project in VS Code

1. Open **Visual Studio Code**
2. Click **File** → **Open Folder**
3. Navigate to this folder: `dtf-productivity-tracker`
4. Click **Open** or **Select Folder**

You should now see all the project files on the left side of VS Code.

---

### STEP 4: Open the Terminal in VS Code

1. In VS Code, click **Terminal** in the top menu
2. Click **New Terminal**
3. A terminal panel will appear at the bottom of VS Code

---

### STEP 5: Install Dependencies (First Time Only)

In the terminal at the bottom of VS Code, type this command and press Enter:

```
npm install
```

Wait for it to finish (usually 30-60 seconds). You'll see some text scroll by, and when it's done you'll see your cursor again.

**Note:** You only need to do this once. Skip this step in the future.

---

### STEP 6: Start the Application

In the terminal, type this command and press Enter:

```
npm run dev
```

You should see something like:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

**Your application is now running!**

---

### STEP 7: Open the Application

1. Open your web browser (Chrome works best)
2. Go to: **http://localhost:3000**

The application should load and show the login screen with 4 sample employees.

---

## HOW TO USE THE APPLICATION

### Logging In
- Click on any employee name to log in as that person
- There's no password - this is designed for trusted team use

### Dashboard
- Shows everyone's performance at a glance
- Displays today's numbers and weekly trends
- The 7-day chart shows total output for each person

### Log Entry
- Click "Log Entry" in the navigation
- Type your numbers for each category (Picking, Printing, Heat-Pressing, Shipping)
- Click "Save Entry"
- You can also edit past entries by selecting a different date

### Leaderboard
- Click "Leaderboard" to see rankings
- Switch between categories using the colored tabs
- Change time range (This Week, 2 Weeks, This Month)
- Creates friendly competition to motivate the team

### Settings
- **Add New Employee:** Type their full name and click "Add"
- **Remove Employee:** Click the trash icon next to their name
- **Export Data:** Downloads a backup file of all your data
- **Import Data:** Restore from a previously exported backup

---

## DAILY USAGE

### Starting the App Each Day

1. Open **Visual Studio Code**
2. Open the Terminal (**Terminal** → **New Terminal**)
3. Make sure you're in the right folder (you should see `dtf-productivity-tracker` in the terminal)
4. Type `npm run dev` and press Enter
5. Open **http://localhost:3000** in your browser

### Stopping the App

1. Click in the terminal in VS Code
2. Press **Ctrl + C** (or **Cmd + C** on Mac)
3. The app will stop running

---

## ACCESSING FROM OTHER DEVICES (Phones/Tablets)

To access the app from phones or tablets on the same WiFi network:

1. Stop the app if it's running (Ctrl + C)
2. Start it with this command instead:
   ```
   npm run dev -- --host
   ```
3. You'll see something like:
   ```
   ➜  Network: http://192.168.1.100:3000/
   ```
4. On your phone/tablet, open the browser and go to that network address

**Important:** All devices must be on the same WiFi network.

---

## BACKING UP YOUR DATA

Your data is stored in the browser's localStorage. **If you clear your browser data, you'll lose everything!**

### To Create a Backup:
1. Log into the app
2. Go to **Settings**
3. Click **Export Data**
4. Save the downloaded file somewhere safe (like Google Drive or Dropbox)

### To Restore a Backup:
1. Go to **Settings**
2. Click **Import Data**
3. Select your backup file

**Recommendation:** Export your data weekly and keep backups in a safe place.

---

## TROUBLESHOOTING

### "npm: command not found"
Node.js isn't installed correctly. Go back to Step 1 and reinstall.

### "ENOENT: no such file or directory"
You're not in the right folder. In Terminal, type:
```
cd dtf-productivity-tracker
```
Then try the command again.

### The page shows a blank screen
1. Open your browser's Developer Tools (F12 or Cmd+Option+I)
2. Look at the Console tab for red error messages
3. Try refreshing the page (Cmd+R or F5)

### Data disappeared
Your browser data was cleared. Restore from a backup (see Backing Up Your Data above).

### Port 3000 is already in use
Another app is using port 3000. Either:
- Close that app and try again, OR
- Start with a different port: `npm run dev -- --port 3001` then go to http://localhost:3001

---

## MAKING CHANGES

### Changing Employee Starting Colors
Edit the file: `src/context/DataContext.jsx`
Find the `colors` array around line 75 and modify the hex color codes.

### Changing the App Title
Edit the file: `index.html`
Find the `<title>` tag and change the text.

### Changing Styles/Colors
Edit the file: `src/index.css`
Look for `--primary` at the top to change the main purple color.

---

## FOLDER STRUCTURE

```
dtf-productivity-tracker/
├── index.html          # Main HTML file
├── package.json        # Project configuration
├── src/
│   ├── main.jsx        # App entry point
│   ├── App.jsx         # Main app component
│   ├── index.css       # All styles
│   ├── components/     # UI components
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── LogEntry.jsx
│   │   ├── Leaderboard.jsx
│   │   └── Settings.jsx
│   └── context/
│       └── DataContext.jsx  # Data management
└── public/
    └── favicon.svg     # Browser tab icon
```

---

## QUICK REFERENCE COMMANDS

| What you want to do | Command |
|---------------------|---------|
| Install dependencies (first time) | `npm install` |
| Start the app | `npm run dev` |
| Start with network access | `npm run dev -- --host` |
| Stop the app | `Ctrl + C` |
| Build for production | `npm run build` |

---

## SUPPORT

If something isn't working:
1. Make sure you followed every step in the setup guide
2. Try closing everything and starting over from Step 6
3. Make sure your Node.js version is 18 or higher (`node --version`)

---

Built with React, Vite, and Recharts. Data stored in browser localStorage.
