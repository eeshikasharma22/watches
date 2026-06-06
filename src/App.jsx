import FeaturedWatches from "./components/FeaturedWatches";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import LuxuryBanner from "./components/LuxuryBanner";
import Navbar from "./components/Navbar";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedWatches />
      <LuxuryBanner />
      <Footer />
    </>
  );
}

export default App;