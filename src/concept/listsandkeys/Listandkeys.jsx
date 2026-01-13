import React from 'react'

const Listandkeys = () => {
  //key prop is helps to give a unique value to each and every element and it helps to avoide the confusion during the reconsollition process

  const lists=[1,2,3,4,5,6,7,8,9,10]
  return (
    <div>
      <ul>
        {
          lists.map((ele,index)=>{
            return <li key={index}><button>{ele}</button></li>
          })
        }
      </ul>
    </div>
  )
}

export default Listandkeys