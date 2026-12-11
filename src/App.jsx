import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Banner from "./components/Banner";
import Pricing from "./components/Pricing";
import Discount from "./components/Discount";
import Footer from "./components/Footer";
import { bannerOne, bannerTwo } from "./data/banners";

const App = () => (
  <div className="overflow-hidden">
    <div className="relative min-h-screen">
      <div className="absolute inset-0 flex z-0">
        <div className="w-1/2 bg-gradient-to-b from-[#fff7f1] to-transparent" />
        <div className="w-1/2 bg-white" />
      </div>
      <div className="relative z-10">
        <Navbar />
        <Hero />
      </div>
    </div>
    <About />
    <Services />
    <Banner bannerInfo={bannerOne} />
    <Pricing />
    <Banner bannerInfo={bannerTwo} />
    <Discount />
    <Footer />
  </div>
);

export default App;
