import { useState } from 'react'

function App(){
  const [count, setCount] = useState(0)

  const handlePlus = () => {
    setCount(count + 1)
  }

  const handleMinus = () => {
    setCount(count - 1)
  }

  const handleReset = () => {
    setCount(count = 0)
  }

  return (
    <div>
      <h1>カウンター</h1>
      <p>今の数字：{count}</p>
      <button onClick = {handlePlus} > 1 増やす</button>
      <button onClick = {handleMinus}> 1 減らす</button>
      <button onClick = {handleReset}> リセット</button>
    </div>
  )
}

export default App

//aiueo