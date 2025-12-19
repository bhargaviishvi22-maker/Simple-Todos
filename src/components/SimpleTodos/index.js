const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
  },
  {
    id: 6,
    title: 'Fix the production issue',
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
  },
]
import {useState} from 'react'
import TodoItem from '../TodoItem'
import './index.css'
const SimpleTodos = () => {
  const [todos, setTodos] = useState(initialTodosList)

  const deleteTodo = id => {
    const updatedList = todos.filter(each => each.id !== id)
    setTodos(updatedList)
  }

  return (
    <div className="app-bg">
      <div className="card">
        <h1 className="title">Simple Todos</h1>
        <ul className="todos-list">
          {todos.map(each => (
            <TodoItem key={each.id} todo={each} deleteTodo={deleteTodo} />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default SimpleTodos
