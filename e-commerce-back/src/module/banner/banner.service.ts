import { Request, Response } from "express";
import { bannerModel } from "../../database/model/banner.model.js";
import { userModel } from "../../database/model/user.model.js";
import {
  deleteImageByUrl,
  uploadImage,
} from "../../common/utils/uploadImage.js";

export const getActiveBanners = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  try {
    const banners = await bannerModel
      .find({
        isActive: true,
        imageURL: { $exists: true, $nin: [null, ""] },
      })
      .sort({ sortOrder: 1, createdAt: -1 });
    res.status(200).json({ message: "Home banners", data: banners });
  } catch (error: any) {
    console.error("Get active banners error:", error?.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllBanners = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
    const [requestedField, requestedDirection] = String(
      req.query.sort || "sortOrder_asc",
    ).split("_");
    const sortField = ["name", "sortOrder", "createdAt"].includes(requestedField)
      ? requestedField
      : "sortOrder";
    const sortDirection = requestedDirection === "desc" ? -1 : 1;
    const [banners, total] = await Promise.all([
      bannerModel
        .find()
        .sort({ [sortField]: sortDirection, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      bannerModel.countDocuments(),
    ]);
    res.status(200).json({
      message: "Home banners",
      data: { banners, total, page, limit },
    });
  } catch (error: any) {
    console.error("Get banners error:", error?.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getBannerById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const banner = await bannerModel.findById(req.params.id);
    if (!banner) {
      res.status(404).json({ message: "Banner not found" });
      return;
    }
    res.status(200).json({ message: "Home banner", data: banner });
  } catch (error: any) {
    console.error("Get banner error:", error?.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createBanner = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const userId = req.user?._id;
    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const admin = await userModel.findById(userId);
    if (!admin?.email) {
      res.status(404).json({ message: "Admin not found" });
      return;
    }
    if (!req.file) {
      res.status(400).json({ message: "A banner image is required" });
      return;
    }

    let uploaded: Awaited<ReturnType<typeof uploadImage>>;
    try {
      uploaded = await uploadImage(req.file, "banners");
    } catch (error: any) {
      console.error("Banner image upload error:", error?.message);
      res.status(400).json({ message: error?.message || "Image upload failed" });
      return;
    }
    const banner = await bannerModel.create({
      name: req.body.name,
      altText: req.body.altText || null,
      imageURL: uploaded.url,
      sortOrder: Number(req.body.sortOrder) || 0,
      isActive: req.body.isActive !== undefined ? req.body.isActive : true,
      addedByEmail: admin.email,
    });
    res.status(201).json({ message: "Banner created", data: banner });
  } catch (error: any) {
    console.error("Create banner error:", error?.message);
    res.status(500).json({ message: error?.message || "Internal server error" });
  }
};

export const updateBanner = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const banner = await bannerModel.findById(req.params.id);
    if (!banner) {
      res.status(404).json({ message: "Banner not found" });
      return;
    }

    const { name, altText, imageURL, sortOrder, isActive } = req.body;
    if (name !== undefined) banner.name = name;
    if (altText !== undefined) banner.altText = altText || null;
    if (sortOrder !== undefined) banner.sortOrder = Number(sortOrder);
    if (isActive !== undefined) banner.isActive = isActive;

    let replacedImageURL: string | null = null;
    if (req.file) {
      let uploaded: Awaited<ReturnType<typeof uploadImage>>;
      try {
        uploaded = await uploadImage(req.file, "banners");
      } catch (error: any) {
        console.error("Banner image upload error:", error?.message);
        res
          .status(400)
          .json({ message: error?.message || "Image upload failed" });
        return;
      }
      replacedImageURL = banner.imageURL || null;
      banner.imageURL = uploaded.url;
    } else if (imageURL !== undefined && imageURL !== banner.imageURL) {
      replacedImageURL = banner.imageURL || null;
      banner.imageURL = imageURL || null;
    }

    await banner.save();
    if (replacedImageURL) {
      await deleteImageByUrl(replacedImageURL, "banners");
    }
    res.status(200).json({ message: "Banner updated", data: banner });
  } catch (error: any) {
    console.error("Update banner error:", error?.message);
    res.status(500).json({ message: error?.message || "Internal server error" });
  }
};

export const softDeleteBanner = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const banner = await bannerModel.findById(req.params.id);
    if (!banner) {
      res.status(404).json({ message: "Banner not found" });
      return;
    }
    banner.isActive = false;
    await banner.save();
    res.status(200).json({ message: "Banner deactivated" });
  } catch (error: any) {
    console.error("Deactivate banner error:", error?.message);
    res.status(500).json({ message: "Internal server error" });
  }
};
