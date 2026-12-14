import bcrypt from 'bcrypt';
import { env } from '../config/env.js';
import { HttpError } from '../utils/HttpError.js';
import { signAccessToken } from '../utils/jwt.js';
import * as usersRepository from '../repositories/users.repository.js';

// Compared against when the user does not exist, so the response time
// is the same whether or not the username is valid (prevents user enumeration)
const DUMMY_HASH = bcrypt.hashSync('dummy-password', env.bcryptRounds);

export const login = async (username, password) => {
    const user = await usersRepository.findByUsername(username);

    const isValidPassword = await bcrypt.compare(password, user?.password_hash ?? DUMMY_HASH);

    if (!user || !isValidPassword) {
        throw new HttpError(401, 'Incorrect username or password');
    }

    if (!user.is_active) {
        throw new HttpError(403, 'Account disabled');
    }

    return {
        token: signAccessToken(user),
        user: { id: user.id, username: user.username, is_admin: user.is_admin },
    };
};

export const getCurrentUser = async (userId) => {
    const user = await usersRepository.findById(userId);

    if (!user) {
        throw new HttpError(404, 'User not found');
    }
    if (!user.is_active) {
        throw new HttpError(403, 'Account disabled');
    }

    return user;
};
