import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import MovieApp from "./pages/MovieApp";
import RateLimiter from "./pages/RateLimiter";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/movie-app" element={<MovieApp />} />
        <Route path="/rate-limiter" element={<RateLimiter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;