# Day 68: Road Condition Reporter (Infrastructure)

A simple tool for citizens to report road issues like potholes, flooding, or cracks. Each report includes a location tag and timestamp. All data is saved locally in your browser.

## Overview

**Day 68** of the 90 Days Challenge addresses a common infrastructure communication gap: **citizens often have no simple way to report road problems** like potholes, flooding, or cracks. Authorities may remain unaware, and the community lacks a shared picture of road conditions.

This project provides a **lightweight, client‑side road condition reporter** that lets anyone submit a report with:
- Issue type (pothole, flooding, crack, other)
- Location (e.g., intersection, street name)
- Optional description
- Automatic timestamp

All reports are saved in the browser’s `localStorage`, so users can return later and see the history. No accounts, no internet required after the first load, complete privacy.

## Features

### Core Functionality
- **Report Issues** – Choose from four issue types, enter a location, and add an optional description.
- **Timestamping** – Each report is automatically stamped with the current date and time.
- **List View** – Reports are displayed in reverse chronological order (newest first), showing type (with emoji), location, timestamp, and description.
- **Delete Reports** – Remove individual reports with a click.
- **Clear All** – Wipe the entire list with a confirmation prompt.
- **Persistent Storage** – All reports are saved in `localStorage`.

### User Experience
- **Clean, Civic‑Friendly UI** – Soft blues and rounded cards create an approachable feel.
- **Mobile‑Responsive** – Works on phones, tablets, and desktops.
- **Offline Ready** – After the first load, everything works without internet.
- **No Accounts or Tracking** – Complete privacy; data never leaves your browser.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Structure and semantics |
| **CSS3** | Styling, responsive cards, layout |
| **Vanilla JavaScript** | All logic: adding, deleting, timestamping, localStorage sync |
| **localStorage** | Persistent client‑side storage of reports |

The entire application is a single HTML file – no frameworks, no dependencies, no build steps.
