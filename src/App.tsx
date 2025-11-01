import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutPreview from "./components/AboutPreview";
import GalleryPreview from "./components/GalleryPreview";
import VideosPreview from "./components/VideosPreview";
import Footer from "./components/Footer";
import Gallery from "./components/gallery"; // ✅ full gallery page
import Video from "./components/video"; // ✅ full video page
import Event from "./components/event regestration";
import Food from "./components/foodregestration";
import Fo from "./components/food";
import Ev from "./components/event";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow">
          <Routes>
            {/* ✅ Home Page */}
            <Route
              path="/"
              element={
                <>
                  <HeroSection />
                  <AboutPreview />
                  <GalleryPreview />
                  <VideosPreview />
                </>
              }
            />

            {/* ✅ Full Gallery Page */}
            <Route path="/gallery" element={<Gallery />} />

            {/* ✅ Full Video Page */}
            <Route path="/videos" element={<Video />} />
            <Route path="/food" element={<Food />} />
            <Route path="/event" element={<Event />} />
            <Route path="/ev" element={<Ev />} />
             <Route path="/fo" element={<Fo />} />


          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
