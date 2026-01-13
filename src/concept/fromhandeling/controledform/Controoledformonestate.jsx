import React, { useState } from 'react'

const Controoledformonestate = () => {
    const [formdata,setFormdata]=useState({
        firstname:"",
        lastname:"",
        username:"",
        email:"",
        password:"",
        conformpassword:""
    })
    const handelinput=(e)=>{
        // console.log(e.target);
        const {name,value}=e.target
        setFormdata({...formdata,[name]:value})
    }
    const handelform=(e)=>{
        e.preventDefault()
        console.log(formdata);
    }
  return (
    <form onSubmit={handelform}>
        <h2>Controoledformonestate</h2>
        <input type="text" placeholder='First name' onChange={handelinput} name='firstname'/><br />
        <input type="text" placeholder='Last name' onChange={handelinput} name='lastname'/><br />
        <input type="text" placeholder='Username' onChange={handelinput} name='username'/><br />
        <input type="email" placeholder='Email' onChange={handelinput} name='email'/><br />
        <input type="password" placeholder='password' onChange={handelinput} name='password'/><br />
        <input type="password" placeholder='Conform password' onChange={handelinput} name='conformpassword'/><br />
        <button>Submit</button>
    </form>
  )
}

export default Controoledformonestate