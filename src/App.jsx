import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"
import Home from "./Pages/Home";
import Platform from "./Pages/Platform";
import Services from "./Pages/Services";
import About from "./Pages/About";
import CaseStudies from "./Pages/Case-studies"
import Pricing from "./Pages/Pricing";
import Contact from "./Pages/Contact";
// import Navbar from "./components/Navebar";
import Footer from  "./components/Footer"

export default function App() {
  return (
   <div className="container-fluid ">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/platform" element={<Platform />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} /> */}
        </Routes>
        {/* <Footer/> */}
      </div>
    
  );
}
