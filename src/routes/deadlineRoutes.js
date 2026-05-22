const express = require('express');
const router = express.Router();
const deadlineController = require('../controllers/deadlineController');
const { requireAuth } = require('../middleware/userMiddleware');

// Tất cả route phía dưới đều yêu cầu đăng nhập
router.use(requireAuth);

router.get('/', deadlineController.getAll);
router.get('/create', deadlineController.getCreate);
router.post('/create', deadlineController.postCreate);
router.get('/edit/:id', deadlineController.getEdit);
router.put('/edit/:id', deadlineController.putEdit);
router.delete('/delete/:id', deadlineController.delete);

module.exports = router;