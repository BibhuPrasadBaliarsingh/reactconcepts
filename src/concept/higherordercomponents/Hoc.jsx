import React from 'react'
import Parent from './Parent'
import Child from './Child'

const Hoc = () => {
  return (
    <div>
        <Parent status={true}>
            <Child/>
        </Parent>
        <Parent status={false}>
            <Child/>
        </Parent>
    </div>
  )
}

export default Hoc