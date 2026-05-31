import { Bell } from "lucide-react"

function NotificationToast() {

  const notifications = 3

  return (

    <button

      className="relative w-16 h-16 rounded-3xl bg-[#0f0b1d]/90 backdrop-blur-xl border border-cyan-500/20 flex items-center justify-center shadow-[0_0_35px_rgba(76,201,240,0.18)] hover:scale-105 transition-all duration-300"

    >

      {/* ICON */}

      <Bell
        size={28}
        className="text-cyan-400"
      />

      {/* COUNT */}

      <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-pink-500 flex items-center justify-center text-xs font-black shadow-[0_0_20px_rgba(255,46,166,0.5)]">

        {notifications}

      </div>

    </button>

  )

}

export default NotificationToast