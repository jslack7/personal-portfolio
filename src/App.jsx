import { useEffect, useSyncExternalStore } from "react";
import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Resume from "./sections/Resume";
import Contact from "./sections/Contact";
import CaseStudy from "./sections/CaseStudy";
import Footer from "./components/Footer";

function subscribe(callback) {
    window.addEventListener("hashchange", callback);

    return () => {
        window.removeEventListener("hashchange", callback);
    };
}

function getHash() {
    return window.location.hash;
}

export default function App() {
    const hash = useSyncExternalStore(subscribe, getHash);

    const isCaseStudy = hash.startsWith("#case-study/");

    const projectId = isCaseStudy
        ? hash.slice("#case-study/".length)
        : null;

    useEffect(() => {
        if (isCaseStudy) {
            window.scrollTo(0, 0);

            document
                .getElementById("case-study-title")
                ?.focus({ preventScroll: true });

            return;
        }

        const target = document.getElementById(
            hash.slice(1)
        );

        if (target) {
            target.scrollIntoView();
        } else if (!hash) {
            window.scrollTo(0, 0);
        }
    }, [hash, isCaseStudy]);

    return (
        <>
            <Navbar />

            <main>
                {isCaseStudy ? (
                    <CaseStudy projectId={projectId} />
                ) : (
                    <>
                        <Home />
                        <About />
                        <Skills />
                        <Projects />
                        <Resume />
                        <Contact />
                    </>
                )}
            </main>

            <Footer />
        </>
    );
}
