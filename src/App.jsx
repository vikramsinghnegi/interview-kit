// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import KitsSection from "./components/KitsSection";
// import PricingSection from "./components/PricingSection";
// import Topics from "./components/Topics";
// import WhyUs from "./components/WhyUs";
// import Reviews from "./components/Reviews";
// import FAQ from "./components/FAQ";
// import Footer from "./components/Footer";

// // Import new pages
// import PrivacyPolicy from "./components/Pages/PrivacyPolicy";
// import RefundPolicy from "./components/Pages/RefundPolicy";
// import TermsAndConditions from "./components/Pages/TermsAndConditions";

// function HomePage() {
//   return (
//     <>
//       <Navbar />
//       <Hero />
//       <KitsSection />
//       <PricingSection />
//       <Topics />
//       <WhyUs />
//       <Reviews />
//       <FAQ />
//       <Footer />
//     </>
//   );
// }

// function App() {
  


//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/privacy-policy" element={<PrivacyPolicy />} />
//         <Route path="/refund-policy" element={<RefundPolicy />} />
//         <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import KitsSection from "./components/KitsSection";
import PricingSection from "./components/PricingSection";
import Topics from "./components/Topics";
import WhyUs from "./components/WhyUs";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

// new pages
import PrivacyPolicy from "./components/Pages/PrivacyPolicy";
import RefundPolicy from "./components/Pages/RefundPolicy";
import TermsAndConditions from "./components/Pages/TermsAndConditions";

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <KitsSection />
      <PricingSection />
      <Topics />
      <WhyUs />
      <Reviews />
      <FAQ />
      <Footer />
    </>
  );
}

function App() {

  // ✅ Backend connection test
  useEffect(() => {
    fetch("http://localhost:5000/")
      .then(res => res.text())
      .then(data => console.log("Backend Response:", data))
      .catch(err => console.log("Error:", err));
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
      </Routes>
    </Router>
  );
}

export default App;
