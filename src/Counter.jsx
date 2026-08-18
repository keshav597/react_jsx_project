import React,{useState} from 'react';
function Counter(){
    const [count,setCount] = useState(0);
 function Increment(){
    
        setCount(count+1);
    }
    function Decrement(){
          setCount((prev)=>prev-1);
    }
function Incerementby5(){
            setCount((prev)=>prev+1);
        setCount((prev)=>prev+1);
        setCount((prev)=>prev+1);
        setCount((prev)=>prev+1);
        setCount((prev)=>prev+1);
}
return (<div>
{count}<br/>
<button onClick={Increment}>Increment</button>
<button onClick={Decrement}>Decrement</button>
<button onClick={Incerementby5}>Increase by 5</button>

</div>)
}
export default Counter;