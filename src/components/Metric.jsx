export default function Metric({ value, label }) {
  return (
    <div className="card">
      <h2>{value}</h2>
      <p>{label}</p>
    </div>
  )
}