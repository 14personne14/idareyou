import * as usersService from '../services/users.service.js';

export const list = async (req, res) => {
    const users = await usersService.listUsers();

    res.json({ status: 'OK', users });
};

export const getOne = async (req, res) => {
    const user = await usersService.getUser(req.params.id);

    res.json({ status: 'OK', user });
};

export const updateActive = async (req, res) => {
    const user = await usersService.setUserActive(req.params.id, req.body.is_active, req.user.id);

    res.json({
        status: 'OK',
        message: user.is_active ? 'User activated' : 'User deactivated',
        user,
    });
};