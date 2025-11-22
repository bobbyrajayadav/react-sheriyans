import { useState } from 'react';

const App = () => {

const [title, setTitle] = useState('')
const [details, setDetails] = useState('')

const [task, setTask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault()

    const copyTask = [...task]

    copyTask.push({title, details})

    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx)=>{
    const copyTask = [...task]

    copyTask.splice(idx,1)
    setTask(copyTask)
  }
  
  return (
    <div className='h-screen lg:flex bg-black text-white '>

      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className=' flex lg:w-1/2 items-start flex-col gap-5 p-10'>
        <h1 className='text-4xl font-bold'>Add Notes</h1>

      {/* PEHLA INPUT FOR HEADING  */}
        <input 
        type="text" 
        placeholder='Enter Notes Heading'
        className='font-medium px-5 py-2 w-full border-2 rounded outline-none'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value);
          
        }}
        />

      {/* DETAILO VALA INPUT  */}
        <textarea 
        type="text" 
        placeholder='Write Details here'
        className='font-medium px-5 py-2 h-32 w-full border-2 rounded outline-none'
        value={details}
        onChange={(e)=>{
          setDetails(e.target.value);
        }}
        >
        </textarea>
        
        <button 
        className=' font-medium active:scale-95 bg-white text-black px-7 py-3 w-full rounded outline-none'
        >
        Add Notes
        </button>
      </form>
      
      <div className='lg:border-l-2 lg:w-1/2 p-10 '>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap  gap-5 mt-5 h-[90%] overflow-auto'>
          
          {task.map(function(elem, idx){

            return <div key={idx} className=" flex flex-col items-start justify-between relative h-52 w-40 text-black pt-9 pb-3 px-5 rounded bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/010/793/873/non_2x/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] ">
              <div>
                <h3 className='text-xl font-bold leading-tight'>{elem.title}</h3>
                <p className='mt-4 leading-tight font-medium text-gray-500 '>{elem.details}</p>
              </div>
              <button onClick={()=>{
                deleteNote(idx)
              }} className='w-full bg-red-600 cursor-pointer active:scale-95 py-0.5 px-3 text-white font-bold rounded'>Delete</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
