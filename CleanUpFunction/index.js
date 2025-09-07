import React, { useEffect, useState } from 'react';

const CountdownTimer = ({ initialSeconds }) => {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(()=>{
    const timerIntervel = setInterval(()=>{
      console.log('setInterval call');
      setSeconds((p)=>p > 0 ? p - 1 : 0)
    },[1000])

    return(()=>{
      clearInterval(timerIntervel)
    })
  },[])

  return (
    <div>
      <h2 >Time Remaining: {seconds} seconds</h2>
     </div>
  );
};

const App = ()=>{
  const [show , setShow] = useState(true)

  return(
    <div>
      <button onClick={()=>setShow(!show)} >toggle</button>

      {show && <CountdownTimer initialSeconds={10} />}
    </div>
  )
}
export default App;
