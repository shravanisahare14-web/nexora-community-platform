import {

  BrowserRouter,
  Routes,
  Route

} from "react-router-dom"

import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Chat from "./pages/Chat"
import CreateDiscussion from "./pages/CreateDiscussion"

import ProtectedRoute from "./components/ProtectedRoute"

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* PUBLIC */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* PROTECTED */}

        <Route

          path="/dashboard"

          element={

            <ProtectedRoute>

              <Dashboard />

            </ProtectedRoute>

          }

        />

        <Route

          path="/chat"

          element={

            <ProtectedRoute>

              <Chat />

            </ProtectedRoute>

          }

        />

        <Route

          path="/create"

          element={

            <ProtectedRoute>

              <CreateDiscussion />

            </ProtectedRoute>

          }

        />

      </Routes>

    </BrowserRouter>

  )

}

export default App