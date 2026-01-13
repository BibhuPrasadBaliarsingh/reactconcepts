import React from 'react'

const Child = (x) => {
    console.log(x.obj.name);
    console.log(x.obj.age);
    console.log(x.obj.bankbalance);
    console.log(x.obj.wife);
    console.log(x.obj.kid);
    console.log(x.obj.sadi);
    console.log(x.obj.friend);
    console.log(x.obj.house);
    console.log(x);
    
  return (
    <div>
      <h1>{x.obj.name}</h1>
      <h1>{x.obj.age}</h1>
      <h1>{x.obj.bankbalance}</h1>
      <h1>{x.obj.wife}</h1>
      <h1>{x.obj.kid}</h1>
      <h1>{x.obj.sadi}</h1>
      <h1>{x.obj.friend[1]}</h1>
      <h1>{x.obj.house.name}</h1>
      <p>{x.age}</p>
        {/* <h1>{x.name}</h1> */}
    </div>
  )
}

export default Child