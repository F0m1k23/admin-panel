# Vue Admin Panel

Simple admin panel for managing blog posts.

## Stack

- Vue 3
- Vue Router
- Pinia
- JSON Server
- Tailwind CSS

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Start JSON Server:

```bash
npx json-server --watch db.json --port 3000
```

3. Start dev server:

```bash
npm run dev
```

Open http://localhost:5173

## Features

- Create posts
- Edit posts
- Delete posts
- View posts list
- Responsive design
- Mobile-friendly sidebar

## Project Structure

```
src/
├── pages/          # Pages
├── layout/         # Layout components
├── stores/         # Pinia stores
├── router/         # Routes
└── style.css       # Styles
```

## License

MIT
