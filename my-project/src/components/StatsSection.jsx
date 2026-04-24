function StatsSection({ placementStats }) {
  return (
    <section className="stats-section">
      {placementStats.map((stat) => (
        <article key={stat.label} className="stat-card">
          <p>{stat.label}</p>
          <h2>{stat.value}</h2>
          <span>{stat.change}</span>
        </article>
      ))}
    </section>
  )
}

export default StatsSection
