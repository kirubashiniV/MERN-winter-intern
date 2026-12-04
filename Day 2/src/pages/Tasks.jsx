import { AlertCircle } from 'lucide-react'
import { useEffect, useState } from 'react'

const TASKS_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=10'

function Tasks() {
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isCurrent = true

    async function loadTasks() {
      try {
        const response = await fetch(TASKS_URL)
        if (!response.ok) {
          throw new Error(`The task request failed (HTTP ${response.status}).`)
        }

        const taskData = await response.json()
        if (isCurrent) {
          setTasks(taskData)
        }
      } catch (requestError) {
        if (isCurrent) {
          setError(requestError.message || 'Unable to load tasks. Please try again.')
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false)
        }
      }
    }

    loadTasks()

    return () => {
      isCurrent = false
    }
  }, [])

  return (
    <section className="tasks-page">
      <h1>Tasks</h1>
      <p className="page-subtitle">Your first 10 tasks.</p>

      <div className="table-card">
        <div className="table-heading">
          <h2>Task list</h2>
          {!isLoading && !error && <span>{tasks.length} tasks</span>}
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col" className="id-column">ID</th>
                <th scope="col">TASK TITLE</th>
                <th scope="col" className="status-column">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && (
                <tr>
                  <td colSpan="3">
                    <div className="table-message"><span className="loading-spinner" /> Loading tasks…</div>
                  </td>
                </tr>
              )}
              {!isLoading && error && (
                <tr>
                  <td colSpan="3">
                    <div className="table-message error-message">
                      <AlertCircle size={19} />
                      <span>{error}</span>
                    </div>
                  </td>
                </tr>
              )}
              {!isLoading && !error && tasks.length === 0 && (
                <tr>
                  <td colSpan="3"><div className="table-message">No tasks found.</div></td>
                </tr>
              )}
              {!isLoading && !error && tasks.slice(0, 10).map((task) => (
                <tr key={task.id}>
                  <td className="task-id">#{String(task.id).padStart(3, '0')}</td>
                  <td className="task-title">{task.title}</td>
                  <td>
                    <span className={`status-badge ${task.completed ? 'completed' : 'pending'}`}>
                      <span className="status-dot" />
                      {task.completed ? 'Completed' : 'Pending'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <span>{isLoading || error ? '' : `Showing ${tasks.length} tasks`}</span>
        </div>
      </div>
    </section>
  )
}

export default Tasks
