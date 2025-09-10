import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import InstallmentCalculator from './incentive/incentive'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <InstallmentCalculator/>
    </>
  )
}

export default App
