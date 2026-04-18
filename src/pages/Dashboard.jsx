import { useEffect, useState } from "react"
import axios from "axios"

export default function Dashboard() {

  const [repos, setRepos] = useState([])

  useEffect(() => {
    axios.get("https://api.github.com/users/Sanviklaad/repos")
      .then(res => setRepos(res.data))
  }, [])

  return (
    <div className="min-h-screen">

      <div className="max-w-5xl mx-auto px-6 pt-32">

        <h1 className="text-2xl font-semibold">GitHub Activity</h1>

        <div className="mt-6 space-y-2 text-gray-400 text-sm">
          {repos.slice(0, 5).map(repo => (
            <p key={repo.id}>{repo.name}</p>
          ))}
        </div>

      </div>
    </div>
  )
}