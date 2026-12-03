import { useState } from 'react';

import './App.css'

function App() {
  // let counter = 12;
  let[counter,setCounter] = useState(10);
  
  const addValue = () =>{
    // counter = counter + 1;
    setCounter(counter=>counter+1);
    setCounter(counter=>counter+1);
    setCounter(counter=>counter+1);
    setCounter(counter=>counter+1);

  }
  if(counter >20){
    counter = 20;
  }

  if(counter < 0){
    counter = 0;
  }
  const removeValue = () =>{
    counter = counter - 1;
    setCounter(counter);
  }

  return (
    <>
     <h1>chai aur react</h1>
     <h2>counter:{counter}</h2>

     <button 
     onClick={addValue}
     >Add value{counter}</button>
     <br />
     <button 
     onClick={removeValue}
     >Remove value{counter}</button>
    </>
  )
}

export default App
