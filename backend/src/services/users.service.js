import { HttpError } from '../utils/HttpError.js';
import * as usersRepository from '../repositories/users.repository.js';

export const listUsers = () => usersRepository.findAll();

export const getUser = async (id) => {
    const user = await usersRepository.findById(id);

    if (!user) {
        throw new HttpError(404, 'User not found');
    }

    return user;
};

export const setUserActive = async (id, isActive, requesterId) => {
    // Prevents an admin from locking themselves out
    if (id === requesterId && !isActive) {
        throw new HttpError(400, 'You cannot deactivate your own account');
    }

    const user = await usersRepository.updateActiveStatus(id, isActive);

    if (!user) {
        throw new HttpError(404, 'User not found');
    }

    return user;
};