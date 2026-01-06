import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Student1 from "./Student/Student1";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Student1/>
    </>
  )
}

export default App
