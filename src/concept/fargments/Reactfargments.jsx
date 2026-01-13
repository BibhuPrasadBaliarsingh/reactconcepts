import React, { Fragment } from 'react'

const Reactfargments = () => {
    //Reactfragments are used to avoid unnesserary divs 
    //it will not create a node in that dom but it will act like a parent container
    const list=[21,21,21,2,212,12,12,12,1,21,2,12,21,2,12,1,21,22,1,221,2,12,1,22,1,21212,1,2,12,1,21,2,1,21,2,1,21]


  return (
    <>Reactfargments
    {
        list.map((ele,index)=>{
            return (
                <Fragment key={index}>
                    <h1>{ele}</h1>
                </Fragment>
            )
        })
    }
    </>
  )
}

export default Reactfargments