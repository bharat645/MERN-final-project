import "./App.css";

import AnnouncementBar from "./Components/AnnouncementBar/AnnouncementBar";
import Footer from "./Components/Footer/Footer";
import Navbar from "./Components/Navbar/Navbar";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/home";
import About from "./Pages/About";
import Contact from "./Pages/ContactAs";

function App() {
  return (
    <BrowserRouter>

      <AnnouncementBar />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;