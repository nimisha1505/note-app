# Note App

A simple, fast, and lightweight note-taking application built with vanilla HTML, CSS, and JavaScript.

## Features

✨ **Key Features:**
- 📝 Create, edit, and delete notes
- 💾 Auto-save functionality - notes are saved automatically when you stop typing
- 🔄 Persistent storage - your notes are saved locally and restored when you reload the page
- 🗑️ Easy deletion - remove notes with a single click
- 🎨 Clean and simple interface

## How to Use

1. **Create a Note** - Click the "+" button to add a new note
2. **Write** - Type your notes in the textarea
3. **Save** - Notes auto-save when you click outside the textarea, or click the save icon
4. **Delete** - Click the trash icon to remove a note

## Technologies Used

- **HTML** - Page structure
- **CSS** - Styling and layout
- **JavaScript** - Functionality and local storage management
- **Font Awesome** - Icons for save and trash buttons

## File Structure

```
note-app/
├── index.html      # Main HTML file
├── style.css       # Styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## How It Works

- Notes are stored in the browser's **localStorage**
- When the page loads, all saved notes are retrieved and displayed
- Changes are automatically saved whenever you:
  - Click the save icon
  - Click away from the note (focusout event)
  - Delete a note
- If no notes exist, a blank note is created on first load

## Getting Started

Simply open `index.html` in your web browser and start taking notes!

No server or installation required - everything runs locally in your browser.

## Notes

- Your notes are stored locally in your browser, so clearing your browser data will delete your notes
- Each note is stored as a string in localStorage
