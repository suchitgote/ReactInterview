import { useEffect, useState } from "react"
import useDebounce from "./useDebounce"

const Debounce = ()=>{
    const [count , setCount] = useState(0)
    const newCount = useDebounce(count,1000)

    const [input , setInput] = useState('')
    const newInput = useDebounce(input,500)
    const [callinputApi , setCallinputApi] = useState(false)

    useEffect(()=>{
        console.log('updateCount',count,newCount);
    },[newCount])

    useEffect(()=>{
        console.log('newInput',input,newInput);
        setCallinputApi(true)
    },[newInput])

    return(
        <div>
            <p>  count : {count} </p>
            <button onClick={()=>setCount((c)=>c+1)} > increase count</button>
            <p>  ................................. </p>
            <input type="text" value={input} onChange={(e)=>{setInput(e.target.value);setCallinputApi(false)}} ></input>
            <p>  input : {input} </p>
            {callinputApi && <p>callinputApi : {input}</p>}

        </div>
    )
}

export default Debounce