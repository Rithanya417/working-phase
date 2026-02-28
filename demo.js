import React from "react";
const Demo=(props)=>{
    console.log(props)
    return(
        <>
           <h1>DEMO</h1>
           <h2>{props.test.name}</h2>

        </>

    )
}
export default Demo