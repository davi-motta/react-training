import classNames from 'classnames'
import { useState } from 'react'

type TaskType = {
  id: number
  title: string
  done: boolean
}

// Mocked data.
const TASKS: TaskType[] = [
  { id: 1, title: 'Learn React', done: false },
  { id: 2, title: 'Build a Todo App', done: true },
  { id: 3, title: 'Buy a unicorn', done: false },
]

const TaskManager = () => {
  const [tasks, setTasks] = useState(TASKS)

  const handleDeleteTaskClick = (deletedTask: TaskType) => {
    return () => {
      if(confirm(`Are you sure you want to delete the task ${deletedTask.title}?`)) {
        // const updateTasks = tasks.filter((task => task !== deletedTask))
        // setTasks(updateTasks)

        setTasks((prevTasks => prevTasks.filter( task => task !== deletedTask)))
      }
    }
  }

  const pendingTasks = tasks.filter(task => !task.done)
  // const completedTasks = tasks.filter(task => task.done)

  return (
    <>
      <section className="todoapp">
        <header className="header">
          <h1>todos</h1>
          <input
            className="new-todo"
            placeholder="What needs to be done?"
            autoFocus
          />
        </header>

        <section className="main">
          <input id="toggle-all" className="toggle-all" type="checkbox" />
          <label htmlFor="toggle-all">Mark all as complete</label>
          <ul className="todo-list">
            {tasks.map(task => (
              <li className={classNames({ completed: task.done })}>
                <div className="view">
                  <input
                    className="toggle"
                    type="checkbox"
                    checked={task.done}
                    onChange={() => {}}
                  />
                  <label>{task.title}</label>
                  <button
                    className="destroy"
                    onClick={handleDeleteTaskClick(task)}
                  ></button>
                </div>
                <input
                  className="edit"
                  value="Create a TodoMVC template"
                  onChange={() => {}}
                />
              </li>
            ))}
          </ul>
        </section>

        <footer className="footer">
          <span className="todo-count">
            <strong>{pendingTasks.length}</strong> item 
            {pendingTasks.length === 1 ? '' : 's'} left
          </span>
          <ul className="filters">
            <li>
              <a className="selected" href="#/">
                All
              </a>
            </li>
            <li>
              <a href="#/active">Active</a>
            </li>
            <li>
              <a href="#/completed">Completed</a>
            </li>
          </ul>
          <button className="clear-completed">Clear completed</button>
        </footer>
      </section>

      <footer className="info">
        <p>Double-click to edit a todo</p>
        <p>
          Template by <a href="http://sindresorhus.com">Sindre Sorhus</a>
        </p>
        <p>
          Created by <a href="http://todomvc.com">you</a>
        </p>
        <p>
          Part of <a href="http://todomvc.com">TodoMVC</a>
        </p>
      </footer>
    </>
  )
}

export default TaskManager
