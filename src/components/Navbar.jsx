
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, plan, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [searchText, setSearchText] = useState("");

    // Scroll to a homepage section
    const handleSectionClick = (sectionId) => {
        if (location.pathname === "/") {
            document.getElementById(sectionId)?.scrollIntoView({
                behavior: "smooth"
            });
        } else {
            navigate("/");

            setTimeout(() => {
                document.getElementById(sectionId)?.scrollIntoView({
                    behavior: "smooth"
                });
            }, 300);
        }
    };

    // Search homepage sections
    const handleSearch = (e) => {
        e.preventDefault();

        const query = searchText.trim().toLowerCase();

        if (!query) {
            return;
        }

        const sections = [
            { name: "home", id: null },
            { name: "about", id: "about" },
            { name: "about me", id: "about" },
            { name: "projects", id: "projects" },
            { name: "work", id: "projects" },
            { name: "gallery", id: "gallery" },
            { name: "articles", id: "articles" },
            { name: "tutorials", id: "tutorials" },
            { name: "newsletter", id: "newsletter" },
            { name: "contact", id: "contact" }
        ];

        const result = sections.find(
            (section) =>
                section.name.includes(query) ||
                query.includes(section.name)
        );

        if (result) {
            if (result.id === null) {
                navigate("/");
            } else {
                handleSectionClick(result.id);
            }
        } else {
            alert(
                "No matching section found. Try About, Projects, Gallery or Contact."
            );
        }
    };

    // Logout user
    const handleLogout = async () => {
        try {
            await logout();
            navigate("/");
        } catch (error) {
            console.error("Logout error:", error);
            alert("Unable to logout. Please try again.");
        }
    };

    return (
        <>
            {/* LEFT SIDEBAR */}
            <aside className="sidebar">

                {/* Sidebar Branding */}
                <div className="sidebar-logo">
                    <h2>DEV@Deakin</h2>
                    <p>Siya ✨</p>
                    <span>My Portfolio</span>
                </div>

                {/* Sidebar Links */}
                <nav className="sidebar-links">

                    <Link to="/">Home</Link>

                    <a
                        href="#about"
                        onClick={(e) => {
                            e.preventDefault();
                            handleSectionClick("about");
                        }}
                    >
                        About Me
                    </a>

                    <a
                        href="#projects"
                        onClick={(e) => {
                            e.preventDefault();
                            handleSectionClick("projects");
                        }}
                    >
                        Projects
                    </a>

                    <a
                        href="#gallery"
                        onClick={(e) => {
                            e.preventDefault();
                            handleSectionClick("gallery");
                        }}
                    >
                        Gallery
                    </a>

                    <a
                        href="#articles"
                        onClick={(e) => {
                            e.preventDefault();
                            handleSectionClick("articles");
                        }}
                    >
                        Articles
                    </a>

                    <a
                        href="#tutorials"
                        onClick={(e) => {
                            e.preventDefault();
                            handleSectionClick("tutorials");
                        }}
                    >
                        Tutorials
                    </a>

                    <a
                        href="#newsletter"
                        onClick={(e) => {
                            e.preventDefault();
                            handleSectionClick("newsletter");
                        }}
                    >
                        Newsletter
                    </a>

                    <a
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault();
                            handleSectionClick("contact");
                        }}
                    >
                        Contact
                    </a>

                </nav>
            </aside>

            {/* TOP NAVIGATION */}
            <header className="top-navbar">

                {/* SEARCH BAR */}
                <form
                    className="navbar-search"
                    onSubmit={handleSearch}
                >
                    <input
                        type="text"
                        placeholder="Search sections..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />

                    <button type="submit">
                        Search
                    </button>
                </form>

                {/* NAVIGATION LINKS */}
                <nav className="navbar-right">

                    <Link to="/">Home</Link>

                    <Link to="/post">Post</Link>

                    <Link to="/pricing">Pricing</Link>

                    {user ? (
                        <>
                            <span className="navbar-user">
                                {user.email} ({plan})
                            </span>

                            <button onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link
                            to="/login"
                            className="navbar-login"
                        >
                            Login
                        </Link>
                    )}

                </nav>
            </header>
        </>
    );
}

export default Navbar;
