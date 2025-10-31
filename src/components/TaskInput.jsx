import { useState } from "react"

export default function TaskInput({data, setData}) {
    const [input, setInput] = useState('')
    
    const handleOnChange = (e) => {
        const valueInput = e.target.value
        setInput(valueInput)
    }

    const handleOnClick = () => {
        setData([...data, input])
        setInput('')
    }


    return (
        <div>
            <input type="text" value={input} onChange={handleOnChange}/>
            <button type="submit" onClick={handleOnClick}>Agregar tarea</button>
        </div>
    )
}

