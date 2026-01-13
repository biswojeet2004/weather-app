import { useState } from 'react'
import './App.css'
import Myapp from './Components/Myapp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Myapp/>
    </>
  )
}

export default App
