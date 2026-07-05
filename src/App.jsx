import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import "./index.css";

import IntroVideo from "./components/IntroVideo/IntroVideo";
import Navbar from "./components/Navbar/Navbar";

import Home from "./pages/Home";
import Story from "./pages/Story";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Ghostwriting from "./pages/Ghostwriting";
import Stories from "./pages/Stories";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";

function App() {

  const [showWebsite, setShowWebsite] = useState(false);

  return (
    <div className="app">

      {!showWebsite && (
        <IntroVideo
          onFinish={() => setShowWebsite(true)}
        />
      )}

      <div
        className={`website ${
          showWebsite ? "website-visible" : ""
        }`}
      >

        <Navbar />
        <ScrollToTop />

        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/stories"element={<Stories />} />
          <Route path="/stories/:slug" element={<Story />} />
          <Route path="/about" element={<About />} />
          <Route path="/ghostwriting" element={<Ghostwriting />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*"element={<NotFound />} />

        </Routes>

      </div>

    </div>
  );
}

export default App;