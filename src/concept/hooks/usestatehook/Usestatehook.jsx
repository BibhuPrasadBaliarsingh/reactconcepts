import React, { useState } from 'react'

const Usestatehook = () => {
    const [count,setCount]=useState(0)
    const updater=()=>{
        setCount(count+1)
    }
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={updater}>update</button>
    </div>
  )
}

export default Usestatehook