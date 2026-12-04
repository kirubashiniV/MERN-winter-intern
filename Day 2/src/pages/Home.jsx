import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="home-page">
      <h1>Welcome</h1>
      <p className="page-subtitle">Use your task list to keep track of what needs to get done.</p>

      <div className="welcome-card">
        <h2>Stay on top of your tasks</h2>
        <p>View the task list and see which items are complete or still pending.</p>
        <Link className="primary-button" to="/tasks">
          View tasks <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}

export default Home
