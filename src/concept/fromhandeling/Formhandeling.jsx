import React from 'react'
import Uncontroledform from './uncontroledform/Uncontroledform'
import Controledform from './controledform/Controledform'
import Controoledformonestate from './controledform/Controoledformonestate'

const Formhandeling = () => {
  return (
    <div className='mainform'>
        {/* <Uncontroledform/> */}
        {/* <Controledform/> */}
        <Controoledformonestate/>
    </div>
  )
}

export default Formhandeling