import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Projects = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="projects-page">
        <h1 className="projects-title">Projects</h1>

        <p className="projects-subtitle">
          A mix of real-world applications and system design implementations
        </p>

        <div className="project-grid">

          {/* MOVIE APP */}
          <motion.div
            className="project-card"
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/movie-app")}
          >
            <div className="project-icon">🎬</div>
            <h2>Movie Info App</h2>
            <p>
              Search movies and explore detailed information including cast,
              ratings, and storyline using real-time API.
            </p>

            <div className="project-tech">
              React • API Integration • UI/UX
            </div>

            <span className="project-link">View Project →</span>
          </motion.div>

          {/* RATE LIMITER */}
          <motion.div
            className="project-card"
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate("/rate-limiter")}
          >
            <div className="project-icon">⚡</div>
            <h2>Distributed Rate Limiter</h2>
            <p>
              Simulates backend rate limiting using token bucket algorithm —
              demonstrates system design thinking.
            </p>

            <div className="project-tech">
              System Design • Backend Logic • Algorithms
            </div>

            <span className="project-link">View Project →</span>
          </motion.div>

        </div>
      </div>
    </>
  );
};

export default Projects;