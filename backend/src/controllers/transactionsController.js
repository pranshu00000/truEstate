const service = require('../services/transactionsService');

async function getTransactions(req, res) {
  try {
    const result = await service.queryTransactions(req.query);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

module.exports = { getTransactions };
