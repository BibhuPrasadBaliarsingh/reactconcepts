import React, { useState } from 'react'

const Controledform = () => {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const handelemail=(e)=>{
        setEmail(e.target.value)
    }
    const handelpassword=(e)=>{
        setPassword(e.target.value)
    }
    const handelform=(e)=>{
        e.preventDefault()
        console.log(email);
        console.log(password);
    }
  return (
    <div>
        <h1>Controledform</h1>
        <form onSubmit={handelform}>
            <input type="email" placeholder='enter your email' onChange={handelemail} />
            <br />
            <br />
            <input type="password" placeholder='enter your password'  onChange={handelpassword}/>
            <br />
            <br />
            <button>click</button>
        </form>
    </div>
  )
}

export default Controledform