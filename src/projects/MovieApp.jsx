import { useState } from "react"
import axios from "axios"

export default function MovieApp() {
  const [q,setQ]=useState("")
  const [data,setData]=useState([])

  const search = async () => {
    const res = await axios.get(`https://api.tvmaze.com/search/shows?q=${q}`)
    setData(res.data)
  }

  return (
    <div style={{ padding:"40px" }}>
      <h1>Movie Explorer</h1>

      <input onChange={e=>setQ(e.target.value)} />
      <button onClick={search}>Search</button>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",
        gap:"20px"
      }}>
        {data.map(m=>(
          <div className="card" key={m.show.id}>
            <img src={m.show.image?.medium} width="100%" />
            <h3>{m.show.name}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}