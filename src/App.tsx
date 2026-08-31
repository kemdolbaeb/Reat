import { useMemo, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

type Task = {
  id: number
  title: string
  done: boolean
}

let nextId = 3

function App() {
  const [count, setCount] = useState(0)
  const [draft, setDraft] = useState('')
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Scaffold the Reat app', done: true },
    { id: 2, title: 'Wire up the dev environment', done: false },
  ])

  const remaining = useMemo(
    () => tasks.filter((task) => !task.done).length,
    [tasks],
  )

  function addTask() {
    const title = draft.trim()
    if (!title) return
    setTasks((prev) => [...prev, { id: nextId++, title, done: false }])
    setDraft('')
  }

  function toggleTask(id: number) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    )
  }

  function removeTask(id: number) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  return (
    <main className="app">
      <header className="hero">
        <div className="logos">
          <img src={viteLogo} className="logo" alt="Vite logo" />
          <img src={reactLogo} className="logo react" alt="React logo" />
        </div>
        <h1>Reat</h1>
        <p className="tagline">
          A React + TypeScript + Vite starter, running in a Cloud Agent
          environment.
        </p>
      </header>

      <section className="card">
        <h2>Counter</h2>
        <p>Interactive state, updated on click.</p>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((value) => value + 1)}
        >
          count is {count}
        </button>
      </section>

      <section className="card">
        <h2>Tasks</h2>
        <p>{remaining} remaining</p>
        <div className="task-input">
          <input
            aria-label="New task"
            placeholder="Add a task…"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') addTask()
            }}
          />
          <button type="button" onClick={addTask}>
            Add
          </button>
        </div>
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={task.done ? 'done' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />
                <span>{task.title}</span>
              </label>
              <button
                type="button"
                className="remove"
                aria-label={`Remove ${task.title}`}
                onClick={() => removeTask(task.id)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      </section>

      <footer className="footer">
        Edit <code>src/App.tsx</code> and save to test HMR.
      </footer>
    </main>
  )
}

export default App
