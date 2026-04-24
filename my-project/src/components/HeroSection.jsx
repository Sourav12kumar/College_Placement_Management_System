function HeroSection() {
  return (
    <section className="hero-section" id="overview">
      <div className="hero-copy">
        <p className="eyebrow">Career Readiness Dashboard</p>
        <h1>College Placement Management System</h1>
        <p className="hero-text">
          Track student readiness, company pipelines, interview schedules, and offer outcomes
          from one central dashboard built for placement officers and training coordinators.
        </p>

        <div className="hero-actions">
          <a href="#drives" className="primary-button">Create New Drive</a>
          <a href="#insights" className="secondary-button">Export Placement Report</a>
        </div>

        <div className="hero-tags">
          <span>Live Drive Calendar</span>
          <span>Resume Screening</span>
          <span>Student Eligibility</span>
          <span>Offer Analytics</span>
        </div>
      </div>

      <aside className="hero-panel">
        <div className="panel-card spotlight-card">
          <div>
            <p className="card-label">Placement Rate</p>
            <strong>78%</strong>
          </div>
          <span className="trend positive">+8% from last year</span>
        </div>

        <div className="panel-grid">
          <div className="panel-card compact-card">
            <p className="card-label">Today&apos;s Interviews</p>
            <strong>14</strong>
            <span>Across 4 companies</span>
          </div>
          <div className="panel-card compact-card">
            <p className="card-label">Pending Verifications</p>
            <strong>53</strong>
            <span>Resume and documents</span>
          </div>
        </div>

        <div className="panel-card timeline-card">
          <p className="card-label">Drive Timeline</p>
          <ul>
            <li><span>09:00</span> IBM pre-placement talk</li>
            <li><span>11:30</span> Cognizant aptitude test</li>
            <li><span>14:00</span> Accenture HR interviews</li>
            <li><span>16:30</span> Offer approval review</li>
          </ul>
        </div>
      </aside>
    </section>
  )
}

export default HeroSection
