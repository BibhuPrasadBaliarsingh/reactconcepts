import React, { useCallback, useState } from 'react'
import Child from './Child'

const Usecallbackhook = () => {
    const [count,setCount]=useState(0)
    const demo=useCallback(()=>{
        console.log("demofunction");
    },[])
  return (
    <div>
        <h1>{count}</h1>
        
        <Child value={demo}/>
        <button onClick={()=>setCount(count+1)}>update</button>
    </div>
  )
}

export default Usecallbackhook