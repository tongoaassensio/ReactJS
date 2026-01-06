
function Student (props){
    return (
        <div className="students">
            <p>Name:{props.name}</p>
            <p>Age: {props.age}</p>
            <p>Students: {props.isStudent ? "yes":"NO"}</p>
        </div>
    )
}

export default Student;