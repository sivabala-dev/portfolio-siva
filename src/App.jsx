import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ContactIcons from "./components/ContactIcons";

function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark 
      ? "bg-black text-white min-h-screen relative" 
      : "bg-white text-black min-h-screen relative"}>

      <Navbar />
      <ContactIcons />
      <ThemeToggle dark={dark} setDark={setDark} />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects"element={<Projects/>}/>
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </div>
  );
}

export default App;