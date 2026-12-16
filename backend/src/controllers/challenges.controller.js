import * as challengesService from '../services/challenges.service.js';

export const listAll = async (req, res) => {
    const challenges = await challengesService.listChallenges();

    res.json({ status: 'OK', challenges });
};

export const listDrawn = async (req, res) => {
    const attempts = await challengesService.listDrawnChallenges();

    res.json({ status: 'OK', attempts });
};

export const draw = async (req, res) => {
    const result = await challengesService.drawChallenge();

    res.json({ status: 'OK', ...result });
};

export const getOne = async (req, res) => {
    const challenge = await challengesService.getChallenge(req.params.id);

    res.json({ status: 'OK', challenge });
};
