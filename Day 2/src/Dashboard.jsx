import Navbar from './Navbar'
import Sidebar from './Sidebar'
import Counter from '../Counter'
import './Dashboard.css'

function Dashboard() {
  return (
    <div className="dashboard">
      <Navbar />
      <div className="dashboard-body">
        <Sidebar />
        <main className="dashboard-content" id="overview">
          <h2>Overview</h2>
          <p>Welcome to your dashboard.</p>
          <section className="dashboard-card" id="tasks">
            <h3>Tasks</h3>
            <p>Your orders will appear here.</p>
          </section>
          <section className="dashboard-card" id="counter">
            <h3>Attendance counter</h3>
            <Counter />
          </section>
        </main>
      </div>
    </div>
  )
}

export default Dashboard
