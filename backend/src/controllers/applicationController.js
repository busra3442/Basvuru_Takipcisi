const db = require('../config/db');

const STATUSES = ['applied', 'interview', 'offer', 'rejected'];

function isValidDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
}

function findOwned(id, userId) {
  return db
    .prepare('SELECT * FROM applications WHERE id = ? AND user_id = ?')
    .get(id, userId);
}

// GET /api/applications?status=interview
exports.list = (req, res) => {
  const { status } = req.query;

  if (status && !STATUSES.includes(status)) {
    return res
      .status(400)
      .json({ error: `Geçersiz durum. Geçerli değerler: ${STATUSES.join(', ')}` });
  }

  let sql = 'SELECT * FROM applications WHERE user_id = ?';
  const params = [req.user.id];

  if (status) {
    sql += ' AND status = ?';
    params.push(status);
  }

  sql += ' ORDER BY applied_date DESC, id DESC';

  res.json(db.prepare(sql).all(...params));
};

// GET /api/applications/:id
exports.getOne = (req, res) => {
  const application = findOwned(Number(req.params.id), req.user.id);
  if (!application) {
    return res.status(404).json({ error: 'Başvuru bulunamadı.' });
  }
  res.json(application);
};

// POST /api/applications
exports.create = (req, res) => {
  const { company, position, status = 'applied', applied_date, note } =
    req.body || {};

  if (typeof company !== 'string' || !company.trim()) {
    return res.status(400).json({ error: 'Şirket adı zorunludur.' });
  }
  if (typeof position !== 'string' || !position.trim()) {
    return res.status(400).json({ error: 'Pozisyon zorunludur.' });
  }
  if (!STATUSES.includes(status)) {
    return res
      .status(400)
      .json({ error: `Geçersiz durum. Geçerli değerler: ${STATUSES.join(', ')}` });
  }

  const date = applied_date || new Date().toISOString().slice(0, 10);
  if (!isValidDate(date)) {
    return res
      .status(400)
      .json({ error: 'Tarih YYYY-AA-GG formatında olmalıdır (örn. 2026-12-02).' });
  }

  const result = db
    .prepare(
      `INSERT INTO applications (user_id, company, position, status, applied_date, note)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(req.user.id, company.trim(), position.trim(), status, date, note || null);

  const created = findOwned(Number(result.lastInsertRowid), req.user.id);
  res.status(201).json(created);
};

// PUT /api/applications/:id (gönderdiğin alanlar güncellenir)
exports.update = (req, res) => {
  const id = Number(req.params.id);
  const existing = findOwned(id, req.user.id);

  if (!existing) {
    return res.status(404).json({ error: 'Başvuru bulunamadı.' });
  }

  const body = req.body || {};
  const company = body.company ?? existing.company;
  const position = body.position ?? existing.position;
  const status = body.status ?? existing.status;
  const applied_date = body.applied_date ?? existing.applied_date;
  const note = body.note !== undefined ? body.note : existing.note;

  if (typeof company !== 'string' || !company.trim()) {
    return res.status(400).json({ error: 'Şirket adı boş olamaz.' });
  }
  if (typeof position !== 'string' || !position.trim()) {
    return res.status(400).json({ error: 'Pozisyon boş olamaz.' });
  }
  if (!STATUSES.includes(status)) {
    return res
      .status(400)
      .json({ error: `Geçersiz durum. Geçerli değerler: ${STATUSES.join(', ')}` });
  }
  if (!isValidDate(applied_date)) {
    return res
      .status(400)
      .json({ error: 'Tarih YYYY-AA-GG formatında olmalıdır.' });
  }

  db.prepare(
    `UPDATE applications
     SET company = ?, position = ?, status = ?, applied_date = ?, note = ?
     WHERE id = ? AND user_id = ?`
  ).run(company.trim(), position.trim(), status, applied_date, note, id, req.user.id);

  res.json(findOwned(id, req.user.id));
};

// DELETE /api/applications/:id
exports.remove = (req, res) => {
  const result = db
    .prepare('DELETE FROM applications WHERE id = ? AND user_id = ?')
    .run(Number(req.params.id), req.user.id);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Başvuru bulunamadı.' });
  }

  res.status(204).send();
};
// GET /api/applications/stats
exports.stats = (req, res) => {
    const rows = db
      .prepare(
        `SELECT status, COUNT(*) AS count
         FROM applications
         WHERE user_id = ?
         GROUP BY status`
      )
      .all(req.user.id);
  
    const byStatus = { applied: 0, interview: 0, offer: 0, rejected: 0 };
    let total = 0;
  
    for (const row of rows) {
      byStatus[row.status] = row.count;
      total += row.count;
    }
  
    res.json({ total, byStatus });
  };