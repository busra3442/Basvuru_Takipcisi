const express = require('express');
const {
  list,
  getOne,
  create,
  update,
  remove,
} = require('../controllers/applicationController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth); // bu dosyadaki tüm endpoint'ler giriş gerektirir

router.get('/', list);
router.get('/:id', getOne);
router.post('/', create);
router.put('/:id', update);
router.delete('/:id', remove);

module.exports = router;