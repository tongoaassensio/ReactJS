import Modal from "./component-button/modal"
function Button (){

const handleclick = ()=> console.log("Heooo")

    return (
    <div className="button-container">
        <button onClick={handleclick}  className="button-form">
            Registeration 🔜
        </button>
        <Modal/>
        
    </div>)
}
export default Button;
