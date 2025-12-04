import { useState } from 'react'

function App() {
  const [color, setcolor] = useState("white")

  return (
    <>
      <div className='w-full h-screen transition-all duration-200' style={{backgroundColor:color}}>
        <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
          <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white rounded-3xl p-4'>
            <button onClick={() => setcolor("red")} className='outline-none px-4 rounded-full text-white py-1 shadow-lg' style={{backgroundColor:"red"}}>Red</button>
            <button onClick={() => setcolor("green")} className='outline-none px-4 rounded-full text-white py-1 shadow-lg' style={{backgroundColor:"green"}}>Green</button>
            <button onClick={() => setcolor("blue")} className='outline-none px-4 rounded-full text-white py-1 shadow-lg' style={{backgroundColor:"blue"} }>Blue</button>
            <button onClick={() => setcolor("yellow")} className='outline-none px-4 rounded-full text-black py-1 shadow-lg' style={{backgroundColor:"yellow"}}>Yellow</button>
            <button onClick={() => setcolor("orange")} className='outline-none px-4 rounded-full text-white py-1 shadow-lg' style={{backgroundColor:"orange"}}>Orange</button>
            <button onClick={() => setcolor("pink")} className='outline-none px-4 rounded-full text-black py-1 shadow-lg' style={{backgroundColor:"pink"}}>Pink</button>
            <button onClick={() => setcolor("black")} className='outline-none px-4 rounded-full text-white py-1 shadow-lg' style={{backgroundColor:"black"}}>Black</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
