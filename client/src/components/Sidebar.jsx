import { NavLink, useNavigate } from "react-router-dom"

import {
  LayoutDashboard,
  MessageSquare,
  LogOut
} from "lucide-react"

function Sidebar() {

  const navigate = useNavigate()

  const user = JSON.parse(
    localStorage.getItem("nexoraUser")
  )

  const handleLogout = () => {

    localStorage.removeItem("nexoraUser")

    navigate("/")
  }

  const navClass = ({ isActive }) =>

    `group flex items-center gap-4 px-5 py-5 rounded-3xl transition-all duration-300 ${
      isActive
        ? "bg-gradient-to-r from-pink-500/15 to-cyan-500/15 border border-cyan-500/20 shadow-[0_0_35px_rgba(76,201,240,0.12)]"
        : "hover:bg-white/5 border border-transparent"
    }`

  return (

    <div className="w-[300px] border-r border-white/5 p-7 flex flex-col justify-between">

      {/* TOP */}

      <div>

        {/* LOGO */}

        <div className="flex items-center gap-5 mb-14">

          <div className="w-18 h-18 rounded-[28px] bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 flex items-center justify-center shadow-[0_0_45px_rgba(255,46,166,0.28)]">

            <MessageSquare size={32} />

          </div>

          <div>

            <h1 className="text-5xl font-black neon-text">

              Nexora

            </h1>

            <p className="text-slate-500 text-sm mt-2 tracking-[3px] uppercase">

              Realtime Community

            </p>

          </div>

        </div>

        {/* NAVIGATION */}

        <div className="space-y-5">

          <NavLink
            to="/dashboard"
            className={navClass}
          >

            <LayoutDashboard
              size={24}
              className="text-pink-400"
            />

            <div>

              <p className="font-bold text-lg">

                Dashboard

              </p>

              <p className="text-slate-500 text-sm">

                Community Overview

              </p>

            </div>

          </NavLink>

          <NavLink
            to="/chat"
            className={navClass}
          >

            <MessageSquare
              size={24}
              className="text-cyan-400"
            />

            <div>

              <p className="font-bold text-lg">

                Realtime Chat

              </p>

              <p className="text-slate-500 text-sm">

                Live Conversations

              </p>

            </div>

          </NavLink>

        </div>

      </div>

      {/* USER */}

      <div className="glass-card rounded-[32px] p-6">

        <div className="flex items-center gap-4 mb-6">

          <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-pink-500 to-cyan-500 flex items-center justify-center text-2xl font-black">

            {user?.name?.charAt(0)}

          </div>

          <div>

            <h3 className="text-xl font-bold">

              {user?.name}

            </h3>

            <p className="text-slate-400">

              Premium Member

            </p>

          </div>

        </div>

        <button

          onClick={handleLogout}

          className="w-full py-4 rounded-3xl bg-pink-500/10 border border-pink-500/20 text-pink-400 font-semibold flex items-center justify-center gap-3 hover:bg-pink-500/20 transition-all"

        >

          <LogOut size={18} />

          Logout

        </button>

      </div>

    </div>

  )

}

export default Sidebar