import React from 'react'

const Byusingternary = (prop) => {
  return (
    <div>
        {prop.status===true?"hello":"sorry"}
    </div>
  )
}

export default Byusingternary