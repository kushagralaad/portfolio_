import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { useState } from "react";

const experienceData = [
  {
    company: "Amadeus Labs",
    role: "SDE 2",
    duration: "2023 - Present",
    highlight: "Designed Kafka-based event pipeline processing 500K+ events/min",
    details: {
      problem: "Real-time updates across distributed booking systems",
      solution: "Kafka-based event-driven architecture",
      impact: "Handled 1M+ requests/day with <200ms latency"
    },
    points: [
      "Built flight booking microservices handling 1M+ requests/day",
      "Reduced API latency by 40%",
      "Implemented high-availability distributed system",
      "Led backend development for booking validation workflows"
    ],
    tech: ["Java", "Spring Boot", "Kafka", "MySQL", "AWS"]
  },
  {
    company: "Previous Company",
    role: "Software Engineer",
    duration: "2022 - 2023",
    highlight: "Optimized backend services improving performance by 30%",
    details: {
      problem: "High latency APIs",
      solution: "Query optimization & caching",
      impact: "Reduced response time by 30%"
    },
    points: [
      "Developed REST APIs",
      "Optimized DB queries",
      "Worked on microservices"
    ],
    tech: ["Java", "Spring Boot", "MySQL"]
  },
  {
    company: "Internship",
    role: "Software Intern",
    duration: "2021 - 2022",
    highlight: "Improved frontend performance by 25%",
    details: {
      problem: "Slow UI rendering",
      solution: "Optimized React rendering",
      impact: "Improved performance by 25%"
    },
    points: [
      "Built frontend features",
      "Worked on backend APIs",
      "Improved UI performance"
    ],
    tech: ["React", "JavaScript", "Node.js"]
  }
];

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <>
      <Navbar />

      <div className="experience-page">
        <h1 className="exp-title">Experience</h1>

        <div className="timeline">
          {experienceData.map((exp, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                className="timeline-item"
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="timeline-dot"></div>

                <div
                  className={`timeline-content ${isOpen ? "active" : ""}`}
                  onClick={() =>
                    setActiveIndex(isOpen ? null : index)
                  }
                >
                  <h2>{exp.role} @ {exp.company}</h2>
                  <span className="duration">{exp.duration}</span>

                  <p className="highlight">⭐ {exp.highlight}</p>

                  <ul>
                    {exp.points.map((p, i) => (
                      <li key={i}>✔ {p}</li>
                    ))}
                  </ul>

                  {isOpen && (
                    <div className="deep-dive">
                      <p><strong>Problem:</strong> {exp.details.problem}</p>
                      <p><strong>Solution:</strong> {exp.details.solution}</p>
                      <p><strong>Impact:</strong> {exp.details.impact}</p>
                    </div>
                  )}

                  <div className="tech">
                    {exp.tech.join(" • ")}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Experience;