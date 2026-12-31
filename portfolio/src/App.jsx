import { Navbar } from "./Components/Navbar";
import { Hero } from "./Components/Hero";
import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import { AboutMe } from "./Components/AboutMe";
import { FeaturedProjects, Projects } from "./Components/Projects";
import { ContactMe } from "./Components/ContactMe";
import { Footer } from "./Components/Footer";

const titles = {
  "/keithfykai": "Keith Lim | Engineer in Singapore",
  "/keithfykai/projects": "Projects | Keith Lim",
};

// Sets each page's title, and starts a newly opened page at the top (back and forward keep their place).
function PageChange() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    document.title = titles[pathname.replace(/\/$/, "")] ?? "Page not found | Keith Lim";
    if (navigationType !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, navigationType]);

  return null;
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col text-foreground">
        <PageChange />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/keithfykai/" element={
              <>
                <Hero />
                <FeaturedProjects />
                <AboutMe />
                <ContactMe />
              </>
              } />
            <Route path="/keithfykai/projects" element={<Projects />} />
            <Route path="*" element={<div className="text-center py-20 text-lg font-semibold">404 Not Found</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
