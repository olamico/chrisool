import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Profile from "./Components/Profile";
import Services from "./Components/Services";
import ContactUs from "./Components/ContactUs";
import Footer from "./Components/Footer";
import ScrollToTop from "./Components/ScrollToTop"; // Recommended addition

const App = () => {
  return (
    <Router>
      <div className="bg-[#020617] min-h-screen">
        {/* ScrollToTop ensures the page starts at the top on every route change */}
        <ScrollToTop />

        <Navbar />

        <main>
          <Routes>
            {/* The "Home" path shows your Profile (as you requested) and maybe Services */}
            <Route
              path="/"
              element={
                <>
                  <Profile />
                  <Services />
                </>
              }
            />

            {/* Individual Pages */}
            <Route path="/about" element={<Profile />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<ContactUs />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
