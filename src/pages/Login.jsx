import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";

function Login() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    validationSchema: Yup.object({
      username: Yup.string()
        .min(3, "Username must be at least 3 characters")
        .required("Username is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: (values, { setSubmitting, setErrors }) => {
      axios
        .post("http://localhost:8080/api/login", values)
        .then((response) => {
          const role = response.data;
          localStorage.setItem("userRole", role);

          if (role === "ADMIN") {
            navigate("/admin");
          } else {
            navigate("/search");
          }
        })
        .catch((error) => {
          if (error.response) {
            setErrors({ password: "Invalid credentials. Please try again." });
          } else if (error.request) {
            setErrors({ password: "No response from server. Please try again later." });
          } else {
            setErrors({ password: "An error occurred. Please try again." });
          }
        })
        .finally(() => setSubmitting(false));
    },
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-600"
    >
      <motion.h2 
        className="text-3xl font-bold text-white mb-6"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        Welcome Back!
      </motion.h2>
      
      <motion.form 
        onSubmit={formik.handleSubmit} 
        className="bg-white bg-opacity-10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-96 border border-white/30"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="mb-6">
          <motion.input
            type="text"
            placeholder="Username"
            name="username"
            value={formik.values.username}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full p-3 bg-white/20 text-white border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
            whileFocus={{ scale: 1.05 }}
          />
          {formik.touched.username && formik.errors.username && (
            <p className="text-red-300 text-sm mt-1">{formik.errors.username}</p>
          )}
        </div>

        <div className="mb-6">
          <motion.input
            type="password"
            placeholder="Password"
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full p-3 bg-white/20 text-white border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
            whileFocus={{ scale: 1.05 }}
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-red-300 text-sm mt-1">{formik.errors.password}</p>
          )}
        </div>

        <motion.button 
          type="submit" 
          className="w-full bg-white text-blue-600 font-bold py-3 rounded-lg hover:bg-blue-600 hover:text-white transition duration-300"
          disabled={formik.isSubmitting}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Login
        </motion.button>
      </motion.form>
    </motion.div>
  );
}

export default Login;
