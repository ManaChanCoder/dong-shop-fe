import "./App.css";
import { useEffect, useState } from "react";

// components
import Header from "./components/Header";
import Section from "./components/Section";
import Project from "./components/Project";
import Catalog from "./components/Catalog";
import Footer from "./components/shared/Footer";

// icons
import { IoArrowUp } from "react-icons/io5";

const App = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  // Show button after scrolling down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 1000) {
        // threshold in px
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // smooth scroll
    });
  };

  return (
    <div className="overflow-hidden">
      <Header />
      <Section />
      <Project />
      <Catalog />
      <Footer />
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-8 p-3 bg-(--submit-btn) text-white rounded-full shadow-lg hover:scale-105 transition duration-300"
        >
          <IoArrowUp size={24} />
        </button>
      )}
    </div>
  );
};

export default App;
