import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Sum from './Sum'


function App() {
  const [count, setCount] = useState(0)
  console.log("App rendering")
  return (
    <>
    <h1>Count is : {count}</h1>
    <button onClick={()=>setCount(count+1)}>Increase</button>
    <Sum number = {count}></Sum>
    </>
  )
}

export default App
