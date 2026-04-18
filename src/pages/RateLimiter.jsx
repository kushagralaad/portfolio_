import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const MAX_TOKENS = 5;
const REFILL_TIME = 2000;

const RateLimiter = () => {
  const [tokens, setTokens] = useState(MAX_TOKENS);
  const [allowed, setAllowed] = useState(0);
  const [blocked, setBlocked] = useState(0);
  const [logs, setLogs] = useState([]);
  const [flow, setFlow] = useState(false);

  // 🔁 Auto refill
  useEffect(() => {
    const interval = setInterval(() => {
      setTokens((prev) => (prev < MAX_TOKENS ? prev + 1 : prev));
    }, REFILL_TIME);

    return () => clearInterval(interval);
  }, []);

  const handleRequest = () => {
    setFlow(true);

    setTimeout(() => {
      if (tokens > 0) {
        setTokens((prev) => prev - 1);
        setAllowed((p) => p + 1);

        setLogs((prev) => [
          { type: "allowed", time: new Date().toLocaleTimeString() },
          ...prev.slice(0, 5),
        ]);
      } else {
        setBlocked((p) => p + 1);

        setLogs((prev) => [
          { type: "blocked", time: new Date().toLocaleTimeString() },
          ...prev.slice(0, 5),
        ]);
      }

      setFlow(false);
    }, 300);
  };

  return (
    <div className="rate-page">
      <Navbar />

      <div className="rate-container">
        {/* HEADER */}
        <h1>⚡ Distributed Rate Limiter</h1>
        <p className="tagline">
          Token Bucket Algorithm Simulation
        </p>

        {/* PIPELINE */}
        <div className="pipeline">
          <div className="node">Client</div>
          <div className="arrow">→</div>
          <div className="node active">Rate Limiter</div>
          <div className="arrow">→</div>
          <div className="node">Service</div>

          {flow && (
            <motion.div
              className="packet"
              initial={{ x: -120 }}
              animate={{ x: 220 }}
              transition={{ duration: 0.5 }}
            />
          )}
        </div>

        {/* TOKENS */}
        <div className="bucket">
          {[...Array(tokens)].map((_, i) => (
            <motion.div
              key={i}
              className="token"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            />
          ))}
        </div>

        {/* BUTTON */}
        <motion.button
          className="btn"
          whileTap={{ scale: 0.9 }}
          onClick={handleRequest}
        >
          Send Request
        </motion.button>

        {/* METRICS */}
        <div className="metrics">
          <div className="metric">✅ Allowed: {allowed}</div>
          <div className="metric">❌ Blocked: {blocked}</div>
          <div className="metric">🪙 Tokens: {tokens}</div>
        </div>

        {/* LOGS */}
        <div className="logs">
          {logs.map((l, i) => (
            <div key={i} className={l.type}>
              {l.type.toUpperCase()} @ {l.time}
            </div>
          ))}
        </div>

        {/* ========================= */}
        {/* 🔥 PREMIUM EXPLANATION UI */}
        {/* ========================= */}

        <div className="explanation">
          <h1 className="section-title">
            🧠 Rate Limiter System Design
          </h1>

          {/* DIAGRAM */}
          <div className="diagram">
            <div className="box">Client</div>
            <div className="arrow">→</div>
            <div className="box highlight">API Gateway</div>
            <div className="arrow">→</div>
            <div className="box">Service</div>

            <div className="redis">Redis (Token Store)</div>
          </div>

          {/* GRID */}
          <div className="explain-grid">
            <div className="card">
              <h3>🧠 What is a Rate Limiter?</h3>
              <p>
                Controls how many requests a client can send in a time window to prevent abuse and ensure system stability.
              </p>
            </div>

            <div className="card">
              <h3>⚡ Why This Implementation Matters</h3>
              <ul>
                <li>Real-time throttling simulation</li>
                <li>Handles burst vs steady traffic</li>
                <li>Shows rejection when capacity ends</li>
              </ul>
            </div>

            <div className="card">
              <h3>⚙️ Token Bucket</h3>
              <ul>
                <li>Fixed capacity of tokens</li>
                <li>Each request consumes 1 token</li>
                <li>No tokens → block</li>
                <li>Auto refill over time</li>
              </ul>
            </div>

            <div className="card">
              <h3>📊 Tradeoffs</h3>
              <ul>
                <li>Better burst handling than Fixed Window</li>
                <li>Simpler than Sliding Window</li>
                <li>Balanced performance vs accuracy</li>
              </ul>
            </div>

            <div className="card">
              <h3>🏗️ Distributed Design</h3>
              <ul>
                <li>Enforced at API Gateway</li>
                <li>Redis for shared token storage</li>
                <li>Atomic operations for consistency</li>
              </ul>
            </div>

            <div className="card">
              <h3>🚀 Production Ready</h3>
              <ul>
                <li>Per-user rate limiting</li>
                <li>Retry-after headers</li>
                <li>Horizontal scaling support</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RateLimiter;