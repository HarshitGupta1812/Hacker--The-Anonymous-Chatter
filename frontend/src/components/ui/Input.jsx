export default function Input ({label, name, type = "text", value, onChange, placeholder = "", error = "", className = ""}) {

    return(
        <div className={`flex flex-col gap-1 ${className}`}>
            {label && (
                <label htmlFor={name} className="text-sm text-zinc-400 font-medium">
                    {label}
                </label>
            )}

            <input id={name} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition" />

            {error && <p className="text-xs text-red-400">{error}</p>}
        </div>
    );
}