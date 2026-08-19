import { useState } from 'react'
import './App.css'

function App() {
  const [inputValue, setInputValue] = useState('')
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')

  // ── Add ────────────────────────────────────────────────
  function addTask() {
    const trimmed = inputValue.trim()
    if (!trimmed) return
    setTasks([...tasks, { id: Date.now(), title: trimmed, completed: false }])
    setInputValue('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') addTask()
  }

  // ── Toggle completion ──────────────────────────────────
  function toggleTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  // ── Derived values ─────────────────────────────────────
  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true // 'all'
  })

  const remainingCount = tasks.filter((t) => !t.completed).length

  // ── Render ─────────────────────────────────────────────
  return (
    <div className="container">
      <h1>Task Manager</h1>

      {/* Input row */}
      <div className="input-row">
        <input
          type="text"
          placeholder="Enter a task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* Filter buttons */}
      <div className="filters">
        {['all', 'active', 'completed'].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Task list */}
      <ul className="task-list">
        {filteredTasks.map((task) => (
          <li
            key={task.id}
            className={`task-item ${task.completed ? 'completed' : ''}`}
            onClick={() => toggleTask(task.id)}
          >
            {task.title}
          </li>
        ))}
      </ul>

      {/* Task counter */}
      <p className="task-count">{remainingCount} task{remainingCount !== 1 ? 's' : ''} remaining</p>
    </div>
  )
}

export default App
