
import React, {useState} from 'react';

function MyComponent(){


    const [name , setName]= useState("");
    const [Number , SetNumber] = useState(0);

// Function for change the Numbers
const updateNum = ()=>{
    SetNumber (Number + 1);
}
const backNum = ()=>{
    SetNumber (Number - 1);
}
const reset  = ()=>{
    SetNumber (Number * 0);
}





// Function for change the name
    const updateName = () => {
        setName("Tongan Art");
    }

    return(
    
        <div className='counter'>
            <div>
                <p> {Number} </p>
                    <div className='button'>

                        <button className='but' onClick={backNum}>Back</button>
                        <button className='but' onClick={updateNum}>Select Course</button>
                        <button className='but' onClick={reset}>Reset</button>
                    </div>
                    
            </div>

       </div>
        
    )

      
}
export default MyComponent;