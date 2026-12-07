import rateLimit, {
  ipKeyGenerator,
  type ValueDeterminingMiddleware,
} from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";

import { env } from "../../../config/env.service.js";
import { getClient } from "../../database/redis.connection.js";

interface RateLimitPolicy {
  name: string;
  windowMs: number;
  limit: number;
  message: string;
  skipSuccessfulRequests?: boolean;
  keyGenerator?: ValueDeterminingMiddleware<string>;
}

const createStore = (name: string) =>
  env.REDIS_URL
    ? new RedisStore({
        prefix: `rate-limit:${name}:`,
        sendCommand: (...args: string[]) =>
          getClient().then((client) => client.sendCommand(args)),
      })
    : undefined;

const createRateLimiter = ({
  name,
  windowMs,
  limit,
  message,
  skipSuccessfulRequests = false,
  keyGenerator,
}: RateLimitPolicy) =>
  rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message },
    skipSuccessfulRequests,
    passOnStoreError: false,
    ...(keyGenerator ? { keyGenerator } : {}),
    store: createStore(name),
  });

export const loginRateLimiter = createRateLimiter({
  name: "login",
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  message: "Too many failed login attempts. Try again in 15 minutes.",
});

export const signupRateLimiter = createRateLimiter({
  name: "signup",
  windowMs: 60 * 60 * 1000,
  limit: 5,
  message: "Too many signup attempts. Try again in an hour.",
});

export const googleLoginRateLimiter = createRateLimiter({
  name: "google-login",
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: "Too many login attempts. Try again in 15 minutes.",
});

export const googleSignupRateLimiter = createRateLimiter({
  name: "google-signup",
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: "Too many signup attempts. Try again in 15 minutes.",
});

export const passwordResetRequestRateLimiter = createRateLimiter({
  name: "password-reset-request",
  windowMs: 15 * 60 * 1000,
  limit: 3,
  message: "Too many password reset requests. Try again in 15 minutes.",
});

export const verificationEmailRateLimiter = createRateLimiter({
  name: "verification-email",
  windowMs: 15 * 60 * 1000,
  limit: 3,
  message: "Too many verification email requests. Try again in 15 minutes.",
});

export const passwordResetRateLimiter = createRateLimiter({
  name: "password-reset",
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: "Too many password reset attempts. Try again in 15 minutes.",
});

export const tokenRefreshRateLimiter = createRateLimiter({
  name: "token-refresh",
  windowMs: 15 * 60 * 1000,
  limit: 30,
  message: "Too many token refresh requests. Try again later.",
});

export const orderCreationRateLimiter = createRateLimiter({
  name: "order-creation",
  windowMs: 60 * 1000,
  limit: 5,
  message: "Too many order attempts. Try again in a minute.",
  keyGenerator: (req) =>
    req.user?._id
      ? `user:${req.user._id}`
      : `ip:${ipKeyGenerator(
          req.ip ?? req.socket.remoteAddress ?? "unknown",
        )}`,
});

export const contactFormRateLimiter = createRateLimiter({
  name: "contact-form",
  windowMs: 60 * 60 * 1000,
  limit: 5,
  message: "Too many messages sent. Try again in an hour.",
});
