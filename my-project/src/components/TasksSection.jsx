function TasksSection({ upcomingTasks }) {
  return (
    <article className="content-card side-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Coordinator Desk</p>
          <h3>Today&apos;s priority tasks</h3>
        </div>
      </div>

      <div className="task-list">
        {upcomingTasks.map((task) => (
          <div key={task} className="task-item">
            <span className="task-dot" />
            <p>{task}</p>
          </div>
        ))}
      </div>
    </article>
  )
}

export default TasksSection
