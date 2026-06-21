const express = require("express");
const app = express();

const cors = require("cors");
require("dotenv").config();

const authRoutes = require ( "./routes/auth.routes");
const noteRoutes = require ("./routes/note.routes");
const commentRoutes = require ("./routes/comment.routes");
const profileRoutes = require ("./routes/profile.routes");

app.use ( cors({origin: process.env.CLIENT_URL || "http://localhost:5173"}));
app.use (express.json() );

app.use ("/api/auth", authRoutes );
app.use ("/api/notes", noteRoutes );
app.use ("/api/comments", commentRoutes );
app.use ("/api/profile", profileRoutes );

app.use ( (err, req, res, next) => {
    console.log(err.stack);
    res.status(err.status||500).json({message:err.message||"Server Error"});
});

module.exports = app;