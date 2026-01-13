import React, { useMemo, useState } from 'react'

const Usememohookhome = () => {
    const [count,setCount]=useState(0)
    const res=useMemo(()=>{
        let output=0
    for(let i=0;i<=1000000000;i++){
        output+=100
    }
    return output
    },[])
    console.log(res);
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={()=>setCount(count+1)}>update</button>
    </div>
  )
}

export default Usememohookhome