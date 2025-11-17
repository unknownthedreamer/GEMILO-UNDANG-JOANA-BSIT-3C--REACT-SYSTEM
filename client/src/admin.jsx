import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import './admin.css';
import { eventAPI } from './utils/api';

/* ===================== DASHBOARD COMPONENT ===================== */
function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    declined: 0,
  });

  useEffect(() => { fetchStats(); }, []);

  const fetchStats = async () => {
    try {
      const res = await eventAPI.getAllEvents();
      if (res.success) {
        const events = res.events;
        setStats({
          total: events.length,
          pending: events.filter(e => e.status === 'Pending').length,
          approved: events.filter(e => e.status === 'Approved').length,
          declined: events.filter(e => e.status === 'Declined').length,
        });
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const cards = [
    { title: 'Total Events', value: stats.total, className: '' },
    { title: 'Pending', value: stats.pending, className: 'pending' },
    { title: 'Approved', value: stats.approved, className: 'approved' },
    { title: 'Declined', value: stats.declined, className: 'declined' },
  ];

  return (
    <div className="admin-dashboard-container">
      <header className="admin-header">
        <h1>Admin Dashboard</h1>
        <button className="logout-btn" onClick={() => navigate('/login')}>Logout</button>
      </header>
      <div className="stats-grid">
        {cards.map((card, i) => (
          <div key={i} className={`stat-card ${card.className}`}>
            <h3>{card.title}</h3>
            <p className="stat-number">{card.value}</p>
          </div>
        ))}
      </div>
      <div className="admin-content">
        <div className="admin-card" onClick={() => navigate('/admin/events')}>
          <h2>View All Scheduled Events</h2>
          <p>Manage and review all event requests</p>
        </div>
        <div className="admin-card" onClick={() => navigate('/admin/calendar')}>
          <h2>Calendar Overview</h2>
          <p>View booked dates in calendar format</p>
        </div>
      </div>
    </div>
  );
}

/* ===================== EVENTS TABLE COMPONENT ===================== */
function AllScheduledEvents() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => { fetchEvents(); }, []);

  const fetchEvents = async () => {
    try {
      const res = await eventAPI.getAllEvents();
      if (res.success) {
        setEvents(res.events.sort((a, b) => new Date(`${a.event_date}T${a.event_time}`) - new Date(`${b.event_date}T${b.event_time}`)));
      }
    } catch (error) {
      console.error(error);
      alert('Failed to load events.');
    }
  };

  const updateEventStatus = async (id, status) => {
    try {
      const event = events.find(e => e.id === id);
      const res = await eventAPI.updateEventStatus(id, status);
      if (res.success) {
        console.log(`Email to ${event.contact_info}: ${status}`);
        alert(`Event ${status.toLowerCase()}! Email notification sent.`);
        fetchEvents();
      }
    } catch (error) {
      console.error(error);
      alert('Action failed.');
    }
  };

  const handleEdit = (event) => navigate(`/admin/edit/${event.id}`, { state: { event } });

  const filtered = filter === 'all' ? events : events.filter(e => e.status.toLowerCase() === filter.toLowerCase());

  const statusColor = (status) => ({
    Pending: '#ffa500',
    Approved: '#58bc82',
    Declined: '#ff4444',
    Cancelled: '#999',
  }[status] || '#666');

  return (
    <div className="admin-events-container">
      <header className="admin-events-header">
        <h1>All Scheduled Events</h1>
        <button className="back-btn" onClick={() => navigate('/admin')}>Back</button>
      </header>

      <div className="filter-buttons">
        {['all', 'pending', 'approved', 'declined'].map(f => (
          <button
            key={f}
            className={filter === f ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="events-table-container">
        <table className="events-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Date</th>
              <th>Time</th>
              <th>Event Name</th>
              <th>Contact</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan="7">No events found</td></tr>
            ) : (
              filtered.map(e => (
                <tr key={e.id}>
                  <td>{e.user_name || e.user_email?.split('@')[0] || 'User'}</td>
                  <td>{e.event_date}</td>
                  <td>{e.event_time}</td>
                  <td>{e.event_name}</td>
                  <td>{e.contact_info}</td>
                  <td><span className="status-badge" style={{ backgroundColor: statusColor(e.status) }}>{e.status}</span></td>
                  <td className="action-buttons">
                    {e.status === 'Pending' && <>
                      <button className="approve-btn" onClick={() => updateEventStatus(e.id, 'Approved')}>Approve</button>
                      <button className="decline-btn" onClick={() => updateEventStatus(e.id, 'Declined')}>Decline</button>
                    </>}
                    {e.status !== 'Cancelled' && <>
                      <button className="edit-btn" onClick={() => handleEdit(e)}>Edit</button>
                      <button className="cancel-btn" onClick={() => updateEventStatus(e.id, 'Cancelled')}>Cancel</button>
                    </>}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ===================== CALENDAR COMPONENT ===================== */
function CalendarOverview() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => { fetchEvents(); }, []);

  const fetchEvents = async () => {
    try {
      const res = await eventAPI.getAllEvents();
      if (res.success) setEvents(res.events);
    } catch (error) { console.error(error); }
  };

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const getEventsForDate = (date) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
    return events.filter(e => e.event_date === dateStr);
  };

  const prevMonth = () => setCurrentMonth(new Date(year, month - 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1));

  const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  const getDayClass = (date) => {
    const evs = getEventsForDate(date);
    if (evs.some(e => e.status === 'Approved')) return 'approved';
    if (evs.some(e => e.status === 'Pending')) return 'pending';
    if (evs.length > 0) return 'has-events';
    return '';
  };

  return (
    <div className="admin-calendar-container">
      <header className="admin-calendar-header">
        <h1>Calendar Overview</h1>
        <button className="back-btn" onClick={() => navigate('/admin')}>Back</button>
      </header>
      <div className="calendar-header">
        <button className="nav-btn" onClick={prevMonth}>←</button>
        <h2>{monthNames[month]} {year}</h2>
        <button className="nav-btn" onClick={nextMonth}>→</button>
      </div>
      <div className="calendar-grid">
        {dayNames.map(d => <div key={d} className="calendar-day-header">{d}</div>)}
        {Array(firstDay).fill(null).map((_, i) => <div key={`empty-${i}`} className="calendar-day empty"></div>)}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(date => {
          const evs = getEventsForDate(date);
          return (
            <div key={date} className={`calendar-day ${getDayClass(date)}`}>
              <div className="date-number">{date}</div>
              {evs.length > 0 && <div className="event-indicator">{evs.length} {evs.length === 1 ? 'event' : 'events'}</div>}
            </div>
          );
        })}
      </div>
      <div className="calendar-legend">
        <div><span className="legend-color approved"></span>Approved</div>
        <div><span className="legend-color pending"></span>Pending</div>
        <div><span className="legend-color has-events"></span>Has Events</div>
      </div>
    </div>
  );
}

/* ===================== EDIT EVENT COMPONENT ===================== */
function EditEvent() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ eventName:'', date:'', time:'', contactInfo:'' });

  useEffect(() => {
    const loadEvent = async () => {
      const eventId = window.location.pathname.split('/').pop();
      try {
        const res = await eventAPI.getEventById(eventId);
        if (res.success && res.event) {
          const e = res.event;
          setFormData({ eventName: e.event_name, date: e.event_date, time: e.event_time, contactInfo: e.contact_info });
        }
      } catch (error) {
        console.error(error);
        alert('Failed to load event.');
        navigate('/admin/events');
      }
    };
    loadEvent();
  }, [navigate]);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const eventId = window.location.pathname.split('/').pop();
    try {
      const res = await eventAPI.updateEvent(eventId, formData.eventName, formData.date, formData.time, formData.contactInfo);
      if (res.success) {
        alert('Event updated!');
        navigate('/admin/events');
      }
    } catch (error) { console.error(error); alert('Update failed.'); }
  };

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <h1>Edit Event</h1>
        <form onSubmit={handleSubmit} className="event-form">
          {['eventName','date','time','contactInfo'].map(field => (
            <div className="form-group" key={field}>
              <label>{field==='eventName'?'Event Name':field==='contactInfo'?'Contact Info':field.charAt(0).toUpperCase()+field.slice(1)}</label>
              <input
                type={field==='contactInfo'?'email':field==='date'?'date':field==='time'?'time':'text'}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                required
              />
            </div>
          ))}
          <button type="submit" className="submit-btn">Update Event</button>
        </form>
        <button className="back-btn" onClick={() => navigate('/admin/events')}>Cancel</button>
      </div>
    </div>
  );
}

/* ===================== MAIN ROUTER ===================== */
function Admin() {
  return (
    <Routes>
      <Route path="/" element={<AdminDashboard />} />
      <Route path="/events" element={<AllScheduledEvents />} />
      <Route path="/calendar" element={<CalendarOverview />} />
      <Route path="/edit/:id" element={<EditEvent />} />
    </Routes>
  );
}

export default Admin;
