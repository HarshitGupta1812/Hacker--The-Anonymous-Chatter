import { useState } from "react";
import { Link } from "react-router-dom";
import { likeComment, deleteComment, createComment } from "../api/comments";
import { useAuth } from "../context/AuthContext";

const MAX_DEPTH = 5;

export default function Comment({ comment, noteId, onDeleted, depth = 0 }) {
  const { user }  = useAuth();
  const [likes, setLikes] = useState(comment.likes.length);
  const [liked, setLiked] = useState(comment.likes.includes(user?.id));
  const [replying, setReplying] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [replies, setReplies] = useState(comment.replies || []);
  const [loading, setLoading] = useState(false);

  const handleLike = async () => {
    try {
      const { data } = await likeComment(comment._id);
      setLikes(data.likes);
      setLiked(data.liked);
    } catch {}
  };

  const handleDelete = async () => {
    try {
      await deleteComment(comment._id);
      onDeleted(comment._id);
    } catch {}
  };

  const handleReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setLoading(true);

    try {
      const { data } = await createComment(noteId, {
        content:       replyText,
        parentComment: comment._id,
      });
      setReplies((prev) => [...prev, data]);
      setReplyText("");
      setReplying(false);
    } finally {
      setLoading(false);
    }
  };

  const handleChildDeleted = (deletedId) => {
    setReplies((prev) => prev.filter((r) => r._id !== deletedId));
  };

  return (
    <div className={`${depth > 0 ? "ml-4 pl-3 border-l border-zinc-800" : ""}`}>
      <div className="py-2">

        <div className="flex items-center gap-2 mb-1">
          <Link to={`/profile/${comment.author.username}`} className="text-xs font-medium text-violet-400 hover:underline">
            @{comment.author.username}
          </Link>
          <span className="text-xs text-zinc-700">
            {new Date(comment.createdAt).toLocaleDateString()}
          </span>
        </div>

        <p className="text-sm text-zinc-300 whitespace-pre-wrap"> {comment.content} </p>

        <div className="flex items-center gap-2 mt-2">
          <button onClick={handleLike} className={`text-xs flex items-center gap-1 px-2 py-0.5 rounded transition ${liked ? "text-violet-400 bg-violet-900/30" : "text-zinc-600 hover:text-zinc-400"}`} >
            ♥ {likes}
          </button>

          {depth < MAX_DEPTH && (
            <button
              onClick={() => setReplying((v) => !v)}
              className="text-xs text-zinc-600 hover:text-zinc-400 transition"
            >
              {replying ? "Cancel" : "Reply"}
            </button>
          )}

          {user?.id === comment.author._id && (
            <button onClick={handleDelete} className="text-xs text-red-800 hover:text-red-500 transition ml-auto">
              Delete
            </button>
          )}
        </div>

        {replying && (
          <form onSubmit={handleReply} className="mt-2 flex gap-2">
            <input type="text" value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="Write a reply…" maxLength={500} className="flex-1 bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-violet-500"/>
            
            <button type="submit" disabled={loading || !replyText.trim()} className="text-xs px-3 py-1.5 bg-violet-600 hover:bg-violet-500 rounded-lg disabled:opacity-50 transition">
              {loading ? "…" : "Reply"}
            </button>
          </form>
        )}

      </div>

      {replies.map((reply) => (
        <Comment
          key={reply._id}
          comment={reply}
          noteId={noteId}
          onDeleted={handleChildDeleted}
          depth={depth + 1}
        />
      ))}

    </div>
  );
}