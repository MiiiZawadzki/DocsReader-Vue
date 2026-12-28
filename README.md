<img src="docs/logo.png" alt="DocsReader logo" width="96">

# DocsReader Vue

This project is the frontend of the **DocsReader** app, built with Vue 3. DocsReader is used to share PDF documents with people and confirm that they have actually read them. The backend lives in a separate repository: [DocsReader-Laravel](https://github.com/MiiiZawadzki/DocsReader-Laravel).

## Screenshots

![Document reader showing page 3 of 4 and a countdown](docs/screenshots/reading.png)
*Reading a document: the next page unlocks when the countdown next to the page number ends*

![Statistics with the average time per page and a list of reading sessions](docs/screenshots/statistics.png)
*Manager statistics: time spent on each page and who has confirmed reading*

![Document list with read and unread documents](docs/screenshots/documents.png)
*Document list: what is still waiting and what has been read*

## Features

**For readers**
- list of assigned documents, split into read and unread
- PDF reader with a minimum reading time per page, which counts only while the tab is visible and in focus
- reading confirmation, unlocked once every page has had its time
- reading history and statistics

**For managers**
- creating, editing and deleting documents
- assigning documents to users
- reading statistics for all documents and for each one

The interface is available in English and Polish, and updates in real time over WebSockets.

## Tech stack

- Vue 3, Vue Router, Pinia and Vue I18n
- Vite and Tailwind CSS
- PDF.js for documents and D3 for charts
- Laravel Echo with Reverb for real-time updates
- Vitest and Vue Test Utils

## Setup

You need Node.js 20 and a running [DocsReader API](https://github.com/MiiiZawadzki/DocsReader-Laravel).

1. Copy the `.env.example` file to `.env` and set the API and Reverb addresses

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app is then available at `http://localhost:5173`.

## Testing
Run unit tests using:
```bash
npm run test:unit
```

## Build
Create a production build in the `dist` directory:
```bash
npm run build
```
