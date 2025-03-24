import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";

function Register() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
      contactno: "",
      role: "",
    },
    validationSchema: Yup.object({
      username: Yup.string().required("Username is required"),
      email: Yup.string().email("Invalid email address").required("Email is required"),
      password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
      contactno: Yup.string()
        .matches(/^[6-9]\d{9}$/, "Phone number must start with 6-9 and be 10 digits long")
        .required("Phone number is required"),
      role: Yup.string().required("Role is required"),
    }),
    onSubmit: (values, { setSubmitting }) => {
      axios
        .post("http://localhost:8080/api/register", values, {
          headers: { "Content-Type": "application/json" },
        })
        .then(() => {
          alert("Account created successfully, redirecting to login page");
          navigate("/login");
        })
        .catch((error) => {
          console.error("Error:", error);
          alert("Registration failed. Please try again.");
        })
        .finally(() => setSubmitting(false));
    },
  });

  return (
    <div className=" bg-[url(/img/mountains.jpg)] flex flex-col items-center justify-center min-h-screen bg-gray-100 ">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      
      <form onSubmit={formik.handleSubmit} className="bg-white p-6 rounded-lg shadow-lg w-80">
        
        <div className="mb-4">
          <input
            type="text"
            name="username"
            className="w-full p-2 border rounded-md hover:bg-violet-600 focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 active:bg-violet-700"
            placeholder="Username"
            value={formik.values.username}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            required
          />
          {formik.touched.username && formik.errors.username && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.username}</p>
          )}
        </div>

        <div className="mb-4">
          <input
            type="email"
            name="email"
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            required
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.email}</p>
          )}
        </div>

        <div className="mb-4">
          <input
            type="password"
            name="password"
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            required
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.password}</p>
          )}
        </div>

        <div className="mb-4">
          <input
            type="text"
            name="contactno"
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Phone Number"
            value={formik.values.contactno}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            required
          />
          {formik.touched.contactno && formik.errors.contactno && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.contactno}</p>
          )}
        </div>

        <div className="mb-4">
          <select 
            name="role" 
            value={formik.values.role} 
            onChange={formik.handleChange} 
            onBlur={formik.handleBlur}
            required 
            className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Select Role</option>
            <option value="USER">User</option>
            <option value="ADMIN">Admin</option>
          </select>
          {formik.touched.role && formik.errors.role && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.role}</p>
          )}
        </div>

        <div>
          <button type="submit" className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" disabled={formik.isSubmitting}>
            Register
          </button>
        </div>
      </form>
    </div>
  );
}

export default Register;
