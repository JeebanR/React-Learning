import { useState } from 'react'
import './App.css'
import UserContextProvider from './context/UserContextProvider'
import Profiles from './component/Profiles'
import Login from './component/Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <UserContextProvider>
        <h2>Hello</h2>
        <Login/>
        <Profiles/>
      </UserContextProvider>
    </>
  )
}

export default App
