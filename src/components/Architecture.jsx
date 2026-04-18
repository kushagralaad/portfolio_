export default function Architecture() {
  const flow = [
    "Client",
    "API Gateway",
    "Auth Service",
    "Kafka",
    "Payment Service",
    "Order Service",
    "MySQL"
  ]

  return (
    <div className="flex flex-wrap gap-3 mt-4">
      {flow.map((node) => (
        <div className="px-4 py-2 text-sm bg-indigo-500/10 border border-indigo-500/30 rounded-md">
          {node}
        </div>
      ))}
    </div>
  )
}