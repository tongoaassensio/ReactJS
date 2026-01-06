import Header from './Header.jsx'
import Card from './card.jsx';
import Footer from './Footer.jsx'
import Button from './Button.jsx';
import Student from './Students-props.jsx';
import { List } from 'lucide-react';
import MyComponent  from './useState.jsx';
import MyComponent2 from './onChange.jsx';
import MyArray from './updateArr.jsx';
import List2 from './List.jsx';

function App() {

  return(
    <>
        <Header />
        <Card />
        <Card />
        <Button />
        
        <Student name = "Art Tongan" age ={20} isStudent={true}/>
        <MyComponent/>
        <MyComponent2/>
        <MyArray />
        <Footer />

    </>
  );
}

export default App
