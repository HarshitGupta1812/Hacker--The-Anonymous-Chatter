export default function Button({children, onClick, type = "button", variant = "primary", disabled = false, className = ""}) {

    const base = "px-4 py-2 rounded-lg font-medium text-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-950 disabled:opacity-50 disabled:cursor-not-allowed";
    const variants = {
        primary: "bg-violet-600 hover:bg-violet-500 text-white focus:ring-violet-500",
        ghost:   "bg-transparent hover:bg-zinc-800 text-zinc-300 focus:ring-zinc-500",
        danger:  "bg-transparent hover:bg-red-900/40 text-red-400 focus:ring-red-500",
    };

    return (
        <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]} ${className}`}>
            {children}
        </button>
    );
}