
import './App.css'
import Counter from './Counter'
import Batsman from './Batsman'

// Event handler

 function App() {

  function handleClick() {
    alert('I am clicked')
  }

//arrow func
 const handleClick3=()=>{
  alert('clicked3')
 } 


 const handleAdd5=(num)=>{
  const newNum=num+5;
  alert (newNum);
 }


  return (
  
    <>
    <Batsman></Batsman>
    <Counter></Counter>
     <h3>vite+react</h3>
     
     {/* <button onClick='handleClick'>Click Me</button> */}
     
     <button onClick={handleClick}>Click Me</button>
     
     <button onClick={function handleClick2(){
      alert('clicked2')
     }}>Click Me2</button>

      <button onClick={handleClick3}>Click Me 3</button>

      <button onClick={()=>alert('clicked 4')}>Click Me 4</button>

      <button onClick={()=>handleAdd5(10)}>Click Me 5 </button>
    </>
  )
}

export default App