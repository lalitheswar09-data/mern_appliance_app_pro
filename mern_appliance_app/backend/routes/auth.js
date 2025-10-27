const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    let user = await User.findOne({ username }); if(user) return res.status(400).json({ error: 'User already exists' });
    const salt = await bcrypt.genSalt(10); const hashed = await bcrypt.hash(password, salt);
    user = new User({ username, password: hashed }); await user.save(); res.json({ ok: true });
  } catch(err) { res.status(500).send('Server error'); }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if(!user) return res.status(400).json({ error: 'Invalid credentials' });
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({ error: 'Invalid credentials' });
    const payload = { user: { id: user.id, username: user.username } };
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'your_jwt_secret', { expiresIn: '8h' });
    res.json({ token, username: user.username });
  } catch(err){ res.status(500).send('Server error'); }
});

module.exports = router;