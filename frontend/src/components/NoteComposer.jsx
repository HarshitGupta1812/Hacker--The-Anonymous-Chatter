import {useState} from "react";
import {createNote} from "../api/notes";
import Button from "./ui/Button";
import Card from "./ui/Card";

export default function NoteComposer ({onCreated}) {
    const [content, setContent] = useState ("");
    const [loading, setLoading] = useState (false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if ( !content.trim() ) return;
        setLoading (true);

        try{
            const {data} = await createNote({content});
            onCreated (data);
            setContent ("" );
        } finally {
            setLoading (false );
        }
    };

    return(
        <Card className="mb-4">

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="What's on your mind?" rows={3} maxLength={1000} className="bg-transparent resize-none text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none" />
                <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-600"> {content.length}/1000 </span>
                    <Button type="submit" disabled={loading || !content.trim()}>
                        {loading ? "Posting…" : "Post"}
                    </Button>
                </div>
            </form>

        </Card>
    );
}