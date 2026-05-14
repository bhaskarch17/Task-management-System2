import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Task from "./components/Task.jsx";   // ✅ ADD HERE
import Layout from "./components/Layout";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Layout */}
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/task" element={<Task />} />
      </Route>

    </Routes>
  );
}

export default App;
// 1st App.js 
// import { Routes, Route, Navigate } from "react-router-dom";

// import Layout from "./components/Layout";

// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";
// import Task from "./components/Task";
// // import About from "./pages/About";
// // import Blogs from "./pages/Blogs";

// function App() {
//   return (
//     <Routes>
//       {/* Redirect */}
//       <Route path="/" element={<Navigate to="/login" />} />

//       {/* Auth pages (NO AppBar) */}
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />
//        {/* <Route path="/about" element={<About />} /> */}
//         {/* <Route path="/blogs" element={<Blogs />} /> */}

//       {/* Pages WITH AppBar always visible */}
//       <Route element={<Layout />}>
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/task" element={<Task />} />
//       </Route>
//     </Routes>
//   );
// }

// export default App;