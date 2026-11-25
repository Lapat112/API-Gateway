import { rateLimit } from "express-rate-limit";

/* For gateway */
export const RateLimit = rateLimit({
    windowMs: 2 * 60 * 1000, // 15 นาที

    max: 20, // จำกัด 100 Requests ต่อ IP

    standardHeaders: "draft-8",

    legacyHeaders: false,

    message: {
        status: 429,
        message: "Too many requests. Please try again later."
    }
});




/* For login  */
const loginLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many login attempts. Please try again later.",
    },
});