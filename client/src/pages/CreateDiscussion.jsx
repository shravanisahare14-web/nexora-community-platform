import { useState } from "react"

import { useNavigate } from "react-router-dom"

import { motion } from "framer-motion"

import {
  Sparkles,
  PenSquare
} from "lucide-react"

import MainLayout from "../layouts/MainLayout"

import API from "../services/api"

function CreateDiscussion() {

  const navigate = useNavigate()

  const [formData,setFormData] = useState({

    title:"",
    content:"",
    category:"Technology"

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

        "/posts",

        formData

      )

      navigate("/dashboard")

    }

    catch(error){

      alert(

        error.response?.data?.message ||

        "Failed to create discussion"

      )

    }

    finally{

      setLoading(false)

    }

  }

  return (

    <MainLayout>

      <div className="min-h-screen p-8 xl:p-10">

        {/* HEADER */}

        <div className="mb-12">

          <p className="text-pink-400 uppercase tracking-[5px] text-sm mb-4">

            Nexora Community Engine

          </p>

          <h1 className="text-6xl xl:text-7xl font-black neon-text mb-5">

            Create Discussion

          </h1>

          <p className="text-slate-400 text-lg max-w-2xl">

            Launch futuristic conversations and engage the Nexora realtime community.

          </p>

        </div>

        {/* FORM */}

        <motion.div

          initial={{ opacity:0, y:20 }}
          animate={{ opacity:1, y:0 }}

          className="glass-card rounded-[40px] p-8 xl:p-10 max-w-4xl"

        >

          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >

            {/* TITLE */}

            <div>

              <label className="text-cyan-400 uppercase tracking-[4px] text-sm block mb-4">

                Discussion Title

              </label>

              <input

                type="text"

                name="title"

                placeholder="Enter futuristic discussion topic..."

                value={formData.title}

                onChange={handleChange}

                required

                className="w-full bg-white/5 border border-white/10 rounded-3xl px-7 py-5 text-lg outline-none focus:border-cyan-400"

              />

            </div>

            {/* CATEGORY */}

            <div>

              <label className="text-pink-400 uppercase tracking-[4px] text-sm block mb-4">

                Category

              </label>

              <select

                name="category"

                value={formData.category}

                onChange={handleChange}

                className="w-full bg-[#0b0717] border border-white/10 rounded-3xl px-7 py-5 text-lg outline-none focus:border-pink-400"

              >

                <option>Technology</option>
                <option>Design</option>
                <option>Development</option>
                <option>Startups</option>
                <option>Artificial Intelligence</option>

              </select>

            </div>

            {/* CONTENT */}

            <div>

              <label className="text-purple-400 uppercase tracking-[4px] text-sm block mb-4">

                Discussion Content

              </label>

              <textarea

                rows="8"

                name="content"

                placeholder="Share your futuristic thoughts with the community..."

                value={formData.content}

                onChange={handleChange}

                required

                className="w-full bg-white/5 border border-white/10 rounded-3xl px-7 py-5 text-lg outline-none resize-none focus:border-purple-400"

              />

            </div>

            {/* ACTIONS */}

            <div className="flex items-center gap-5">

              <button

                type="submit"

                disabled={loading}

                className="neon-btn px-10 py-5 rounded-3xl font-bold text-lg flex items-center gap-3"

              >

                <PenSquare size={22} />

                {

                  loading

                  ? "Publishing..."

                  : "Publish Discussion"

                }

              </button>

              <div className="flex items-center gap-3 text-slate-400">

                <Sparkles
                  size={20}
                  className="text-cyan-400"
                />

                Community discussions update in realtime.

              </div>

            </div>

          </form>

        </motion.div>

      </div>

    </MainLayout>

  )

}

export default CreateDiscussion