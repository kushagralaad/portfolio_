import { useState } from "react"

const data = {
  Kafka: "Handles async event streaming",
  API: "Gateway routing requests",
  DB: "Stores persistent data"
}

export default function InteractiveSystem() {

  const [selected, setSelected] = useState("Kafka")

  return (
    <div>

      <div style={{ display: "flex", gap: "10px" }}>
        {Object.keys(data).map((key) => (
          <button onClick={() => setSelected(key)}>
            {key}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginTop: "20px" }}>
        {data[selected]}
      </div>

    </div>
  )
}