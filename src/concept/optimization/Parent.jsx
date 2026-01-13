import React, { useState } from 'react'
import Child from './Child'

const Parent = () => {
    const data="bibhu"
    const [count,setCount]=useState(0)
    console.log("parent component");
  return (
    <div>
        <button onClick={()=>setCount(count+1)}>update</button>
        <Child value={data}/>
    </div>
  )
}

export default Parent