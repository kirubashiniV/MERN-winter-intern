import { House, ListTodo } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className="workspace">
      <aside className="sidebar">
        <NavLink className="brand" to="/" end aria-label="Taskflow home">
          <ListTodo size={20} />
          <span>Task Manager</span>
        </NavLink>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <House size={18} />
            <span>Home</span>
          </NavLink>
          <NavLink
            to="/tasks"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <ListTodo size={18} />
            <span>Tasks</span>
          </NavLink>
        </nav>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <span>Task Management</span>
        </header>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default Layout
