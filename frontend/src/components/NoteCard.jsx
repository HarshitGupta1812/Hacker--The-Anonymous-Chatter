import { useState } from "react";
import { Link } from "react-router-dom";
import { likeNote, deleteNote } from "../api/notes";
import { useAuth } from "../context/AuthContext";
import CommentSection from "./CommentSection";
import Button from "./ui/Button";
import Card   from "./ui/Card";

export default function NoteCard({ note, onDeleted }) {

  const { user } = useAuth();
  const [likes, setLikes] = useState(note.likes.length);
  const [liked, setLiked] = useState(note.likes.includes(user?.id));
  const [showComments, setShowComments] = useState(false);

  const handleLike = async () => {
        try {
            const { data } = await likeNote(note._id);
            setLikes(data.likes);
            setLiked(data.liked);
        } catch {}
    };

  const handleDelete = async () => {
    if (!window.confirm("Delete this note?")) return;
    try {
      await deleteNote(note._id);
      onDeleted(note._id);
    } catch {}
  };

  return (
    <Card className="flex flex-col gap-3">

      <div className="flex items-center justify-between">
        <Link to={`/profile/${note.author.username}`} className="text-sm font-medium text-violet-400 hover:underline">
          @{note.author.username}
        </Link>
        <span className="text-xs text-zinc-600">
          {new Date(note.createdAt).toLocaleDateString()}
        </span>
      </div>

      <p className="text-sm text-zinc-200 whitespace-pre-wrap"> {note.content} </p>

      <div className="flex items-center gap-2 pt-1 border-t border-zinc-800">
        <button onClick={handleLike} className={`flex items-center gap-1 text-xs px-2 py-1 rounded-lg transition ${liked ? "text-violet-400 bg-violet-900/30" : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800"}`} >
          ♥ {likes}
        </button>

        <button onClick={() => setShowComments((v) => !v)} className="text-xs px-2 py-1 rounded-lg text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 transition">
          💬 {showComments ? "Hide" : "Comments"}
        </button>

        {user?.id === note.author._id && (
          <Button variant="danger" onClick={handleDelete} className="ml-auto text-xs px-2 py-1">
            Delete
          </Button>
        )}
      </div>

      {showComments && <CommentSection noteId={note._id} />}

    </Card>
  );
}