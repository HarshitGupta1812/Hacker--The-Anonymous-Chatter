import { useState, useEffect } from "react";
import { getComments, createComment } from "../api/comments";
import Comment from "./Comment";
import Spinner from "./ui/Spinner";

export default function CommentSection({ noteId }) {
  const [tree, setTree] = useState([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    getComments(noteId)
      .then(({ data }) => setTree(data))
      .finally(() => setLoading(false));
  }, [noteId]);

  const handlePost = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setPosting(true);
    try {
      const { data } = await createComment(noteId, { content: text, parentComment: null });
      setTree((prev) => [...prev, data]);
      setText("");
    } finally {
      setPosting(false);
    }
  };

  const handleDeleted = (deletedId) => {
    setTree((prev) => prev.filter((c) => c._id !== deletedId));
  };

  if (loading) return <Spinner />;

  return (
    <div className="flex flex-col gap-2 pt-2">
    
      <form onSubmit={handlePost} className="flex gap-2">
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment…" maxLength={500} className="flex-1 bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-violet-500" />
        <button type="submit" disabled={posting || !text.trim()} className="text-xs px-3 py-1.5 bg-violet-600 hover:bg-violet-500 rounded-lg disabled:opacity-50 transition" >
          {posting ? "…" : "Post"}
        </button>
      </form>

      {tree.length === 0 ? (
        <p className="text-xs text-zinc-600 py-2">No comments yet. Be the first.</p>
      ) : (
        tree.map((comment) => (
          <Comment
            key={comment._id}
            comment={comment}
            noteId={noteId}
            onDeleted={handleDeleted}
            depth={0}
          />
        ))
      )}

    </div>
  );
}