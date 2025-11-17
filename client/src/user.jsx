import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import './user.css'
import { eventAPI } from './utils/api'

// Dashboard Component
function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome to Scheduler</h1>
        <button className="logout-btn" onClick={() => navigate('/login')}>
          Logout
        </button>
      </div>
      <div className="dashboard-content">
        <div className="dashboard-card" onClick={() => navigate('/user/calendar')}>
          <h2>View Calendar</h2>
          <p>Browse available dates and schedule your events</p>
        </div>
        <div className="dashboard-card" onClick={() => navigate('/user/events')}>
          <h2>My Scheduled Events</h2>
          <p>View and manage your scheduled events</p>
        </div>
      </div>
    </div>
  )
}

// Calendar Component
function Calendar() {
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState(null)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [bookedDates, setBookedDates] = useState([])

  useEffect(() => {
    // Load approved events (locked dates) from database
    const loadApprovedDates = async () => {
      try {
        const response = await eventAPI.getApprovedEvents()
        if (response.success) {
          setBookedDates(response.approvedDates)
        }
      } catch (error) {
        console.error('Error loading approved dates:', error)
      }
    }
    loadApprovedDates()
  }, [])

  const today = new Date()
  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()

  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const daysInMonth = lastDayOfMonth.getDate()
  const startingDayOfWeek = firstDayOfMonth.getDay()

  const handleDateClick = (date) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`
    // Check if date is in bookedDates array (from database)
    const isBooked = bookedDates.some(bookedDate => bookedDate === dateStr)
    const isPast = new Date(year, month, date) < new Date(today.getFullYear(), today.getMonth(), today.getDate())
    
    if (!isBooked && !isPast) {
      setSelectedDate(dateStr)
      navigate(`/user/schedule?date=${dateStr}`)
    }
  }

  const isDateBooked = (date) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`
    return bookedDates.some(bookedDate => bookedDate === dateStr)
  }

  const isDatePast = (date) => {
    return new Date(year, month, date) < new Date(today.getFullYear(), today.getMonth(), today.getDate())
  }

  const prevMonth = () => {
    setCurrentMonth(new Date(year, month - 1))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(year, month + 1))
  }

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December']
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button className="nav-btn" onClick={prevMonth}>←</button>
        <h2>{monthNames[month]} {year}</h2>
        <button className="nav-btn" onClick={nextMonth}>→</button>
      </div>
      <div className="calendar-grid">
        {dayNames.map(day => (
          <div key={day} className="calendar-day-header">{day}</div>
        ))}
        {Array(startingDayOfWeek).fill(null).map((_, i) => (
          <div key={`empty-${i}`} className="calendar-day empty"></div>
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(date => {
          const isBooked = isDateBooked(date)
          const isPast = isDatePast(date)
          return (
            <div
              key={date}
              className={`calendar-day ${isBooked ? 'booked' : ''} ${isPast ? 'past' : ''} ${!isBooked && !isPast ? 'available' : ''}`}
              onClick={() => handleDateClick(date)}
            >
              {date}
            </div>
          )
        })}
      </div>
      <div className="calendar-legend">
        <div className="legend-item">
          <div className="legend-color available"></div>
          <span>Available</span>
        </div>
        <div className="legend-item">
          <div className="legend-color booked"></div>
          <span>Booked</span>
        </div>
        <div className="legend-item">
          <div className="legend-color past"></div>
          <span>Past</span>
        </div>
      </div>
      <button className="back-btn" onClick={() => navigate('/user')}>
        Back to Dashboard
      </button>
    </div>
  )
}

// Event Schedule Form Component
function EventScheduleForm() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    eventName: '',
    date: '',
    time: '',
    contactInfo: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Get date from URL query params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const dateParam = params.get('date')
    if (dateParam) {
      setFormData(prev => ({ ...prev, date: dateParam }))
    }
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    // Validate form
    if (!formData.eventName || !formData.date || !formData.time || !formData.contactInfo) {
      setError('Please fill in all fields')
      setLoading(false)
      return
    }

    try {
      // Get current user from localStorage
      const user = JSON.parse(localStorage.getItem('user') || '{}')
      if (!user.id) {
        setError('Please login again')
        setLoading(false)
        setTimeout(() => navigate('/login'), 2000)
        return
      }

      // Format time to HH:MM:SS if needed
      let formattedTime = formData.time
      if (formattedTime.length === 5) {
        formattedTime = formattedTime + ':00' // Add seconds if missing
      }

      console.log('Submitting event:', {
        userId: user.id,
        eventName: formData.eventName,
        eventDate: formData.date,
        eventTime: formattedTime,
        contactInfo: formData.contactInfo
      })

      // Save to database via API
      const response = await eventAPI.createEvent(
        user.id,
        formData.eventName,
        formData.date,
        formattedTime,
        formData.contactInfo
      )

      console.log('Event creation response:', response)

      if (response.success) {
        // Mock email confirmation
        console.log('Email confirmation sent to:', formData.contactInfo)
        alert('Event request submitted successfully! You will receive a confirmation email.')
        navigate('/user/events')
      } else {
        setError(response.message || 'Failed to submit event')
        setLoading(false)
      }
    } catch (error) {
      console.error('Error creating event:', error)
      setError(error.message || 'Failed to submit event. Please make sure the server is running.')
      setLoading(false)
    }
  }

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <h1 className="form-title">Schedule Event</h1>
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        <form className="event-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Event Name</label>
            <input
              type="text"
              name="eventName"
              value={formData.eventName}
              onChange={handleChange}
              placeholder="Enter event name"
              required
            />
          </div>
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Time</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Contact Information</label>
            <input
              type="email"
              name="contactInfo"
              value={formData.contactInfo}
              onChange={handleChange}
              placeholder="your.email@example.com"
              required
            />
          </div>
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Submitting...' : 'Submit Event Request'}
          </button>
        </form>
        <button className="back-btn" onClick={() => navigate('/user/calendar')}>
          Back to Calendar
        </button>
      </div>
    </div>
  )
}

// My Scheduled Events Component
function MyScheduledEvents() {
  const navigate = useNavigate()
  const [events, setEvents] = useState([])

  useEffect(() => {
    // Load events from database
    const loadEvents = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user') || '{}')
        if (user.id) {
          const response = await eventAPI.getUserEvents(user.id)
          if (response.success) {
            setEvents(response.events)
          }
        }
      } catch (error) {
        console.error('Error loading events:', error)
      }
    }
    loadEvents()
  }, [])

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return '#ffa500'
      case 'Approved': return '#58bc82'
      case 'Declined': return '#ff4444'
      default: return '#666'
    }
  }

  return (
    <div className="events-container">
      <div className="events-header">
        <h1>My Scheduled Events</h1>
        <button className="back-btn" onClick={() => navigate('/user')}>
          Back to Dashboard
        </button>
      </div>
      <div className="events-list">
        {events.length === 0 ? (
          <div className="no-events">
            <p>You don't have any scheduled events yet.</p>
            <button className="primary-btn" onClick={() => navigate('/user/calendar')}>
              Schedule an Event
            </button>
          </div>
        ) : (
          events.map((event) => (
            <div key={event.id} className="event-card">
              <div className="event-header">
                <h3>{event.event_name}</h3>
                <span 
                  className="status-badge" 
                  style={{ backgroundColor: getStatusColor(event.status) }}
                >
                  {event.status}
                </span>
              </div>
              <div className="event-details">
                <p><strong>Date:</strong> {event.event_date}</p>
                <p><strong>Time:</strong> {event.event_time}</p>
                <p><strong>Contact:</strong> {event.contact_info}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

// Main User Router Component
function User() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/calendar" element={<Calendar />} />
      <Route path="/schedule" element={<EventScheduleForm />} />
      <Route path="/events" element={<MyScheduledEvents />} />
    </Routes>
  )
}

export default User

