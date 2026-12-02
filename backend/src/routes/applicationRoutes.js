const express = require('express');
const {
  list,
  getOne,
  create,
  update,
  remove,
  stats,
} = require('../controllers/applicationController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.get('/stats', stats); // /:id'den ÖNCE olmalı
router.get('/', list);
router.get('/:id', getOne);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;