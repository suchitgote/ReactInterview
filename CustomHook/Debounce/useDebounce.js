import { useEffect, useState } from "react"

const useDebounce = (value,delay)=>{
    const [finalvalue , setFinalvalue] = useState(0)

    useEffect(()=>{
       const updatefinalvalue = setTimeout(()=>{
            setFinalvalue(value)
        },delay)

        return ()=>{
            clearTimeout(updatefinalvalue)
        }
    },[value])

    return finalvalue
}

export default useDebounce