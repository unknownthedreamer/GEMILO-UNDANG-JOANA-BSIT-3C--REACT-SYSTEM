import { Routes, Route, useNavigate } from 'react-router-dom'
import './App.css'
import Login from './login.jsx'
import Register from './register.jsx'
import User from './user.jsx'
import Admin from './admin.jsx'

function LandingPage() {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    navigate('/login')
  }

  return (
    <div className="landing-page">
      <h1 className="scheduler-title">Scheduler</h1>
      <button className="get-started-btn" onClick={handleGetStarted}>
        Get Started
      </button>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/user/*" element={<User />} />
      <Route path="/admin/*" element={<Admin />} />
    </Routes>
  )
}

export default App
