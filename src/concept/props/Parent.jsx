import React from 'react'
import Child from './Child'

const Parent = () => {
  const data={
    name:"bibhu",
    age:22,
    kid:null,
    wife:undefined,
    bankbalance:1223456765432452398765434567897654,
    sadi:false,
    friend:["biranchi","suvendu","gudu","sanjay"],
    house:{
    name:"bhabana",
    secname:"home",
  }
  }
  return (
    <div>
        <Child obj={data} age={23}/>
        {/* <Child name="sanjay"/>
        <Child name={100}/> */}
        
    </div>
  )
}

export default Parent