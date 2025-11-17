import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './login.css'
import { userAPI } from './utils/api'

function Login() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleRegister = () => {
    navigate('/register')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    const email = e.target.email.value
    const password = e.target.password.value

    try {
      const response = await userAPI.login(email, password)
      
      if (response.success) {
        setSuccess('Login successful! Redirecting...')
        
        // Store token and user info
        localStorage.setItem('token', response.token)
        localStorage.setItem('user', JSON.stringify(response.user))
        
        // Debug: Log user role
        console.log('User role:', response.user.role)
        console.log('User data:', response.user)
        
        // Small delay to show success message
        setTimeout(() => {
          // Navigate based on role
          if (response.user.role === 'admin') {
            console.log('Redirecting to admin dashboard')
            navigate('/admin')
          } else {
            console.log('Redirecting to user dashboard')
            navigate('/user')
          }
        }, 1000)
      }
    } catch (err) {
      console.error('Login error:', err)
      
      // Provide more helpful error messages
      let errorMessage = err.message || 'Invalid email or password. Please try again.'
      
      if (err.message.includes('Cannot connect to server') || err.message.includes('Failed to fetch')) {
        errorMessage = 'Cannot connect to server. Please make sure the server is running on http://localhost:5000'
      }
      
      setError(errorMessage)
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="form-wrapper">
        <h1 className="login-title">Login</h1>
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        {success && (
          <div className="success-message">
            {success}
          </div>
        )}
        <form className="login-form" onSubmit={handleSubmit}>
          <input type="email" name="email" placeholder="Email" required />
          <input type="password" name="password" placeholder="Password" required />
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="register-text">
          If you don't have an account, click{' '}
          <button className="register-link" onClick={handleRegister}>
            Register
          </button>
        </p>
      </div>
    </div>
  )
}

export default Login