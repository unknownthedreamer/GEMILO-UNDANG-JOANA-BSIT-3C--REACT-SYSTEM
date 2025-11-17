import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './register.css'
import { userAPI } from './utils/api'

function Register() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleLogin = () => {
    navigate('/login')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    const name = e.target.name.value
    const email = e.target.email.value
    const password = e.target.password.value
    const confirmPassword = e.target.confirmPassword.value

    // Validate passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    // Validate password length
    if (password.length < 6) {
      setError('Password must be at least 6 characters long')
      setLoading(false)
      return
    }

    try {
      const response = await userAPI.register(name, email, password)
      
      if (response.success) {
        setSuccess('Account created successfully! Redirecting...')
        
        // Store token and user info
        localStorage.setItem('token', response.token)
        localStorage.setItem('user', JSON.stringify(response.user))
        
        // Small delay to show success message
        setTimeout(() => {
          // Navigate based on role
          if (response.user.role === 'admin') {
            navigate('/admin')
          } else {
            navigate('/user')
          }
        }, 1500)
      }
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="form-wrapper">
        <h1 className="login-title">Register</h1>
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
          <input type="text" name="name" placeholder="Name" required />
          <input type="email" name="email" placeholder="Email" required />
          <input type="password" name="password" placeholder="Password" required minLength={6} />
          <input type="password" name="confirmPassword" placeholder="Confirm Password" required minLength={6} />
          <button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="register-text">
          Already have an account?{' '}
          <button className="register-link" onClick={handleLogin}>
            Login
          </button>
        </p>
      </div>
    </div>
  )
}

export default Register

