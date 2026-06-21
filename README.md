<p align="center">
  <img src="frontend/public/apple-touch-icon.png" width="80" height="80" alt="Hacker logo" />
</p>

<h1 align="center">Hacker — The Anonymous Chatter</h1>

<p align="center">
  A full-stack social feed with nested, Reddit-style comment threads.<br/>
  React · Express · MongoDB
</p>

---

## Features

- **Auth** — sign up / sign in with bcrypt-hashed passwords and JWT sessions
- **Profiles** — username + editable bio
- **Feed** — global feed of short text "notes," likeable by any user
- **Nested comments** — reply to a comment, reply to a reply, rendered as a recursive tree on the frontend
- **Likes** — on both notes and individual comments, with optimistic toggle UI

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React, React Router, Tailwind CSS, Axios |
| Backend | Node.js, Express |
| Database | MongoDB + Mongoose |
| Auth | JWT, bcrypt |
| Validation | Zod |

## Project Structure

```
hacker-anonymous-chatter/
├── backend/
│   ├── config/          # DB connection
│   ├── controllers/     # Route handlers (auth, note, comment, profile)
│   ├── middleware/      # JWT auth guard, Zod validation wrapper
│   ├── models/          # User, Note, Comment (Mongoose schemas)
│   ├── routes/          # Express routers
│   ├── utils/           # buildCommentTree.js
│   ├── validators/      # Zod schemas
│   ├── app.js
│   └── server.js
└── frontend/
    ├── public/           
    └── src/
        ├── api/          # Axios calls per resource
        ├── components/   # Navbar, NoteCard, Comment (recursive), UI kit
        ├── context/       # AuthContext
        ├── pages/        # SignIn, SignUp, Home, Profile
        ├── App.jsx
        └── main.jsx
```

## How Nested Comments Work

Comments use **parent referencing**: each comment stores an optional `parentComment` ID pointing to the comment it replies to (`null` for top-level comments).

```
Note
 ├─ Comment A           (parentComment: null)
 │   ├─ Comment A1      (parentComment: A)
 │   │   └─ Comment A1a (parentComment: A1)
 │   └─ Comment A2      (parentComment: A)
 └─ Comment B           (parentComment: null)
```

The backend fetches **all** comments for a note in a single flat query, then assembles them into a tree in one pass (`backend/utils/buildCommentTree.js`). The frontend's `Comment` component renders itself recursively for each reply, so adding a new reply only updates the relevant subtree — no full re-fetch needed.

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local instance or a [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

### 1. Clone & install

```bash
git clone <your-repo-url>
cd hacker-anonymous-chatter

cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment variables

**`backend/.env`**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/hacker-chatter
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

**`frontend/.env`**
```
VITE_API_URL=http://localhost:5000/api
```

### 3. Run it

```bash
# Terminal 1 — backend
cd backend
npm run dev

# Terminal 2 — frontend
cd frontend
npm run dev
```

Visit **http://localhost:5173**.

## API Reference

| Method | Route | Auth | Purpose |
|---|---|---|---|
| `POST` | `/api/auth/signup` | — | Register |
| `POST` | `/api/auth/signin` | — | Log in, returns JWT |
| `GET` | `/api/profile/:username` | — | View a profile |
| `PATCH` | `/api/profile/me` | ✓ | Edit own bio |
| `GET` | `/api/notes` | ✓ | Global feed |
| `POST` | `/api/notes` | ✓ | Create a note |
| `PATCH` | `/api/notes/:id/like` | ✓ | Toggle like on a note |
| `DELETE` | `/api/notes/:id` | ✓ | Delete own note |
| `GET` | `/api/comments/:noteId` | ✓ | Get a note's comment tree |
| `POST` | `/api/comments/:noteId` | ✓ | Add a comment or reply |
| `PATCH` | `/api/comments/:id/like` | ✓ | Toggle like on a comment |
| `DELETE` | `/api/comments/:id` | ✓ | Delete a comment + its replies |

## Roadmap Ideas

- [ ] Pagination / infinite scroll on the feed
- [ ] Edit notes and comments
- [ ] Notifications on reply/like
- [ ] Image attachments on notes
- [ ] Rate limiting on auth and posting routes

## License

This project was built for learning and practice purposes. Use it however you'd like.