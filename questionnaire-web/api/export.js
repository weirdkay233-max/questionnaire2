const { isAdmin, getResponses, normalise, workbook } = require('./_lib');
module.exports = async (req, res) => {
  if (req.method !== 'GET') return res.status(405).end(); if (!isAdmin(req)) return res.status(401).json({ error: 'unauthorised' });
  try { const file = workbook(normalise(await getResponses())); res.setHeader('Cache-Control', 'no-store'); res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'); res.setHeader('Content-Disposition', 'attachment; filename="questionnaire-export.xlsx"'); return res.status(200).send(file); }
  catch (error) { console.error(error); return res.status(500).json({ error: 'unable to export' }); }
};
