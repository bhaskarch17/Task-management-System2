import React, { useEffect, useState } from "react";
import "../styles/dashboard.css";
import axios from "axios";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  

  const fetchTasks = async () => {
    const token = localStorage.getItem("token");

    const res = await axios.get("http://localhost:5000/api/tasks", {
      headers: { Authorization: `Bearer ${token}` },
    });

    setTasks(res.data || []);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const pending = tasks.filter((t) => t.status === "pending");
  const completed = tasks.filter((t) => t.status === "completed");

  return (
    <div>

      <div className="header">

        <div>
          <h1>Dashboard</h1>
        </div>

    <div className="user-profile">

    <img
      src={
        user?.gender === "male"
          ? "https://i.pravatar.cc/150?img=12"
          : "https://i.pravatar.cc/150?img=32"
      }
      alt="user"
      className="avatar"
    />

    {/* <div>
      <h4>Bhaskar</h4>
      <p>Frontend Developer</p>
    </div> */}

  </div>

</div>

      <div className="stats">

  <div className="stat-card">
    <div className="stat-title">Total Tasks</div>
    <div className="stat-number">{tasks.length}</div>
  </div>

  <div className="stat-card">
    <div className="stat-title">Pending</div>
    <div className="stat-number">{pending.length}</div>
  </div>

  <div className="stat-card">
    <div className="stat-title">Completed</div>
    <div className="stat-number">{completed.length}</div>
  </div>

</div>

      <div className="board">

        <div className="column">
          <h3>To Do</h3>
          <TaskCard title="Design UI" desc="Static task" />
        </div>

        <div className="column">
          <h3>Pending</h3>
          {pending.length ? pending.map((t) => (
            <TaskCard key={t._id} task={t} />
          )) : <EmptyState message="No pending tasks" />}
        </div>

        <div className="column">
          <h3>Completed</h3>
          {completed.length ? completed.map((t) => (
            <TaskCard key={t._id} task={t} />
          )) : <EmptyState message="No completed tasks" />}
        </div>

      </div>

    </div>
  );
}

export default Dashboard;

// TASK CARD
function TaskCard({ task, title, desc }) {
  return (
    <div className="task-card">
      <h4>{task?.title ?? title}</h4>
      <p>{task?.desc ?? desc}</p>
    </div>
  );
}

// EMPTY
function EmptyState({ message }) {
  return <div className="empty-state">{message}</div>;
}


// import React, { useEffect, useState } from "react";



// import "../styles/dashboard.css";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import {
//   LayoutDashboard,
//   ClipboardList,
//   LogOut,
//   Plus,
// } from "lucide-react";

// function Dashboard() {
//   const navigate = useNavigate();

//   const [tasks, setTasks] = useState([]);

//   const getToken = () => localStorage.getItem("token");

//   // ================= FETCH FROM MONGODB =================
//   const fetchTasks = async () => {
//     try {
//       const token = getToken();

//       const res = await axios.get("http://localhost:5000/api/tasks", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       setTasks(res.data || []);
//     } catch (err) {
//       console.log("Error fetching tasks:", err.message);
//       setTasks([]);
//     }
//   };

//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   // ================= FILTER =================
//   const pendingTasks = tasks.filter((t) => t.status === "pending");
//   const completedTasks = tasks.filter((t) => t.status === "completed");

//   return (
//     <div className="dashboard-container">

//       {/* Sidebar */}
//       <div className="sidebar">
//         <div>
//           <h2 className="logo">One Premium</h2>

//           <div className="menu">
//             <div className="menu-item active">
//               <LayoutDashboard size={20} />
//               <span>Dashboard</span>
//             </div>

//             <div className="menu-item" onClick={() => navigate("/task")}>
//               <ClipboardList size={20} />
//               <span>Task</span>
//             </div>
//           </div>
//         </div>

//         <div className="menu-item logout" onClick={() => navigate("/login")}>
//           <LogOut size={20} />
//           <span>Logout</span>
//         </div>
//       </div>

//       {/* Main */}
//       <div className="main-content">

//         <div className="header">
//           <div>
//             <h1>Dashboard</h1>
//             <p>Manage your tasks and track progress</p>
//           </div>

//           <button className="week-btn">This Week</button>
//         </div>

//         {/* Board */}
//         <div className="board">

//           {/* 🟦 TO DO (STATIC) */}
//           <div className="column">
//             <div className="column-header">
//               <h3>To Do</h3>
//               <Plus size={18} />
//             </div>

//             <TaskCard title="Design UI" desc="Static task 1" />
//             <TaskCard title="Setup Project" desc="Static task 2" />
//             <TaskCard title="Create Layout" desc="Static task 3" />
//           </div>

//           {/* 🟨 PENDING (DB) */}
//           <div className="column">
//             <h3>Pending</h3>

//             {pendingTasks.length > 0 ? (
//               pendingTasks.map((task) => (
//                 <TaskCard key={task._id} task={task} />
//               ))
//             ) : (
//               <EmptyState message="No pending tasks" />
//             )}
//           </div>

//           {/* 🟩 COMPLETED (DB) */}
//           <div className="column">
//             <h3>Completed</h3>

//             {completedTasks.length > 0 ? (
//               completedTasks.map((task) => (
//                 <TaskCard key={task._id} task={task} />
//               ))
//             ) : (
//               <EmptyState message="No completed tasks yet" />
//             )}
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;

// // ================= TASK CARD =================
// function TaskCard({ task, title, desc }) {
//   return (
//     <div className="task-card">
//       <h4>{task?.title || title}</h4>
//       <p>{task?.desc || desc}</p>
//     </div>
//   );
// }

// // ================= EMPTY STATE =================
// function EmptyState({ message }) {
//   return (
//     <div className="empty-state">
//       {message}
//     </div>
//   );
// }


// import { useNavigate } from "react-router-dom";
// import {
//   LayoutDashboard,
//   ClipboardList,
//   LogOut,
//   Plus,
//   MoreHorizontal,
// } from "lucide-react";

// import "../styles/dashboard.css";

// function Dashboard() {
//   const navigate = useNavigate();

//   return (
//     <div className="dashboard-container">

//       <div className="sidebar">

//         <h2>One Premium</h2>

//         <div className="menu-item" onClick={() => navigate("/dashboard")}>
//           <LayoutDashboard size={18} />
//           Dashboard
//         </div>

//         <div className="menu-item" onClick={() => navigate("/task")}>
//           <ClipboardList size={18} />
//           Tasks
//         </div>

//         <div className="menu-item logout" onClick={() => navigate("/login")}>
//           <LogOut size={18} />
//           Logout
//         </div>

//       </div>

//       <div className="main">

//         <h1>Dashboard</h1>

//         <div className="board">

//           <div className="column">
//             <h3>To Do</h3>
//             <TaskCard title="Design UI" desc="Landing page" />
//           </div>

//           <div className="column">
//             <h3>In Progress</h3>
//             <TaskCard title="API" desc="JWT setup" />
//           </div>

//           <div className="column">
//             <h3>Done</h3>
//             <TaskCard title="Login" desc="Completed" />
//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }

// function TaskCard({ title, desc }) {
//   return (
//     <div className="task-card">
//       <div className="top">
//         <span>Dev</span>
//         <MoreHorizontal size={16} />
//       </div>
//       <h4>{title}</h4>
//       <p>{desc}</p>
//     </div>
//   );
// }

// export default Dashboard;






// import Task from "../components/Task";

// function Dashboard() {
//   const user = JSON.parse(localStorage.getItem("loggedInUser"));

//   return (
//     <div className="dashboard">
//       <div className="dashboard-content">
//         <h1>Welcome {user ? user.firstName : "Guest"} 🚀</h1>
//         <p>Manage your tasks below</p>
//         {/* <Task /> */}
//       </div>
//     </div>
//   );
// }

// export default Dashboard;