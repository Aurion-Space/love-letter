# Love Letters 💌
## Write love that lasts forever

---

## 1. Project Overview

**Love Letters** is a minimalist digital love letter application that allows anyone to write heartfelt letters, optionally schedule them for a future date, and share them with their loved ones via QR codes and shareable links. The app features a romantic, warm aesthetic with envelope opening animations and typewriter-style letter presentation.

### Tech Stack Summary

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18, Vite 5, Tailwind CSS 3 |
| **Backend** | Express 4, better-sqlite3 |
| **ID Generation** | nanoid |
| **QR Codes** | qrcode |
| **Module System** | ESM (ES Modules) |

---

## 2. Project Structure

```
love-letters/
├── ARCHITECTURE.md              # This document (project metadata)
├── README.md                     # Project documentation and setup guide
│
├── server/                      # Express backend — SELF-CONTAINED
│   ├── index.js                 # Entry point: configure app, mount routes, start()
│   ├── db.js                    # Database connection and initialization
│   ├── package.json             # Backend dependencies only
│   │
│   ├── db/
│   │   ├── schema.sql           # SQL DDL — CREATE TABLE statements
│   │   └── love_letters.db      # SQLite database file (generated)
│   │
│   ├── routes/
│   │   └── index.js             # All API route handlers
│   │
│   └── node_modules/            # Backend dependencies
│
└── client/                      # React frontend — SELF-CONTAINED
    ├── index.html               # Vite HTML template
    ├── vite.config.js           # Vite configuration with API proxy
    ├── package.json             # Frontend dependencies only
    ├── tailwind.config.js       # Tailwind CSS configuration
    ├── postcss.config.js        # PostCSS configuration
    │
    ├── src/
    │   ├── main.jsx             # ReactDOM.createRoot entry point
    │   ├── App.jsx              # Root component with routing
    │   ├── App.css              # Global styles and animations
    │   ├── index.css            # Tailwind imports and base styles
    │   │
    │   ├── pages/
    │   │   ├── Home.jsx         # Landing page with create letter form
    │   │   ├── LetterViewer.jsx # View a received letter (with animation)
    │   │   └── NotFound.jsx     # 404 page
    │   │
    │   ├── components/
    │   │   ├── LetterForm.jsx       # Letter creation form
    │   │   ├── LetterPreview.jsx    # Preview of letter before sending
    │   │   ├── EnvelopeAnimation.jsx# Animated envelope opening
    │   │   ├── LetterDisplay.jsx    # Beautiful letter rendering
    │   │   ├── QRCodeDisplay.jsx    # QR code generation and display
    │   │   ├── ShareModal.jsx       # Share options modal
    │   │   ├── DatePicker.jsx       # Scheduled date picker
    │   │   └── TypewriterText.jsx   # Typewriter animation effect
    │   │
    │   ├── hooks/
    │   │   └── useLetter.js     # Custom hook for letter API calls
    │   │
    │   ├── utils/
    │   │   └── api.js           # API client with fetch wrapper
    │   │
    │   └── assets/
    │       └── fonts/           # Custom fonts (typewriter, cursive)
    │
    └── node_modules/            # Frontend dependencies
```

---

## 3. Server Package Configuration

### 3a. `server/package.json` — Backend Dependencies

```json
{
  "name": "love-letters-server",
  "version": "1.0.0",
  "description": "Express server for Love Letters web app - Write love that lasts forever 💌",
  "type": "module",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "keywords": ["love", "letters", "express", "sqlite"],
  "license": "MIT",
  "dependencies": {
    "better-sqlite3": "^11.6.0",
    "cors": "^2.8.5",
    "express": "^4.21.1",
    "nanoid": "^5.0.8",
    "qrcode": "^1.5.4"
  },
  "devDependencies": {
    "nodemon": "^3.1.7"
  }
}
```

### 3b. `client/package.json` — Frontend Dependencies

```json
{
  "name": "love-letters-client",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "@vitejs/plugin-react": "^4.0.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.32",
    "autoprefixer": "^10.4.16"
  }
}
```

---

## 4. Client Vite Configuration

### `client/vite.config.js`

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true
      }
    }
  }
});
```

---

## 5. API Design

**Base URL:** `http://localhost:3001/api`  
**Frontend Proxy:** `/api/*` → `http://localhost:3001/api`

### Response Envelope Format

All API responses use a consistent envelope structure:

```json
// Success
{ "success": true, "data": <payload> }

// Error
{ "success": false, "error": "<human-readable message>" }
```

---

### GET /api/health

Health check endpoint.

**Response 200:**
```json
{
  "success": true,
  "data": {
    "status": "ok",
    "timestamp": "2024-01-15T10:30:00.000Z",
    "service": "Love Letters API"
  }
}
```

---

### POST /api/letters

Create a new love letter.

**Request Body:**
```json
{
  "content": "string (required, 1-10000 characters)",
  "recipient_name": "string (optional, max 100 characters)",
  "scheduled_date": "string (optional, ISO 8601 date format)"
}
```

**Response 201:**
```json
{
  "success": true,
  "data": {
    "id": "abc123xyz789",
    "content": "My dearest love...",
    "recipient_name": "Sweetheart",
    "scheduled_date": "2024-02-14T00:00:00.000Z",
    "created_at": "2024-01-15T10:30:00.000Z",
    "is_locked": 0,
    "share_url": "http://localhost:5173/letter/abc123xyz789"
  }
}
```

**Response 400 (Validation Error):**
```json
{ "success": false, "error": "Letter content is required" }
```

**Response 400 (Content Too Long):**
```json
{ "success": false, "error": "Letter content exceeds maximum length of 10,000 characters" }
```

---

### GET /api/letters/:id

Retrieve a love letter by its unique ID.

**URL Parameters:**
- `id` — The unique letter identifier (nanoid, 12 characters)

**Response 200:**
```json
{
  "success": true,
  "data": {
    "id": "abc123xyz789",
    "content": "My dearest love...",
    "recipient_name": "Sweetheart",
    "scheduled_date": "2024-02-14T00:00:00.000Z",
    "created_at": "2024-01-15T10:30:00.000Z",
    "is_locked": 1
  }
}
```

**Response 404 (Not Found):**
```json
{ "success": false, "error": "Letter not found" }
```

**Response 400 (Invalid ID):**
```json
{ "success": false, "error": "Letter ID is required" }
```

---

### POST /api/letters/:id/qrcode

Generate a QR code for a letter's shareable link.

**URL Parameters:**
- `id` — The unique letter identifier

**Query Parameters:**
- `size` — QR code size in pixels (default: 300, max: 500)

**Response 200:**
```json
{
  "success": true,
  "data": {
    "qr_code": "data:image/png;base64,...",
    "share_url": "http://localhost:5173/letter/abc123xyz789"
  }
}
```

**Response 400 (Invalid Size):**
```json
{ "success": false, "error": "Invalid QR code size" }
```

---

## 6. Database Schema

### Database Configuration

- **Engine:** SQLite via `better-sqlite3`
- **Location:** `server/db/love_letters.db`
- **Journal Mode:** WAL (Write-Ahead Logging) for concurrent access
- **Foreign Keys:** Enabled

### Tables

#### `letters`

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | TEXT | PRIMARY KEY | Unique letter identifier (nanoid, 12 chars) |
| `content` | TEXT | NOT NULL | The letter's full text content |
| `recipient_name` | TEXT | NULL | Optional recipient's name |
| `scheduled_date` | TEXT | NULL | ISO 8601 date for scheduled delivery |
| `created_at` | TEXT | NOT NULL | ISO 8601 timestamp of creation |
| `is_locked` | INTEGER | DEFAULT 0 | Boolean flag (0/1) for time-lock |

### Indexes

```sql
CREATE INDEX idx_letters_id ON letters(id);
CREATE INDEX idx_letters_scheduled_date ON letters(scheduled_date);
```

### Schema SQL

```sql
-- Drop existing table for clean recreation
DROP TABLE IF EXISTS letters;

-- Create letters table
CREATE TABLE letters (
    id TEXT PRIMARY KEY,
    content TEXT NOT NULL,
    recipient_name TEXT,
    scheduled_date TEXT,
    created_at TEXT NOT NULL,
    is_locked INTEGER DEFAULT 0
);

-- Index for efficient lookups by letter id
CREATE INDEX idx_letters_id ON letters(id);

-- Index for efficient lookups by scheduled_date
CREATE INDEX idx_letters_scheduled_date ON letters(scheduled_date);
```

---

## 7. Frontend Design System

### Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| **Blush Pink** | `#FFB6C1` | Primary accent, buttons, highlights |
| **Soft Lavender** | `#E6E6FA` | Secondary accent, backgrounds |
| **Warm Peach** | `#FFDAB9` | Tertiary accent, cards |
| **Cream White** | `#FFFAF0` | Primary background |
| **Rose Gold** | `#B76E79` | Primary text, icons |
| **Deep Rose** | `#8B4557` | Headings, emphasis |
| **Petal Pink** | `#FFE4E1` | Input backgrounds, subtle highlights |
| **Charcoal** | `#2D2D2D` | Body text |

### Typography

| Element | Font | Fallback |
|---------|------|----------|
| **Headings** | 'Playfair Display', serif | Georgia, serif |
| **Body** | 'Quicksand', sans-serif | Arial, sans-serif |
| **Letter Content** | 'Special Elite', monospace | 'Courier New', monospace |
| **Accents** | 'Dancing Script', cursive | cursive |

### Spacing System

| Token | Value | Usage |
|-------|-------|-------|
| `xs` | 4px | Tight spacing |
| `sm` | 8px | Component internal |
| `md` | 16px | Standard spacing |
| `lg` | 24px | Section spacing |
| `xl` | 32px | Page sections |
| `2xl` | 48px | Major sections |

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `sm` | 8px | Buttons, inputs |
| `md` | 16px | Cards, containers |
| `lg` | 24px | Modals |
| `full` | 9999px | Pills, avatars |

### Shadows

```css
--shadow-soft: 0 4px 20px rgba(183, 110, 121, 0.1);
--shadow-medium: 0 8px 30px rgba(183, 110, 121, 0.15);
--shadow-strong: 0 12px 40px rgba(183, 110, 121, 0.2);
```

---

## 8. UI Components

### 8.1 LetterForm

**Purpose:** Create new love letters

**Fields:**
- `content` — Textarea with typewriter styling (required)
- `recipient_name` — Text input for recipient (optional)
- `scheduled_date` — Date picker for time-lock (optional)

**States:**
- Default: Empty form with placeholders
- Typing: Character count visible
- Submitting: Loading spinner on button
- Error: Red border on invalid fields
- Success: Redirect to share modal

### 8.2 EnvelopeAnimation

**Purpose:** Animated reveal when opening a letter

**Animation Sequence:**
1. Envelope appears with letter inside (0ms)
2. Envelope flaps open (500ms)
3. Letter slides up and unfolds (800ms)
4. Content fades in with typewriter effect (1000ms)

**CSS Keyframes:**
```css
@keyframes envelopeOpen { /* flap animation */ }
@keyframes letterSlide { /* letter emergence */ }
@keyframes letterUnfold { /* paper unfold effect */ }
@keyframes fadeIn { /* content reveal */ }
```

### 8.3 LetterDisplay

**Purpose:** Beautiful rendering of letter content

**Features:**
- Paper texture background
- Typewriter font for content
- Handwritten-style signature
- Optional recipient greeting
- Decorative borders and flourishes

### 8.4 QRCodeDisplay

**Purpose:** Show QR code for sharing

**Features:**
- Generated QR code as PNG
- Download button
- Copy link button
- Share via native share API (mobile)

### 8.5 ShareModal

**Purpose:** Share letter options

**Features:**
- QR code display
- Direct link with copy button
- Social share buttons (optional)
- Close button

### 8.6 DatePicker

**Purpose:** Select future date for time-lock

**Features:**
- Calendar view
- Minimum date: tomorrow
- Visual feedback for selected date
- Clear button

---

## 9. Page Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | Home | Landing page with create letter form |
| `/letter/:id` | LetterViewer | View a specific letter with animation |
| `*` | NotFound | 404 page |

---

## 10. Features

### 10.1 Write Love Letters

- Rich textarea with character limit (10,000)
- Optional recipient name field
- Auto-save to localStorage (draft)
- Real-time character count
- Beautiful typewriter-style font

### 10.2 Schedule for Future Date

- Date picker with future-only selection
- Letter is marked as `is_locked = 1` until date arrives
- Visual indicator for scheduled letters
- Locked letters show countdown or "Coming soon" message

### 10.3 QR Code Generation

- Automatic QR code generation on letter creation
- Encodes shareable URL
- Downloadable as PNG image
- Customizable size

### 10.4 Shareable Links

- Unique URL per letter: `/letter/:id`
- Copy to clipboard functionality
- Native share API on mobile devices

### 10.5 Envelope Opening Animation

- Cinematic reveal experience
- Envelope opens with paper emerging
- Smooth CSS animations
- Delightful user experience

### 10.6 Beautiful Letter Viewer

- Paper-like design with subtle texture
- Typewriter font for authentic feel
- Greeting with recipient name
- Signature area
- Print-friendly styling

---

## 11. Run Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Start the server
npm start
# or for development with auto-reload:
npm run dev
```

**Server will start on:** `http://localhost:3001`

### Frontend Setup

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start the development server
npm run dev
```

**Frontend will start on:** `http://localhost:5173`

### Full Stack Development

Run both servers simultaneously in separate terminals:
1. Terminal 1: `cd server && npm start`
2. Terminal 2: `cd client && npm run dev`

---

## 12. Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | 3001 | Server port |
| `DATABASE_PATH` | `server/db/love_letters.db` | SQLite database location |

---

## 13. Key Conventions

### Code Style

- **ESM Modules:** All files use `import`/`export` syntax
- **Async/Await:** Preferred for async operations
- **Consistent Naming:** camelCase for variables/functions, PascalCase for components

### File Organization

- **server/:** All backend code — never mix with client
- **client/:** All frontend code — never mix with server
- **Root directory:** Only `ARCHITECTURE.md` and `README.md`

### Path Conventions

- All imports use relative paths (`./` or `../`)
- Frontend API calls use `/api/*` paths (no hardcoded URLs)
- `__dirname` in server files: `dirname(fileURLToPath(import.meta.url))`

### API Conventions

- All responses use envelope format: `{ success, data/error }`
- HTTP status codes: 200 (success), 201 (created), 400 (bad request), 404 (not found), 500 (error)
- Input validation on all endpoints
- SQL injection prevention via parameterized queries

---

## 14. Future Considerations

### Potential Enhancements

- Email notification when scheduled letter is unlocked
- Password protection option for letters
- Multiple letter templates/themes
- Letter stickers and decorations
- Analytics dashboard for sent letters
- Reply functionality
- Letter templates (anniversary, birthday, etc.)

---

*Document Version: 1.0*  
*Last Updated: 2024*
