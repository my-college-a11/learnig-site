import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import LearningEnvironment from "./components/LearningEnvironment";
import PopularClasses from "./components/PopularClasses";
import MeetHeroes from "./components/MeetHeroes";
import Career from "./components/Career";
import BlogsSection from "./components/blogs";
import Footer from "./components/Footer";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

const Home = () => (
  <>
    <HeroSection />
    <LearningEnvironment />
    <PopularClasses />
    <MeetHeroes />
    <Career />
    <BlogsSection />
    <Footer />
  </>
);

const App = () => {
  return (
    <Router>
      <Navbar /> {/* Navbar visible on every page*/}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
};

export default App;
