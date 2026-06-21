import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";
import {signup} from "../api/auth";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function SignUp() {
    const {login} = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({username: "", email: "", password: ""});
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});

        try{
            const {data} = await signup (form);
            login (data.user, data.token );
            navigate ("/");
        } catch (err) {
            const serverErrors = err.response?.data?.errors;
            if ( serverErrors ) {
                const mapped = {};
                serverErrors.forEach (({field, message}) => (mapped[field] = message));
                setErrors (mapped);
            } else {
                setErrors ({general: err.response?.data?.message || "Sign up failed"});
            }
        } finally {
            setLoading (false);
        }
    };

    return(
        <div className="min-h-screen flex items-center justify-center px-4">
            <Card className="w-full max-w-sm">

                <h1 className="text-xl font-semibold mb-6 text-center"> Create account </h1>

                {errors.general && (<p className="text-red-400 text-sm mb-4 text-center">{errors.general}</p>)}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <Input label="Username"  name="username" value={form.username} onChange={handleChange} error={errors.username} />
                    <Input label="Email"     name="email"    type="email" value={form.email} onChange={handleChange} error={errors.email} />
                    <Input label="Password"  name="password" type="password" value={form.password} onChange={handleChange} error={errors.password} />
                    <Button type="submit" disabled={loading} className="mt-2 w-full"> {loading ? "Creating…" : "Sign up"} </Button>
                </form>

                <p className="text-sm text-zinc-500 text-center mt-4">
                    Already have an account?{" "}
                    <Link to="/signin" className="text-violet-400 hover:underline">Sign in</Link>
                </p>

            </Card>
        </div>
    );
}