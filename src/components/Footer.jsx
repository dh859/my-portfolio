import { FaInstagram, FaLinkedin, FaTwitter, FaGithub } from "react-icons/fa";

const Footer = () => (
  <footer className="w-full text-white text-center py-20 px-6 md:px-10">
    <div className="flex justify-center gap-6 mb-4 text-2xl text-white">
      <a
        href="https://instagram.com/dhruvrathore20"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-pink-500 transition"
      >
        <FaInstagram />
      </a>
      <a
        href="https://linkedin.com/in/dhruv-rathore-3188b7284"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-blue-500 transition"
      >
        <FaLinkedin />
      </a>
      <a
        href="https://twitter.com/@RathoreDhruv23"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-sky-400 transition"
      >
        <FaTwitter />
      </a>
      <a
        href="https://github.com/dh859"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-gray-400 transition"
      >
        <FaGithub />
      </a>
    </div>

    <p className="text-sm">
      © {new Date().getFullYear()} <span className="font-semibold text-white">Dhruv Rathore</span>. All rights reserved.
    </p>
  </footer>
);

export default Footer;
