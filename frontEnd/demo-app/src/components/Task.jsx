

// 1st task
import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/task.css";

const API = "http://localhost:5000/api/tasks";

function Task() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("pending");
  const [filter, setFilter] = useState("all");
  const [editId, setEditId] = useState(null);

  const getToken = () => localStorage.getItem("token");

  const fetchTasks = async () => {
    const token = getToken();

    const res = await axios.get(API, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setTasks(res.data || []);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = getToken();
    const taskData = { title, status };

    if (editId) {
      await axios.put(`${API}/${editId}`, taskData, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } else {
      await axios.post(API, taskData, {
        headers: { Authorization: `Bearer ${token}` },
      });
    }

    setTitle("");
    setEditId(null);
    fetchTasks();
  };

  const filteredTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <div className="task-page">

      <h1 className="task-title">Task Manager</h1>

      {/* FORM */}
       <form className="task-form" onSubmit={handleSubmit}>
         <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task"
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <button>{editId ? "Update" : "Add"}</button>
      </form>

      {/* FILTER */}
       <div className="filter-row">
         <select value={filter} onChange={(e) => setFilter(e.target.value)}>
           <option value="all">All</option>
           <option value="pending">Pending</option>
           <option value="completed">Completed</option>
         </select>
       </div>

      {/* LIST */}
<div className="task-list">

  {filteredTasks.map((task) => (
    <div key={task._id} className="task-card">

      {/* LEFT SIDE */}
      <div className="task-left">

        {/* TITLE */}
        <div className="task-title-box">
          <h4>{task.title}</h4>
        </div>

        {/* STATUS */}
        <div className="task-status-box">
          <span
            className={
              task.status === "completed"
                ? "completed"
                : "pending"
            }
          >
            {task.status}
          </span>
        </div>

      </div>

      {/* RIGHT SIDE BUTTONS */}
      <div className="task-actions">

        {/* EDIT */}
        <button
          onClick={() => {
            setTitle(task.title);
            setStatus(task.status);
            setEditId(task._id);
          }}
        >
          ✏️
        </button>

        {/* DELETE */}
        {editId !== task._id && (
        <button
          onClick={async () => {
            const token = getToken();

            await axios.delete(`${API}/${task._id}`, {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            });

            fetchTasks();
          }}
        >
          🗑️
        </button>
      )}

      </div>

    </div>
  ))}

</div>

     </div>
   );
 }

 export default Task;

  // <div className="task-list">

  //   {filteredTasks.map((task) => (
  //   <div key={task._id} className="task-card">

      {/* LEFT SIDE */}
      // <div className="task-left">

      //   <div className="task-title-box">
      //     <h4>{task.title}</h4>
      //   </div>

      //   <div className="task-status-box">
      //     <span
      //       className={
      //         task.status === "completed"
      //           ? "completed"
      //           : "pending"
      //       }
      //     >
      //       {task.status}
      //     </span>
      //   </div>

      // </div>

      {/* RIGHT SIDE */}
//       <div className="task-actions">

//         <button
//           onClick={() => {
//             setTitle(task.title);
//             setStatus(task.status);
//             setEditId(task._id);
//           }}
//         >
//           ✏️
//         </button>

//         <button
//           onClick={async () => {
//             const token = getToken();

//             await axios.delete(`${API}/${task._id}`, {
//               headers: {
//                 Authorization: `Bearer ${token}`,
//               },
//             });

//             fetchTasks();
//           }}
//         >
//           🗑️
//         </button>

//       </div>

//     </div>
//   ))}

// </div>    


  //  {/* LIST */}
      
  //     <div className="task-list">

  //       {filteredTasks.map((task) => (
  //         <div key={task._id} className="task-card">

  //           {/* TITLE */}
  //           <div className="task-title-box">
  //             <h4>{task.title}</h4>
  //           </div>

  //           {/* STATUS */}
  //           <div className="task-status-box">
  //             <span
  //               className={
  //                 task.status === "completed"
  //                   ? "completed"
  //                   : "pending"
  //               }
  //             >
  //               {task.status}
  //             </span>
  //           </div>

  //           {/* BUTTONS */}
  //           <div className="task-actions">

  //             <button
  //               onClick={() => {
  //                 setTitle(task.title);
  //                 setStatus(task.status);
  //                 setEditId(task._id);
  //               }}
  //             >
  //               ✏️
  //             </button>

  //             <button
  //               onClick={async () => {
  //                 const token = getToken();

  //                 await axios.delete(`${API}/${task._id}`, {
  //                   headers: {
  //                     Authorization: `Bearer ${token}`,
  //                   },
  //                 });

  //                 fetchTasks();
  //               }}
  //             >
  //               🗑️
  //             </button>

  //           </div>

  //         </div>
  //       ))}

  //     </div>