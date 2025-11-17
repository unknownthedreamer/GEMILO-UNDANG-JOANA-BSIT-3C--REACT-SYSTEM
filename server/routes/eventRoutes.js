const express = require('express');
const router = express.Router();
const { pool } = require('../config/database');

// Test endpoint
router.get('/test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Events route is working!' 
  });
});

// Get all events (admin)
router.get('/all', async (req, res) => {
  try {
    const [events] = await pool.query(`
      SELECT 
        e.*,
        u.name as user_name,
        u.email as user_email
      FROM events e
      LEFT JOIN users u ON e.user_id = u.id
      ORDER BY e.event_date DESC, e.event_time DESC
    `);

    res.json({
      success: true,
      events
    });
  } catch (error) {
    console.error('Get all events error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error fetching events' 
    });
  }
});

// Get events by user ID
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const [events] = await pool.query(
      'SELECT * FROM events WHERE user_id = ? ORDER BY event_date DESC, event_time DESC',
      [userId]
    );

    res.json({
      success: true,
      events
    });
  } catch (error) {
    console.error('Get user events error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error fetching user events' 
    });
  }
});

// Get approved events (for calendar availability check)
router.get('/approved', async (req, res) => {
  try {
    const [events] = await pool.query(
      'SELECT event_date FROM events WHERE status = "Approved"',
      []
    );

    const approvedDates = events.map(e => e.event_date);
    
    res.json({
      success: true,
      approvedDates
    });
  } catch (error) {
    console.error('Get approved events error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error fetching approved events' 
    });
  }
});

// Create new event
router.post('/create', async (req, res) => {
  try {
    console.log('📥 Received event creation request:', req.body);
    const { userId, eventName, eventDate, eventTime, contactInfo } = req.body;

    // Validate input
    if (!userId || !eventName || !eventDate || !eventTime || !contactInfo) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide all required fields' 
      });
    }

    // Check if date is already approved (locked)
    const [approvedEvents] = await pool.query(
      'SELECT id FROM events WHERE event_date = ? AND status = "Approved"',
      [eventDate]
    );

    if (approvedEvents.length > 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'This date is no longer available. Please select another date.' 
      });
    }

    // Insert new event
    const [result] = await pool.query(
      'INSERT INTO events (user_id, event_name, event_date, event_time, contact_info, status) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, eventName, eventDate, eventTime, contactInfo, 'Pending']
    );

    // Get the created event with user info
    const [newEvent] = await pool.query(`
      SELECT 
        e.*,
        u.name as user_name,
        u.email as user_email
      FROM events e
      LEFT JOIN users u ON e.user_id = u.id
      WHERE e.id = ?
    `, [result.insertId]);

    res.status(201).json({
      success: true,
      message: 'Event request submitted successfully',
      event: newEvent[0]
    });
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error creating event' 
    });
  }
});

// Update event status (approve/decline/cancel)
router.put('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['Pending', 'Approved', 'Declined', 'Cancelled'].includes(status)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid status' 
      });
    }

    // Update event status
    await pool.query(
      'UPDATE events SET status = ? WHERE id = ?',
      [status, id]
    );

    // Get updated event
    const [events] = await pool.query(`
      SELECT 
        e.*,
        u.name as user_name,
        u.email as user_email
      FROM events e
      LEFT JOIN users u ON e.user_id = u.id
      WHERE e.id = ?
    `, [id]);

    res.json({
      success: true,
      message: `Event ${status.toLowerCase()} successfully`,
      event: events[0]
    });
  } catch (error) {
    console.error('Update event status error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error updating event status' 
    });
  }
});

// Update event details
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { eventName, eventDate, eventTime, contactInfo } = req.body;

    // Update event
    await pool.query(
      'UPDATE events SET event_name = ?, event_date = ?, event_time = ?, contact_info = ? WHERE id = ?',
      [eventName, eventDate, eventTime, contactInfo, id]
    );

    // Get updated event
    const [events] = await pool.query(`
      SELECT 
        e.*,
        u.name as user_name,
        u.email as user_email
      FROM events e
      LEFT JOIN users u ON e.user_id = u.id
      WHERE e.id = ?
    `, [id]);

    res.json({
      success: true,
      message: 'Event updated successfully',
      event: events[0]
    });
  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error updating event' 
    });
  }
});

// Get event by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [events] = await pool.query(`
      SELECT 
        e.*,
        u.name as user_name,
        u.email as user_email
      FROM events e
      LEFT JOIN users u ON e.user_id = u.id
      WHERE e.id = ?
    `, [id]);

    if (events.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Event not found' 
      });
    }

    res.json({
      success: true,
      event: events[0]
    });
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error fetching event' 
    });
  }
});

module.exports = router;

