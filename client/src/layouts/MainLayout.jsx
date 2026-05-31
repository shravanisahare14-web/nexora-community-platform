import { motion } from "framer-motion"

import Sidebar from "../components/Sidebar"

function MainLayout({ children }) {

  return (

    <div className="min-h-screen cyber-bg flex text-white overflow-hidden">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN CONTENT */}

      <motion.div

        initial={{
          opacity:0,
          y:20
        }}

        animate={{
          opacity:1,
          y:0
        }}

        transition={{
          duration:0.45,
          ease:"easeOut"
        }}

        className="flex-1 overflow-y-auto relative"

      >

        {/* TOP GRADIENT */}

        <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-pink-500/5 via-cyan-500/5 to-transparent pointer-events-none"></div>

        {/* CONTENT */}

        <div className="relative z-10">

          {children}

        </div>

      </motion.div>

    </div>

  )

}

export default MainLayout