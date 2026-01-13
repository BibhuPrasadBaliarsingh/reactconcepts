import React from 'react'

const Child = ({value}) => {
    console.log(value);
    console.log("child components");
  return (
    <div>Child</div>
  )
}

export default React.memo(Child)