import React from 'react'
import { X } from "lucide-react";


function Modal (){
    return(
        
            <div className='my-modal'>
                Modal
                <button> <X/> </button>
                <div>
                    <h1> Enrollment Form </h1>
                    <p>Please Input all of this fill</p>

                    <input type="text" placeholder='Fullname'/>
                    <input type="value" placeholder='Age' />
                    <input type="email" name="" id="" placeholder='Email'/>
                </div>
            </div>
            

        
    )
}
export default Modal;