import cat from './assets/cat.jpg'
import cat2 from './assets/cat2.jpg'

function Card (){

    return (
    <div className='main-container'>    

        <div className="card">
            <img className="card-image" src={cat} alt="" />
            <h2>Developer</h2>
            <p>Let me cook with React and Node js</p>
        </div>
        <div className="card">
            <img className="card-image" src={cat} alt="" />
            <h2>Cyber Security</h2>
            <p>Let me cook with React and Node js</p>
        </div>



    </div>    
    )
}
export default Card