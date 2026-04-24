function DrivesSection({ recruitmentStages }) {
  return (
    <article className="content-card wide-card" id="drives">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Recruitment Pipeline</p>
          <h3>Active company drives</h3>
        </div>
        <a href="#students" className="text-button">Go to students</a>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>Batch</th>
              <th>Date</th>
              <th>Status</th>
              <th>Seats</th>
            </tr>
          </thead>
          <tbody>
            {recruitmentStages.map((item) => (
              <tr key={`${item.company}-${item.role}`}>
                <td>{item.company}</td>
                <td>{item.role}</td>
                <td>{item.batch}</td>
                <td>{item.date}</td>
                <td>
                  <span className="status-pill">{item.status}</span>
                </td>
                <td>{item.seats}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  )
}

export default DrivesSection
