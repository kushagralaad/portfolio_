import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts"

export default function LanguageChart({ repos }) {

  const map = {}
  repos.forEach(r => {
    if (!r.language) return
    map[r.language] = (map[r.language] || 0) + 1
  })

  const data = Object.keys(map).map(k => ({
    name: k,
    value: map[k]
  }))

  return (
    <BarChart width={500} height={300} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="value" />
    </BarChart>
  )
}