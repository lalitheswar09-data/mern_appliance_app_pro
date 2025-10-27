const express = require('express');
const router = express.Router();
const Appliance = require('../models/Appliance');

router.get('/', async (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    const q = {};
    if(start_date || end_date) q.purchase_date = {};
    if(start_date) q.purchase_date.$gte = new Date(start_date);
    if(end_date) q.purchase_date.$lte = new Date(end_date);
    const rows = await Appliance.find(q);
    const total_items = rows.length;
    const total_cost = rows.reduce((s, r) => s + (r.cost || 0), 0);
    const by_make = {}; const by_type = {};
    rows.forEach(r => { by_make[r.make] = (by_make[r.make] || 0) + 1; by_type[r.type] = (by_type[r.type] || 0) + 1; });
    const times = {}; rows.forEach(r => { if(r.purchase_date){ const d=new Date(r.purchase_date); const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-01`; times[key] = (times[key]||0) + (r.cost||0); } });
    const timeseries = Object.keys(times).sort().map(k=>({ purchase_date_parsed: k, total_cost: times[k] }));
    res.json({ summary: { total_items, total_cost, by_make, by_type }, timeseries, rows });
  } catch(err){ res.status(500).send('Server error'); }
});

module.exports = router;