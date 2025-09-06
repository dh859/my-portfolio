import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cursor from "./components/Cursor";
import Preloader from "./components/Preloader";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <div className="min-h-screen w-full bg-black text-white">
      <Router>
        <Preloader />
        <Cursor />
        <ScrollToTop />

        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
