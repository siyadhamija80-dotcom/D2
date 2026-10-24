import { useState } from "react";

// Import Firebase functions for email/password and Google login
import {
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup
} from "firebase/auth";

import { Link, useNavigate } from "react-router-dom";

// Import the Firebase Authentication instance
import { auth } from "../firebase";

function Login() {
   
    const [email, setEmail] = useState("");

    // Store the password entered by the user
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    // Handle login using email and password
    const handleLogin = async (e) => {
        // Prevent the form from refreshing the page
        e.preventDefault();

        // Clear any previous error message
        setMessage("");

        try {
            // Check the user's email and password with Firebase
            await signInWithEmailAndPassword(auth, email, password);

            navigate("/");
        } catch (error) {
         
            setMessage(
                "Login failed. Please check your email and password or sign up."
            );
        }
    };

    const handleGoogleLogin = async () => {
        // Clear any previous error message
        setMessage("");

        try {
            
            const googleProvider = new GoogleAuthProvider();

            await signInWithPopup(auth, googleProvider);

            // Navigate to the home page after successful Google login
            navigate("/");
        } catch (error) {
            // Display a message if Google login fails
            setMessage("Google login failed. Please try again.");

            // Log the error to the browser console for debugging
            console.error("Google login error:", error);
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

                    {/* Email input field */}
                    <div className="login-field">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            // Update the email state when the user types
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

                    <button type="submit" className="login-button">
                        Login
                    </button>
                </form>

                <div className="login-divider">
                    <span>OR</span>
                </div>

                {/* Sign in using a Google account */}
                <button
                    type="button"
                    className="google-login-button"
                    onClick={handleGoogleLogin}
                >
                    <span className="google-logo">G</span>
                    Continue with Google
                </button>

                {/* Display an error message when login fails */}
                {message && (
                    <p className="login-message">
                        {message}
                    </p>
                )}

                {/* Link to the registration page for new users */}
                <p className="signup-link">
                    Don't have an account?{" "}
                    <Link to="/signup">Sign Up</Link>
                </p>

            </div>
        </section>
    );
}
export default Login;