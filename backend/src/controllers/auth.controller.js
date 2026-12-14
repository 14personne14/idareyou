import * as authService from '../services/auth.service.js';

export const login = async (req, res) => {
    const { username, password } = req.body;
    const { token, user } = await authService.login(username, password);

    res.json({
        status: 'OK',
        message: 'Login successful',
        token,
        user,
    });
};

export const me = async (req, res) => {
    const user = await authService.getCurrentUser(req.user.id);

    res.json({ status: 'OK', user });
};
