export default function ProjectCard({ title, desc, tech }) {
  return (
    <div style={{ background:"#111", padding:"20px", marginTop:"20px", borderRadius:"10px" }}>
      <h3>{title}</h3>
      <p>{desc}</p>
      <p style={{ color:"#6366f1" }}>{tech}</p>
    </div>
  )
}