function StudentsSection({ topCandidates }) {
  return (
    <article className="content-card wide-card" id="students">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Student Records</p>
          <h3>Placement readiness overview</h3>
        </div>
        <a href="#insights" className="text-button">View insights</a>
      </div>

      <div className="candidate-list">
        {topCandidates.map((student) => (
          <div key={student.name} className="candidate-card">
            <div>
              <h4>{student.name}</h4>
              <p>{student.dept} Department</p>
            </div>
            <div>
              <span className="info-label">CGPA</span>
              <strong>{student.cgpa}</strong>
            </div>
            <div>
              <span className="info-label">Skills</span>
              <p>{student.skills}</p>
            </div>
            <div>
              <span className="info-label">Status</span>
              <p>{student.status}</p>
            </div>
          </div>
        ))}
      </div>
    </article>
  )
}

export default StudentsSection
