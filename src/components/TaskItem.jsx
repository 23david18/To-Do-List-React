function TaskItem({data, setData}) {

    const handleDelete = (i) => {
        const newTasks = data.filter((todos, index) => {
            return index !== i
        })

        setData(newTasks)
    }

    return (
        <div>
            <ul>
                {data.map((date, index) => ( 
                    <li key={index}>{date} <input type="submit" value='Eliminar' onClick={() => handleDelete(index)}/> </li>
                ))}
            </ul>
        </div>
    )
}

export default TaskItem