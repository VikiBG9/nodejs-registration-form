const crypto = require("crypto");
const { saveCaptcha, findCaptchaByToken, deleteCaptcha, } = require("../repositories/captchaRepository");

async function createCaptchaChallenge() {
    const leftNumber = Math.floor(Math.random() * 10) + 1;
    const rightNumber = Math.floor(Math.random() * 10) + 1;

    const answer = leftNumber + rightNumber;
    const question = `${leftNumber} + ${rightNumber} = ?`;
    const token = crypto.randomBytes(32).toString("hex");

    await saveCaptcha(token, answer);

    return {
        token,
        question,
    };
}

async function validateCaptchaAnswer(token, userAnswer) {
    if (!token) {
        return false;
    }

    const captcha = await findCaptchaByToken(token);

    if (!captcha) {
        return false;
    }

    await deleteCaptcha(token);

    const parsedAnswer = Number.parseInt(userAnswer, 10);

    if (Number.isNaN(parsedAnswer)) {
        return false;
    }

    return parsedAnswer === Number(captcha.answer);
}

module.exports = {
    createCaptchaChallenge,
    validateCaptchaAnswer,
};