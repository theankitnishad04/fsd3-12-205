import React from 'react'



const MyButton = () => {

    let click = 0;
    function handleClick (){
        alert ("button clicked");
        click++;
        console.log("Button clicked:" , click);
    }
  return (

    <div>
        <p>Click on the button</p>
        <button onClick={handleClick}>Click Me</button>
        
    </div>
  )
}

export default MyButton