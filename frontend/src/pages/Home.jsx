import {useState, useEffect} from "react";
import {getNotes} from "../api/notes";
import Navbar from "../components/Navbar";
import NoteComposer from "../components/NoteComposer";
import NoteCard from "../components/NoteCard";
import Spinner from "../components/ui/Spinner";

export default function Home() {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState (true);

    useEffect ( () => {
        getNotes()
            .then ( ({data}) => setNotes (data) )
            .finally ( () => setLoading (false) );
    }, [] );

    const handleCreated = (note) => setNotes ( (prev) => [note, ...prev]);
    const handleDeleted = (id) => setNotes ( (prev) => prev.filter ( (n) => n._id !== id ));

    return(
        <>
            <Navbar />

            <main className="max-w-2xl mx-auto px-4 py-6">
                <NoteComposer onCreated={handleCreated} />

                {loading ? (
                    <Spinner />
                    ) : notes.length === 0 ? (
                    <p className="text-center text-zinc-600 text-sm mt-12">
                        No notes yet. Post the first one!
                    </p>
                    ) : (
                    <div className="flex flex-col gap-4">
                        {notes.map((note) => (
                        <NoteCard key={note._id} note={note} onDeleted={handleDeleted} />
                        ))}
                    </div>
                )}
            </main>
        </>
    );
}