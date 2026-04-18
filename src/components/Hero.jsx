import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero">
      <div className="overlay" />

      <motion.div
        className="hero-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* NAME */}
        <h1 className="gradient-text">I'm Sanvik Laad.</h1>

        {/* ROLE */}
        <h2 className="subtitle">
          SDE 2 @ Amadeus Labs | Backend Engineer
        </h2>

        {/* VALUE */}
        <p className="tagline">
          Building high-scale distributed systems using Java, Kafka &
          microservices — optimized for performance & reliability.
        </p>

        {/* METRICS */}
        <div className="metrics">
          <p>✔ Built systems handling 1M+ requests/day</p>
          <p>✔ Reduced API latency by 40%</p>
          <p>✔ Designed Kafka-based event-driven architecture</p>
        </div>

        {/* TECH STACK */}
        <div className="tech-stack">
          Java • Spring Boot • Kafka • MySQL • AWS • React
        </div>

        {/* SOCIAL */}
        <div className="socials">
          <a href="https://github.com/yourusername" target="_blank">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/yourprofile" target="_blank">
            <FaLinkedin />
          </a>
          <a href="#">
            <FaTwitter />
          </a>
        </div>

        {/* CTA */}
        <p className="cta">Open to backend & system design roles</p>

        {/* BUTTONS */}
        <div className="hero-buttons">
          <a href="/resume.pdf" download>
            <button className="btn primary">Resume ⬇</button>
          </a>
          <button className="btn secondary">Contact</button>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;