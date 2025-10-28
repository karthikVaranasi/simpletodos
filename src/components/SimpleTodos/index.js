import {Component} from 'react'
import './index.css'

class SimpleTodos extends Component {
  state = {todosList: this.props.initialTodosList}

  onDeleteTodo = id => {
    const {todosList} = this.state
    const updatedTodos = todosList.filter(eachTodo => eachTodo.id !== id)
    this.setState({todosList: updatedTodos})
  }

  render() {
    const {todosList} = this.state
    return (
      <div className="app-container">
        <div className="todos-container">
          <h1 className="heading">Simple Todos</h1>
          <ul className="todos-list">
            {todosList.map(eachTodo => (
              <li key={eachTodo.id} className="todo-item">
                <p className="todo-title">{eachTodo.title}</p>
                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => this.onDeleteTodo(eachTodo.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
