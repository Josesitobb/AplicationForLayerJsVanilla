import express from 'express';

import{ allUsers, newUser, editUser } from '../controllers/user.controller.js';

const router = express.Router();

router.get('/', allUsers);

router.post('/', newUser);

router.put('/:id', editUser);

// router.delete('/:id',deleterUser);

export default router;