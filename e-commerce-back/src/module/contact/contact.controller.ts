import { Router } from "express";

import { contactFormRateLimiter } from "../../common/utils/rateLimit.js";
import { validateInput } from "../../common/utils/validate.js";

import { submitContactForm } from "./contact.service.js";
import { contactFormValidate } from "./contact.validate.js";

const router = Router();

router.post(
  "/",
  contactFormRateLimiter,
  validateInput(contactFormValidate),
  submitContactForm,
);

export default router;
