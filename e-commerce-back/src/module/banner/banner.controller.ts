import { Router } from "express";
import { auth } from "../../common/middleware/auth.js";
import { uploadSingle } from "../../common/middleware/multer.js";
import { allowRoles } from "../../common/utils/allowRoles.js";
import { validateInput } from "../../common/utils/validate.js";
import {
  createBannerValidate,
  updateBannerValidate,
} from "./banner.validate.js";
import {
  createBanner,
  getActiveBanners,
  getAllBanners,
  getBannerById,
  softDeleteBanner,
  updateBanner,
} from "./banner.service.js";

const router = Router();

router.post(
  "/admin",
  auth,
  allowRoles("admin", "superAdmin"),
  uploadSingle(10, "image"),
  validateInput(createBannerValidate),
  createBanner,
);
router.put(
  "/admin/:id",
  auth,
  allowRoles("admin", "superAdmin"),
  uploadSingle(10, "image"),
  validateInput(updateBannerValidate),
  updateBanner,
);
router.get(
  "/admin",
  auth,
  allowRoles("admin", "superAdmin"),
  getAllBanners,
);
router.get(
  "/admin/:id",
  auth,
  allowRoles("admin", "superAdmin"),
  getBannerById,
);
router.delete(
  "/admin/:id",
  auth,
  allowRoles("admin", "superAdmin"),
  softDeleteBanner,
);
router.get("/", getActiveBanners);

export default router;
