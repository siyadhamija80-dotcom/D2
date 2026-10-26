
import Banner from "../components/Banner";
import About from "../components/About";
import Projects from "../components/Projects";
import Gallery from "../components/Gallery";
import Articles from "../components/Articles";
import Tutorials from "../components/Tutorials";
import Newsletter from "../components/Newsletter";
import Contact from "../components/Contact";

function Home() {
    return (
        <main>
            <Banner />

            <div id="about">
                <About />
            </div>

            <div id="projects">
                <Projects />
            </div>

            <div id="gallery">
                <Gallery />
            </div>

            <div id="articles">
                <Articles />
            </div>

            <div id="tutorials">
                <Tutorials />
            </div>

            <div id="newsletter">
                <Newsletter />
            </div>

            <div id="contact">
                <Contact />
            </div>
        </main>
    );
}

export default Home;
