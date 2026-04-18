import { useEffect,useState } from "react"
import axios from "axios"

export default function CountryApp(){
  const [data,setData]=useState([])

  useEffect(()=>{
    axios.get("https://restcountries.com/v3.1/all")
      .then(res=>setData(res.data.slice(0,30)))
  },[])

  return (
    <div style={{ padding:"40px" }}>
      <h1>Countries</h1>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",
        gap:"20px"
      }}>
        {data.map(c=>(
          <div className="card" key={c.cca3}>
            <img src={c.flags.png} width="100%" />
            <h3>{c.name.common}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}