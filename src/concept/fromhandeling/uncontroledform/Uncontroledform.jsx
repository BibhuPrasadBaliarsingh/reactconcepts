import React from 'react'

const Uncontroledform = () => {
    const handelform=(e)=>{
        e.preventDefault()
    }
  return (
    <div>
        <h1>Uncontroled</h1>
        <form onSubmit={handelform}>
            <input type="text" placeholder='Enter your name' />
            <button>click</button>
        </form>
    </div>
  )
}

export default Uncontroledform