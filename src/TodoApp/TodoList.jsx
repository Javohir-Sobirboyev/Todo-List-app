import { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash, faCircleCheck, faPenToSquare } from '@fortawesome/free-solid-svg-icons'

function TodoList() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos")
    return saved ? JSON.parse(saved) : []
  })

  const [text, setText] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentTodo, setCurrentTodo] = useState(null)

  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  function addTodo() {
    if (!text.trim()) return
    setTodos([...todos, { id: Date.now(), title: text, done: false }])
    setText("")
  }

  function delTodo(id) {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  function checkTodo(id) {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }

  function openEditModal(todo) {
    setCurrentTodo({ ...todo })
    setIsModalOpen(true)
  }

  function saveEdit() {
    setTodos(
      todos.map(todo =>
        todo.id === currentTodo.id ? currentTodo : todo
      )
    )
    setIsModalOpen(false)
  }

  function cencelEdit(){
    setIsModalOpen(false)
    setCurrentTodo(null)
  }

  let filtertodos = todos;

  if(filter === 'active'){
    filtertodos = todos.filter((todo) => !todo.done)
  }
  else if(filter === 'completed'){
    filtertodos = todos.filter((todo) => todo.done)
  }
  else{
    filtertodos = todos
  }
  return (
    <div className='ddv1'>
      <h1>Todos</h1>

      <div className='dv1'>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Todo yoz..."
          onKeyDown={(e)=>{
            if(e.key === 'Enter')(
              addTodo()
            )
          }}
        />
        <button className='btn2' onClick={addTodo}>Qo‘shish</button>
      </div>

      <div className="filters">
        <button className= {filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
        <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>Active</button>
        <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>Completed</button>
      </div>

      <ul>
        {filtertodos.map(todo => (
          <li key={todo.id}>
            <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
              {todo.title}
            </span>

            <div className='icondv'>
              <FontAwesomeIcon
                icon={faTrash}
                className='btn1'
                onClick={() => delTodo(todo.id)}
              />

              <FontAwesomeIcon
                icon={faCircleCheck}
                onClick={() => checkTodo(todo.id)}
              />

              <FontAwesomeIcon
                icon={faPenToSquare}
                className='editBtn'
                onClick={() => openEditModal(todo)}
              />
            </div>
          </li>
        ))}
      </ul>

      {isModalOpen && currentTodo && (
        <div className='modal-overlay'>
          <div className='modal-content'>
            <h2>Edit Todo</h2>

            <input
              type="text"
              value={currentTodo.title}
              onChange={(e) =>
                setCurrentTodo({ ...currentTodo, title: e.target.value })
              }

            onKeyDown={(e)=>{
            if(e.key === 'Enter')(
              saveEdit()
            )
            
            if(e.key === 'Escape')(
              cencelEdit()
            )
            
          }}
            
          
            />

            <div className='modal-actions'>
              <button className='saveBtn' onClick={saveEdit}>Save</button>
              <button onClick={() => setIsModalOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}  
    </div>
  )
}

export default TodoList








