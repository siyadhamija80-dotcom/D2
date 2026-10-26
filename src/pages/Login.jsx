
import { useState } from "react";

import {
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup
} from "firebase/auth";

import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    // Email and password login
    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            await signInWithEmailAndPassword(
                auth,
                email.trim(),
                password
            );

            // Return to homepage after successful login
            navigate("/", { replace: true });

        } catch (error) {
            console.error("Login error:", error);

            setMessage(
                "Login failed. Please check your email and password or sign up."
            );
        } finally {
            setLoading(false);
        }
    };

    // Google login
    const handleGoogleLogin = async () => {
        setMessage("");
        setLoading(true);

        try {
            const googleProvider = new GoogleAuthProvider();

            await signInWithPopup(auth, googleProvider);

            // Return to homepage after successful Google login
            navigate("/", { replace: true });

        } catch (error) {
            console.error("Google login error:", error);

            setMessage("Google login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="login-section">
            <div className="login-card">

                <h2>Login</h2>

                <p className="login-subtitle">
                    Login to access DEV@Deakin
                </p>

                <form onSubmit={handleLogin}>

                    <div className="login-field">
                        <label>Email</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="login-field">
                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <div className="login-divider">
                    <span>OR</span>
                </div>

                <button
                    type="button"
                    className="google-login-button"
                    onClick={handleGoogleLogin}
                    disabled={loading}
                >
                    <span className="google-logo">G</span>
                    Continue with Google
                </button>

                {message && (
                    <p className="login-message">
                        {message}
                    </p>
                )}

                <p className="signup-link">
                    Don't have an account?{" "}
                    <Link to="/signup">Sign Up</Link>
                </p>

            </div>
        </section>
    );
}

export default Login;
