import { useState } from "react";
import { useForm } from "react-hook-form";
function App() {

  const [toDos, setToDos] = useState([])
  const {
    register,
    handleSubmit,
    reset
  } = useForm();

  function onSubmit(data) {
    const newToDo ={
      "id": crypto.randomUUID(),
      "task": data.task,
      'completed': false
    }
    setToDos([...toDos, newToDo]);

    reset() 
  }

  function deleteToDo(id) {
    const updatedToDos = [];

    toDos.forEach((toDo) => {
      if (toDo.id === id) {
      } else {
        updatedToDos.push(toDo);
      }
    });

    setToDos(updatedToDos);
  }

  function checkedToDo(id) {
    const updatedToDos = [];

    toDos.forEach((toDo) => {
      if (toDo.id === id) {
        updatedToDos.push({ ...toDo, completed: !toDo.completed });
      } else {
        updatedToDos.push(toDo);
      }
    });

    setToDos(updatedToDos);
  }
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("task")} placeholder="Task" />

        <button type="submit">Submit</button>
      </form>
      <ul>
        {toDos.map((toDo)=>(
          <li key={toDo.id}>
            <p className={toDo.completed && "completed"}>{toDo.task}</p>
            <input
              type="checkbox"
              checked={toDo.completed}
              onChange={() => checkedToDo(toDo.id)}
            />
            <button type="button" onClick={() => deleteToDo(toDo.id)}>
              Delete
            </button>

          </li>
        ))}
      </ul>
    </>
  );
}


export default App;
