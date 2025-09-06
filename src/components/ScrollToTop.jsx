import { useEffect, useState } from "react";
import { ArrowUp, Menu, Github } from "lucide-react";


const ScrollToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return show ? (
    <button
      onClick={scrollUp}
      className="fixed bottom-6 right-6 z-[999] bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-full shadow-lg transition-all"
    >
      <ArrowUp size={20} />
    </button>
  ) : null;
};

export default ScrollToTop;
