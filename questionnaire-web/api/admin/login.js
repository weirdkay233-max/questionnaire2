const { json, setSession, passwordMatches } = require('../_lib');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  try { if (!passwordMatches(req.body && req.body.password)) return json(res, 401, { error: 'unauthorised' }); setSession(res); return res.status(204).end(); }
  catch (error) { console.error(error); return json(res, 500, { error: 'server configuration error' }); }
};
