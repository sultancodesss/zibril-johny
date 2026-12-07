import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Music from "./pages/Music";
import Videos from "./pages/Videos";
// import Tours from "./pages/Tours";
import Gallery from "./pages/Gallery";
// import Store from "./pages/Store";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";

function App() {
  return (
    <Router>
      <CustomCursor />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/music" element={<Music />} />
          <Route path="/videos" element={<Videos />} />
          {/* <Route path="/tours" element={<Tours />} /> */}
          <Route path="/gallery" element={<Gallery />} />
          {/* <Route path="/store" element={<Store />} /> */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
