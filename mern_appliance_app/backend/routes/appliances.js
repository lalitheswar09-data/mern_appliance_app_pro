const express = require('express');
const router = express.Router();
const Appliance = require('../models/Appliance');
const auth = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const { make, type, start_date, end_date, min_cost, max_cost } = req.query;
    const q = {};
    if(make) q.make = { $regex: make, $options: 'i' };
    if(type) q.type = { $regex: type, $options: 'i' };
    if(start_date || end_date) q.purchase_date = {};
    if(start_date) q.purchase_date.$gte = new Date(start_date);
    if(end_date) q.purchase_date.$lte = new Date(end_date);
    if(min_cost || max_cost) { q.cost = {}; if(min_cost) q.cost.$gte = Number(min_cost); if(max_cost) q.cost.$lte = Number(max_cost); }
    const rows = await Appliance.find(q).sort({ purchase_date: -1 });
    res.json(rows);
  } catch(err) { res.status(500).send('Server error'); }
});

router.post('/', auth, async (req, res) => {
  try {
    const data = req.body; const existing = await Appliance.findOne({ serial: data.serial });
    if(existing) return res.status(400).json({ error: 'Serial already exists' });
    const a = new Appliance(data); await a.save(); res.status(201).json(a);
  } catch(err){ res.status(500).send('Server error'); }
});

router.put('/:id', auth, async (req, res) => {
  try { const update = req.body; const a = await Appliance.findByIdAndUpdate(req.params.id, update, { new: true }); if(!a) return res.status(404).json({ error: 'Not found' }); res.json(a); } catch(err){ res.status(500).send('Server error'); }
});

router.delete('/:id', auth, async (req, res) => {
  try { const a = await Appliance.findByIdAndDelete(req.params.id); if(!a) return res.status(404).json({ error: 'Not found' }); res.json({ ok: true }); } catch(err){ res.status(500).send('Server error'); }
});

module.exports = router;