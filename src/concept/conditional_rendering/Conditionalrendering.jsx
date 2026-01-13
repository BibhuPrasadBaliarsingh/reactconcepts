import React from 'react'
import Byusingif from './Byusingif'
import Byusingternary from './Byusingternary'

const Conditionalrendering = () => {
    //!render(load) the contain based upon a condition is called 
  return (
    <div>
        {/* <Byusingif status={true}/>
        <Byusingif status={false}/>
        <Byusingif status={true}/>
        <Byusingif status={false}/> */}
        <Byusingternary status={true}/>
    </div>
  )
}

export default Conditionalrendering