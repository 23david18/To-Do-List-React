import './App.css'
import TaskInput from './components/TaskInput.jsx'
import TaskItem from './components/TaskItem.jsx'
import { useState } from 'react'

function App() {
  const [data, setData] = useState([])

  return (
    <div>
      <div>Ingresar la nueva tarea</div>
      <TaskInput data={data} setData={setData}/>
      <TaskItem data={data} setData={setData}/>
    </div>
  )
}

export default App
