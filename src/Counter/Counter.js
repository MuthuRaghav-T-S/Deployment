import React ,{useState}from 'react'

const Counter = () => {
  const [state,setState] = useState(0); 
  const handleIncrement=()=>{
    setState(state+1);
  }
  const turnzero=()=>{
      setState(0);
  }
  const handleDecrement=()=>{
      setState(state-1);
  }
  
  return (
    <div>
      <p>{state}</p><br></br>
      <button onClick={handleIncrement}>Increment</button><br></br>
      <button onClick={handleDecrement}>Decrement</button><br></br>
      <button onClick={turnzero}>Reset</button>
    </div>
  )
}

export default Counter
