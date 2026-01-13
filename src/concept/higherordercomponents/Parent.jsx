import React from 'react'

const Parent = ({children,status}) => {
  return (
    <div>
        {
            status?<h1 className='font-bold text-9xl'>{children}</h1>:<h1 className='font-bold text-[57px]'>notallowed</h1>
        }
    </div>
  )
}

export default Parent