import React, { useReducer } from 'react'

const Usereducehook = () => {
    const initialstate={
        count:0
    }
    function reducer(state,action){
        
        switch (action.type) {
            case "increament":{
                return {count:state.count+1}
            }
            case "decerement":{
                return {count:state.count-1}
            }
            case "reset":{
                return {count:0}
            }
            default:{
                break;
            }
        }

    }
    const [state,dispatch]=useReducer(reducer,initialstate)
    console.log(state);
  return (
    <div>
        <h1>Usereducehook</h1>
        <h2>{state.count }</h2>
        <button onClick={()=>dispatch({type:"increament"})}>increment</button>
        <button onClick={()=>dispatch({type:"decerement"})}>decerment</button>
        <button onClick={()=>dispatch({type:"reset"})}>reset</button>

    </div>
  )
}

export default Usereducehook