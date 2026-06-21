import {Routes, Route, Navigate} from "react-router-dom";
import {useAuth} from "./context/AuthContext";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import Profile from "./pages/Profile";

function PrivateRoute({children}) {
    const {user} = useAuth();
    return user ? children : <Navigate to="/signin" replace />;
}

export default function App() {
    return(
        <div>
            <Routes>
                <Route path="/signin" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/" element={<PrivateRoute> <Home /> </PrivateRoute>} />
                <Route path="/profile/:username" element={<PrivateRoute> <Profile /> </PrivateRoute>} />
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </div>
    );
}
