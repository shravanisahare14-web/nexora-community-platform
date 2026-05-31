import {
  useEffect,
  useState
} from "react"

import { useNavigate } from "react-router-dom"

import { motion } from "framer-motion"

import {

  Flame,
  MessageCircle,
  Eye,
  Plus,
  TrendingUp,
  Activity,
  Sparkles,
  Search

} from "lucide-react"

import MainLayout from "../layouts/MainLayout"

import NotificationToast from "../components/NotificationToast"

import API from "../services/api"

function Dashboard() {

  const navigate = useNavigate()

  const [posts,setPosts] = useState([])

  const [search,setSearch] = useState("")

  const [loading,setLoading] = useState(true)

  /* FETCH POSTS */

  const fetchPosts = async () => {

    try{

      const res = await API.get("/posts")

      setPosts(res.data)

    }

    catch(error){

      console.log(error)

    }

    finally{

      setLoading(false)

    }

  }

  useEffect(()=>{

    fetchPosts()

  },[])

  /* SEARCH */

  const handleSearch = async (value) => {

    setSearch(value)

    try{

      if(value.trim() === ""){

        fetchPosts()

      }

      else{

        const res = await API.get(

          `/posts/search/${value}`

        )

        setPosts(res.data)

      }

    }

    catch(error){

      console.log(error)

    }

  }

  return (

    <MainLayout>

      <div className="p-8 xl:p-10">

        {/* HEADER */}

        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-8 mb-14">

          <div>

            <p className="text-pink-400 uppercase tracking-[5px] text-sm mb-4">

              Futuristic Realtime Platform

            </p>

            <h1 className="text-6xl xl:text-7xl font-black mb-6 leading-none neon-text">

              Dashboard

            </h1>

            <p className="text-slate-400 text-lg xl:text-xl max-w-2xl leading-relaxed">

              Explore realtime discussions, futuristic communities, and premium digital interactions inside Nexora.

            </p>

          </div>

          {/* ACTIONS */}

          <div className="flex items-center gap-5">

            <NotificationToast />

            <button

              onClick={() => navigate("/create")}

              className="neon-btn px-8 py-5 rounded-3xl font-bold text-lg flex items-center gap-3"

            >

              <Plus size={22} />

              New Discussion

            </button>

          </div>

        </div>

        {/* SEARCH */}

        <div className="glass-card rounded-[32px] p-4 flex items-center gap-4 mb-10">

          <Search
            className="text-cyan-400"
            size={24}
          />

          <input

            type="text"

            placeholder="Search futuristic discussions..."

            value={search}

            onChange={(e)=>
              handleSearch(e.target.value)
            }

            className="bg-transparent flex-1 outline-none text-lg"

          />

        </div>

        {/* STATS */}

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <motion.div
            whileHover={{ y:-5 }}
            className="glass-card rounded-[32px] p-8"
          >

            <div className="w-16 h-16 rounded-3xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center mb-6">

              <TrendingUp className="text-pink-400" size={28} />

            </div>

            <p className="text-slate-400 mb-3 text-lg">

              Active Discussions

            </p>

            <h2 className="text-6xl font-black text-pink-400">

              {posts.length}

            </h2>

          </motion.div>

          <motion.div
            whileHover={{ y:-5 }}
            className="glass-card rounded-[32px] p-8"
          >

            <div className="w-16 h-16 rounded-3xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-6">

              <Sparkles className="text-cyan-400" size={28} />

            </div>

            <p className="text-slate-400 mb-3 text-lg">

              Community Members

            </p>

            <h2 className="text-6xl font-black text-cyan-400">

              2.8K

            </h2>

          </motion.div>

          <motion.div
            whileHover={{ y:-5 }}
            className="glass-card rounded-[32px] p-8"
          >

            <div className="w-16 h-16 rounded-3xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-6">

              <Activity className="text-purple-400" size={28} />

            </div>

            <p className="text-slate-400 mb-3 text-lg">

              Live Interactions

            </p>

            <h2 className="text-6xl font-black text-purple-400">

              842

            </h2>

          </motion.div>

        </div>

        {/* POSTS */}

        <div className="space-y-7">

          {

            loading

            ?

            <div className="glass-card rounded-[32px] p-10 text-center text-slate-400 text-xl">

              Loading discussions...

            </div>

            :

            posts.length === 0

            ?

            <motion.div

              initial={{ opacity:0 }}
              animate={{ opacity:1 }}

              className="glass-card rounded-[36px] p-14 text-center"

            >

              <div className="w-24 h-24 mx-auto mb-8 rounded-[32px] bg-gradient-to-br from-pink-500/20 to-cyan-500/20 flex items-center justify-center">

                <MessageCircle
                  size={42}
                  className="text-cyan-400"
                />

              </div>

              <h2 className="text-4xl font-black mb-5">

                No Discussions Found

              </h2>

              <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed mb-8">

                No futuristic community discussions match your search. Start a new realtime conversation and shape the Nexora ecosystem.

              </p>

              <button

                onClick={() => navigate("/create")}

                className="neon-btn px-8 py-5 rounded-3xl font-bold text-lg"

              >

                Create Discussion

              </button>

            </motion.div>

            :

            posts.map((post,index)=>(

              <motion.div

                key={post._id}

                initial={{ opacity:0, y:20 }}
                animate={{ opacity:1, y:0 }}

                transition={{
                  delay:index * 0.05
                }}

                whileHover={{ y:-4 }}

                className="glass-card rounded-[34px] p-8 cursor-pointer"

              >

                <div className="flex items-start justify-between gap-6">

                  <div className="flex-1">

                    {/* CATEGORY */}

                    <div className="flex items-center gap-4 mb-5">

                      <div className="w-14 h-14 rounded-2xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center">

                        <Flame className="text-pink-400" />

                      </div>

                      <span className="text-cyan-400 uppercase tracking-[4px] text-sm">

                        {post.category}

                      </span>

                    </div>

                    {/* TITLE */}

                    <h2 className="text-3xl xl:text-4xl font-black mb-5 leading-tight">

                      {post.title}

                    </h2>

                    {/* CONTENT */}

                    <p className="text-slate-400 text-lg leading-relaxed mb-7">

                      {post.content}

                    </p>

                    {/* FOOTER */}

                    <div className="flex flex-wrap items-center gap-8 text-slate-400">

                      <div className="flex items-center gap-3">

                        <MessageCircle size={20} />

                        12 Comments

                      </div>

                      <div className="flex items-center gap-3">

                        <Eye size={20} />

                        1.2K Views

                      </div>

                      <div className="text-pink-400 font-medium">

                        By {post.author?.name || "Anonymous"}

                      </div>

                    </div>

                  </div>

                </div>

              </motion.div>

            ))

          }

        </div>

      </div>

    </MainLayout>

  )

}

export default Dashboard