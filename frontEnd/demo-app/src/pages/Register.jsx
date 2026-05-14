import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    gender: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/auth/register", form);

      alert("Registered successfully");
      navigate("/login");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">

        <h2>Register</h2>

        <form onSubmit={handleSubmit} className="register-form">

          <input name="firstName" placeholder="First Name" onChange={handleChange} />
          <input name="lastName" placeholder="Last Name" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="mobile" placeholder="Mobile" onChange={handleChange} />

          <select name="gender" value={form.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <input name="password" type="password" placeholder="Password" onChange={handleChange} />

          <button type="submit">Register</button>
        </form>

        <p>
          Already have account? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;





// import { useState } from "react";
  // import { Link, useNavigate } from "react-router-dom";
  // import "../styles/register.css";
  // import axios from "axios";

  // function Register() {
  //   const navigate = useNavigate();

  //   const [form, setForm] = useState({
  //     firstName: "",
  //     lastName: "",
  //     email: "",
  //     mobile: "",
  //     gender: "",
  //     password: "",
  //   });

  //   const handleChange = (e) => {
  //     setForm({ ...form, [e.target.name]: e.target.value });
  //   };

  //   const handleSubmit = async (e) => {
  //     e.preventDefault();

  //     try {
  //       const response = await axios.post(
  //         "http://localhost:5000/api/auth/register",
  //         form
  //       );

  //       alert(response.data.message);

  //       navigate("/login");

  //     } catch (error) {
  //       console.log(error);

  //       alert(
  //         error.response?.data?.message ||
  //         "Registration failed"
  //       );
  //     }
  //   };

  //   return (
  //     <div className="auth-container">
  //       <div className="auth-card">
  //         <h2>Create Account</h2>

  //         <form className="auth-form" onSubmit={handleSubmit}>
  //           <input name="firstName" placeholder="First Name" onChange={handleChange} />
  //           <input name="lastName" placeholder="Last Name" onChange={handleChange} />
  //           <input name="email" placeholder="Email Address" onChange={handleChange} />
  //           <input name="mobile" placeholder="Mobile Number" onChange={handleChange} />

  //           <select
  //             name="gender"
  //             className="auth-select"
  //             onChange={handleChange}
  //           >
  //             <option value="">Select Gender</option>
  //             <option value="male">Male</option>
  //             <option value="female">Female</option>
  //             <option value="other">Other</option>
  //           </select>

  //           <input name="password" type="password" placeholder="Password" onChange={handleChange} />

  //           <button type="submit">Register</button>
  //         </form>

  //         <div className="auth-footer">
  //           Already have an account? <Link to="/login">Login</Link>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  // export default Register;