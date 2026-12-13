# mernPractice

A minimal MERN practice workspace with a Vite + React frontend, Mongoose models, and a MongoDB container.

## Frontend setup

The frontend scaffold follows the Vite React template generated with:

```bash
npm create vite@latest frontend -- --template react
```

Run the frontend:

```bash
cd frontend
npm install
npm run dev
```

## Backend models

Mongoose models are in `backend/models`. Install Mongoose with:

```bash
cd backend
npm install
```

## MongoDB

From the repository root, start the database:

```bash
docker compose up -d
```

MongoDB is available at `mongodb://localhost:27017/mern_practice`.
