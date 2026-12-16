import { env } from '../config/env.js';
import * as challengesRepository from '../repositories/challenges.repository.js';
import { HttpError } from '../utils/HttpError.js';

const DESCRIPTION_RULES = [
    {
        pattern: /\[people\]/g,
        replace: (_matches, context) => `[${context.people[context.nextPerson++].username}]`,
    },
    {
        pattern: /\[(\d+)-(\d+)\]/g,
        replace: (matches) => {
            const min = Number(matches[1]);
            const max = Number(matches[2]);
            if (
                !Number.isSafeInteger(min) ||
                !Number.isSafeInteger(max) ||
                !Number.isSafeInteger(max - min) ||
                min > max
            ) {
                throw new HttpError(500, 'Challenge contains an invalid number range');
            }

            return `[${Math.floor(Math.random() * (max - min + 1)) + min}]`;
        },
    },
];

export const renderDescription = (description, otherUsers) => {
    const peoplePlaceholders = [...description.matchAll(/\[people\]/g)].length;
    if (peoplePlaceholders > otherUsers.length) {
        throw new HttpError(
            422,
            'Not enough other active users to fill all [people] placeholders'
        );
    }

    const people = [...otherUsers];
    for (let index = people.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [people[index], people[randomIndex]] = [people[randomIndex], people[index]];
    }

    const context = { people, nextPerson: 0 };
    return DESCRIPTION_RULES.reduce(
        (result, rule) =>
            result.replace(rule.pattern, (...matches) => rule.replace(matches, context)),
        description
    );
};

export const listChallenges = () => challengesRepository.findAll();

export const listDrawnChallenges = () => challengesRepository.findDrawn();

export const getChallenge = async (id) => {
    const challenge = await challengesRepository.findById(id);

    if (!challenge) {
        throw new HttpError(404, 'Challenge not found');
    }

    return challenge;
};

export const drawChallenge = () =>
    challengesRepository.drawChallenge(env.challengeDrawMode, renderDescription);
