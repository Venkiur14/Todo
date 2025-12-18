import { useState,useEffect } from 'react'
import Navbar from './components/Navbar'
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [count, setCount] = useState(0)
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished,setshowFinished]=useState(true)

  useEffect(() => {
    let todoString=localStorage.getItem("todos")
    if(todoString){
      let todos=JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }

  }, [ ])
  


  const saveToLS=()=>{
    localStorage.setItem("todos",JSON.stringify(todos))
  }


  const toggleFinished=() => {
    setshowFinished(!showFinished) 
    
   }

  const handleEdit =(e, id) => {
    let t=todos.filter(i=>i.id===id)
    setTodo(t[0].todo)

    let index = todos.findIndex(item => {
      return item.id === id
    })
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
    saveToLS()

  }

  const handleDelete = (e, id) => {
    let index = todos.findIndex(item => {
      return item.id === id
    })
    let newTodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newTodos)
    saveToLS()

  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveToLS()

  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex(item => {
      return item.id === id
    })
    let newTodos = [...todos]
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    saveToLS()

  }





  return (
    <>
      <Navbar />
      <div className="md:container md:mx-auto my-5 bg-violet-200 rounded-xl p-5 min-h-[80vh] md:w-[35%]">
      <h1 className='font-bold text-center text-2xl'>iTask - Manage tour Todos at one palce</h1>
        <div className=" addTodo my-5 flex-col">
          <h2 className=" text-2xl font-bold  ">Add Todos</h2>
          
          <input onChange={handleChange} value={todo} type="text" className='rounded-full p-5 py-2 w-full gap-4' />
          <button onClick={handleAdd} disabled={todo.length<2} className='bg-violet-700 w-1/2 text-center hover:bg-violet-900 m-5 mx-10 disabled:bg-violet-400 p-2 py-1 text-white rounded-md '>Save</button>
        </div>
        <input onChange={toggleFinished} id="show" type="checkbox" checked={showFinished} name="" />show fininshed
        <div className="h-[1px] bg-black opacity-20 w-[90%] my-2 mx-auto"></div>       
        <h2 className="text-lg font-bold">Your Todos</h2>
        <div className="todos">
          {todos.length === 0 && <div className='m-5'>There id no Todo to display</div>}
          {todos.map(item => {


            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex justify-between md:w-3/4 my-3">
              <div className="flex gap-5">
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>
              <div className="buttons flex h-full">
                <button onClick={(e)=>{handleEdit(e,item.id)}} className='bg-violet-700 hover:bg-violet-900 p-2 py-1 text-white rounded-md mx-1'><FaEdit /></button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-violet-700 hover:bg-violet-900 p-2 py-1 text-white rounded-md mx-1'><MdDelete /></button>
              </div>
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default App
