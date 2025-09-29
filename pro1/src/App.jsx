import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BasicCard from './components/BasicCard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Hello this is from Sri</h1>
      <BasicCard />
    </>
  )
}

export default App