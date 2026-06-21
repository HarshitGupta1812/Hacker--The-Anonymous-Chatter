import {Link, useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";
import Button from "./ui/Button";

export default function Navbar() {
    const {user, logout} = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate ("/signin");
    };

    return(
        <nav className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur border-b border-zinc-800">
            <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">

                <Link to="/" className="font-semibold text-violet-400 tracking-tight"> Hacker 👾 </Link>

                {user && (
                <div className="flex items-center gap-3">
                    <Link to={`/profile/${user.username}`} className="text-sm text-zinc-400 hover:text-zinc-100 transition">
                        @{user.username}
                    </Link>
                    <Button variant="ghost" onClick={handleLogout} className="text-xs">
                        Sign out
                    </Button>
                </div>
                )}

            </div>
        </nav>
    );
}