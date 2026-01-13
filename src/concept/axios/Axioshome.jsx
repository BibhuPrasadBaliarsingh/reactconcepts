import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Axioshome = () => {
    const [user,setuser]=useState(null)
    const fdata=async()=>{
        const {data}=await axios.get("https://api.github.com/users")
        setuser(data)
    }
    useEffect(()=>{
        fdata()
    },[])
    console.log(user);
  return (
    <div>
        
    </div>
  )
}

export default Axioshome