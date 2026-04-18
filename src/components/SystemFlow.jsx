export default function SystemFlow() {
  const items = ["Client", "API", "Kafka", "Microservices", "DB"]

  return (
    <div style={{ display:"flex", gap:"20px", marginTop:"20px" }}>
      {items.map(i=>(
        <div className="card">{i}</div>
      ))}
    </div>
  )
}