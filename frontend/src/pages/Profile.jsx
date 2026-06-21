import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProfile, updateProfile } from "../api/profile";
import { useAuth } from "../context/AuthContext";
import Navbar  from "../components/Navbar";
import Card    from "../components/ui/Card";
import Button  from "../components/ui/Button";
import Spinner from "../components/ui/Spinner";

export default function Profile() {

  const { username }  = useParams();
  const { user, login } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);

  const isOwner = user?.username === username;

  useEffect(() => {
    setLoading(true);
    getProfile(username)
      .then(({ data }) => {
        setProfile(data);
        setBio(data.description || "");
      })
      .finally(() => setLoading(false));
  }, [username]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await updateProfile({ description: bio });
      setProfile(data);
      login({ ...user, description: data.description }, localStorage.getItem("token"));
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <><Navbar /><Spinner /></>;

  if (!profile)
    return (
      <>
        <Navbar />
        <p className="text-center text-zinc-500 mt-20">User not found.</p>
      </>
    );

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <Card className="flex flex-col gap-4">
          {/* Avatar placeholder */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-violet-800 flex items-center justify-center text-xl font-bold text-violet-200">
              {profile.username[0].toUpperCase()}
            </div>
            <div>
              <h1 className="text-lg font-semibold">@{profile.username}</h1>
              <p className="text-xs text-zinc-500">{profile.email}</p>
            </div>
            {isOwner && !editing && (
              <Button
                variant="ghost"
                onClick={() => setEditing(true)}
                className="ml-auto text-xs"
              >
                Edit bio
              </Button>
            )}
          </div>

          {editing ? (
            <div className="flex flex-col gap-2">
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                maxLength={300}
                placeholder="Tell the world who you are…"
                className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
              />
              <div className="flex gap-2 justify-end">
                <Button variant="ghost" onClick={() => setEditing(false)} className="text-xs">
                  Cancel
                </Button>
                <Button onClick={handleSave} disabled={saving} className="text-xs">
                  {saving ? "Saving…" : "Save"}
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-zinc-400">
              {profile.description || (isOwner ? "No bio yet — add one!" : "No bio.")}
            </p>
          )}
        </Card>
      </main>
    </>
  );
}