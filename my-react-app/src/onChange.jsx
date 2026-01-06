import React , {useState} from 'react';

function Mycomponent2 (){

    const [name , setName] = useState("");
    const [age , setAge] = useState(0);
    const [comment ,setComment] = useState("");

    // ----- ---- for SetName
        function handleNamechange (event){
            setName(event.target.value);
        }

    // ----------- for set Number 
        function handleAgechange (event){
            setAge(event.target.value);
        }

    //  ---------- for comment that we write alot of text|

    function handleComment (event){
        setComment(event.target.value)
    }
    

    return (
        <div>
            <h1>Rigisteration Form </h1>
            <input value={name} onChange={handleNamechange} />
            <p>Name:{name} </p>

            <input type="number" onChange={handleAgechange}/>
            <p>Age:{age} </p>

            <textarea name="" id="" onChange={handleComment}></textarea>
            <p>Comment: {comment}</p>


        </div>
    )
}


export default Mycomponent2;

