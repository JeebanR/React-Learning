import { useState } from 'react'



function App() {
  const [color, setColor] = useState("red")

  return (
    <div className='w-full h-screen duration-200' style={{background:color}}>
      <div className='fixed  flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-blue px-3 py-2 rounded-2xl'>
          <button className='bg-red-500 text-white px-4 py-2 rounded-lg' onClick={() => setColor("red")}>
            Red
          </button>
          <button className='bg-blue-500 text-white px-4 py-2 rounded-lg' onClick={() => setColor("blue")}>
            Blue
          </button>
          <button className='bg-green-500 text-white px-4 py-2 rounded-lg' onClick={() => setColor("green")}>
            Green
          </button>
        </div>
      </div>
    </div>
  );
}

export default App
