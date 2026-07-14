const { json, insertResponse } = require('./_lib');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  try { const answers = req.body && req.body.answers; if (!answers || !answers.A5) return json(res, 400, { error: 'invalid response' }); await insertResponse(answers); return json(res, 201, { ok: true }); }
  catch (error) { console.error(error); return json(res, 500, { error: 'unable to save response' }); }
};
