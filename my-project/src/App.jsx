import './App.css'
import DrivesSection from './components/DrivesSection'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import InsightsSection from './components/InsightsSection'
import Navbar from './components/Navbar'
import StatsSection from './components/StatsSection'
import StudentsSection from './components/StudentsSection'
import TasksSection from './components/TasksSection'
import {
  placementStats,
  recruitmentStages,
  topCandidates,
  upcomingTasks,
} from './data/placementData'

function App() {
  return (
    <main className="placement-portal">
      <Navbar />
      <HeroSection />
      <StatsSection placementStats={placementStats} />

      <section className="content-grid">
        <DrivesSection recruitmentStages={recruitmentStages} />
        <TasksSection upcomingTasks={upcomingTasks} />
        <StudentsSection topCandidates={topCandidates} />
        <InsightsSection />
      </section>

      <Footer />
    </main>
  )
}

export default App
