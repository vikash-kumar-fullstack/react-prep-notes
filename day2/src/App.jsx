import { useState } from 'react'

function App() {
  const [count, setCount] = useState(10)
  const add=()=>{
    if(count!=20)
    setCount(count+1)
  }
  const sub=()=>{
    if(count!=0)
    setCount(count-1)
  }
  return (
    <>
      <h1>Hello</h1>
      <h2>Number :{count}</h2>
      <button onClick={add}>Increase</button><br />
      <button onClick={sub}>Decrease</button>
    </>
  )
}

export default App
