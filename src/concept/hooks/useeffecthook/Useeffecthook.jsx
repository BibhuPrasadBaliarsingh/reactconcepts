import React, { useEffect, useState } from 'react'

const Useeffecthook = () => {
    const [count,setCount]=useState(0)
    const [val,setVal]=useState(50)
    useEffect(()=>{
        console.log("this is no dependency");
    })
    console.log("this is normal code");
    useEffect(()=>{
        console.error("this is empty dependency");
    },[])
    useEffect(()=>{
        console.error("this is with dependency");
    },[val])
  return (
    <div>
        <h1>{count}</h1>
        <h1>
            {val}
        </h1>
        <button onClick={()=>setCount(count+1)}>click</button>
        <button onClick={()=>setVal(val+1)}>click val</button>
    </div>
  )
}

export default Useeffecthook