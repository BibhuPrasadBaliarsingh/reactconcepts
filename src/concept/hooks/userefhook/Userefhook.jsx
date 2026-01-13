import React from 'react'

const Userefhook = () => {
    //it is used to target to a element directly real dom
    //reference of an element directly on real dom
    //without rerender the component  any updat change in ui  use use useref
    //!NOTE: 1useRef can hold 1 node at a time
    //useref hook will return an object with key called current 
    //? traget an element with help of useref hook we need to pass ref attribute to that element 
  return (
    <div>Userefhook</div>
  )
}

export default Userefhook