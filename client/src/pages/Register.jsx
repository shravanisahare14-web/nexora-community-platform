import { useState } from "react"

import { useNavigate, Link } from "react-router-dom"

import { motion } from "framer-motion"

import API from "../services/api"

function Register() {

  const navigate = useNavigate()

  const [formData,setFormData] = useState({

    name:"",
    email:"",
    password:""

  })

  const [loading,setLoading] = useState(false)

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:e.target.value

    })

  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try{

      setLoading(true)

      await API.post(

        "/auth/register",

        formData

      )

      alert("Registration Successful")

      navigate("/")

    }

    catch(error){

      alert(

        error.response?.data?.message ||

        "Registration Failed"

      )

    }

    finally{

      setLoading(false)

    }

  }

  return (

    <div className="min-h-screen cyber-bg flex items-center justify-center px-6">

      <motion.div

        initial={{ opacity:0, y:30 }}
        animate={{ opacity:1, y:0 }}

        className="glass-card w-full max-w-md rounded-[40px] p-10"

      >

        <p className="text-pink-400 uppercase tracking-[5px] text-sm mb-4">

          Join Nexora

        </p>

        <h1 className="text-5xl font-black mb-8 neon-text">

          Register

        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <input

            type="text"

            name="name"

            placeholder="Full Name"

            value={formData.name}

            onChange={handleChange}

            required

            className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-5 outline-none"

          />

          <input

            type="email"

            name="email"

            placeholder="Email"

            value={formData.email}

            onChange={handleChange}

            required

            className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-5 outline-none"

          />

          <input

            type="password"

            name="password"

            placeholder="Password"

            value={formData.password}

            onChange={handleChange}

            required

            className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-5 outline-none"

          />

          <button

            type="submit"

            disabled={loading}

            className="neon-btn w-full py-5 rounded-3xl font-bold text-lg"

          >

            {loading ? "Creating..." : "Create Account"}

          </button>

        </form>

        <p className="text-slate-400 mt-8 text-center">

          Already have an account?{" "}

          <Link
            to="/"
            className="text-cyan-400"
          >

            Login

          </Link>

        </p>

      </motion.div>

    </div>

  )

}

export default Register