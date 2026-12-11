import './App.css'
import Desc from './desc.jsx';
import Product from './product.jsx';
import EventsClick from './eventsClick.jsx';
import Form from './Form.jsx';
function Title(){
  return <h1>This is my react App</h1>;
}
function App() {
  let name = "Jarvis";
  return (
    <>
    <Title />
    <h1>Hello Jarvis</h1>
    <Title />
    <Desc />
    <p> 2 * 2 = {2*2} {name.toUpperCase()}</p>
    <Product title={"Sachin"} price={100} />
    < EventsClick />
    <Form />
    </>
  )
}
export default App
