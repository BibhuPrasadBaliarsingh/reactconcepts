import React from 'react'

const Child = ({value}) => {
    console.log("child function");
    console.log(value);
  return (
    <div>Child</div>
  )
}

export default Child