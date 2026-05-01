# Love Letters

Love Letters is a small web app for writing private, shareable letters. A sender writes a message, optionally schedules when it can be opened, and receives a share link plus QR code for the recipient.

## Demo

Live demo: https://love-letter.aurarios.cloud

Use the live site to see the current deployed experience without running the project locally.

## Features

- Create private letters with optional recipient names.
- Generate shareable letter links.
- Generate QR codes for sharing.
- Support scheduled letters that stay locked until their open date.
- Store letters in SQLite through a lightweight Express API.

## Tech Stack

- React + Vite frontend
- Express backend
- SQLite via `better-sqlite3`
- Docker Compose deployment

## Local Development

Install and run the backend:

```bash
cd server
npm install
npm run dev
```

Install and run the frontend:

```bash
cd client
npm install
npm run dev
```

The frontend dev server proxies API requests to the backend.

## Environment

Copy `.env.example` to `.env` if you need to customize runtime settings. Do not commit real `.env` files or database files.

