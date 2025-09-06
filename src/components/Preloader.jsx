import { useEffect, useState } from "react";

const Preloader = () => {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFade(true), 1500); // 1.5s
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 bg-black text-white flex items-center justify-center z-[9998] transition-opacity duration-700 ${
        fade ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <h1 className="text-3xl font-bold tracking-widest text-indigo-500 animate-pulse">
        Loading...
      </h1>
    </div>
  );
};

export default Preloader;
