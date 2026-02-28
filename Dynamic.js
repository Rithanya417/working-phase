import React, { useImperativeHandle } from "react";
const Dynamic=()=>{
    const[name,setName]=usestate("");
    function handle(e){
        e.preventDeffault();
        console.log(e.target.value);
    }
    
    return(
        <>
        <form>
        <input type="text" onChange={handle} />
        

        </form>
        </>
    )

}
export default Dynamic