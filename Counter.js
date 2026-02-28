import React from "react";
import {useState} from 'react'

const Counter=()=>
    {
    const[count,setCounter]=useState(true);
    function change(){
        setCounter(!count)
        console.log(count)
            
        
    }
    
    
    return(
        <div className='counter'> 
        <h1>{count?"true":"false"}</h1>
        <div className={count?"box-white":"box-dark"}>d</div>
        <button onClick ={change} className='btn_Counter'>Dark/white</button> 
        
        </div>
    )
}

export default Counter