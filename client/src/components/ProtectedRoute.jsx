import { Navigate } from "react-router-dom"

function ProtectedRoute({ children }) {

  const user = localStorage.getItem(
    "nexoraUser"
  )

  if(!user){

    return <Navigate to="/" />

  }

  return children

}

export default ProtectedRoute