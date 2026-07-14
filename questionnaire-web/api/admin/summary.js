const { fields, labels, json, isAdmin, getResponses, normalise, summary } = require('../_lib');
module.exports = async (req, res) => {
  if (req.method !== 'GET') return res.status(405).end(); if (!isAdmin(req)) return json(res, 401, { error: 'unauthorised' });
  try { const responses = normalise(await getResponses()); const core = fields.filter(id => /^[BCDE]/.test(id)); return json(res, 200, { count: responses.length, inRelationship: responses.filter(row => row.answers.A5 === '正在恋爱').length, coreCompletion: responses.length ? Math.round(responses.reduce((total, row) => total + core.filter(id => row.answers[id]).length, 0) / (responses.length * core.length) * 100) : 0, latest: responses[0] && responses[0].submittedAt, fields, fieldLabels: labels, responses, summary: summary(responses) }); }
  catch (error) { console.error(error); return json(res, 500, { error: 'unable to load responses' }); }
};
