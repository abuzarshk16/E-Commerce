"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import api from "@/lib/api";
import { Card, CardContent } from "@/components/base/card";
import {
  getLocalizedField,
  getStorefrontImageUrl,
  parseImageURLs,
  useFormatPrice,
} from "@/lib/locale";
import type { Locale } from "@/lib/locale";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

interface Category {
  _id: string;
  en_name: string;
  ar_name?: string;
  fr_name?: string;
  imageURL: string | null;
}

interface Product {
  _id: string;
  en_name: string;
  ar_name?: string;
  fr_name?: string;
  en_description: string;
  ar_description?: string;
  fr_description?: string;
  price: number;
  discount: number | null;
  images?: string[];
  imageURLs?: string;
}

interface HomeBanner {
  _id: string;
  name: string;
  altText?: string | null;
  imageURL: string;
}

export default function Home() {
  const t = useTranslations("home");
  const productsT = useTranslations("products");
  const locale = useLocale() as Locale;
  const formatPrice = useFormatPrice(locale);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [banners, setBanners] = useState<HomeBanner[]>([]);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [productError, setProductError] = useState(false);

  useEffect(() => {
    let active = true;
    const categoryRequest = api
      .get("/category")
      .then((res) => {
        const data = res.data?.data || res.data || [];
        if (active) setCategories(Array.isArray(data) ? data : []);
      })
      .catch(() => {});
    const productRequest = api
      .get("/products/featured?page=1&limit=8")
      .then((res) => {
        const data = res.data?.data;
        const list = data?.products || data;
        if (active) setProducts(Array.isArray(list) ? list : []);
      })
      .catch((error: unknown) => {
        if (active) setProductError(true);
        console.error("Failed to load storefront products:", error);
      });
    const bannerRequest = api
      .get("/banner")
      .then((res) => {
        const data = res.data?.data || res.data || [];
        if (active) setBanners(Array.isArray(data) ? data : []);
      })
      .catch((error: unknown) => {
        console.error("Failed to load homepage banners:", error);
      });

    Promise.all([categoryRequest, productRequest, bannerRequest]).finally(() => {
      if (active) setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (
      banners.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setBannerIndex((current) => (current + 1) % banners.length);
    }, 6000);
    return () => window.clearInterval(intervalId);
  }, [banners.length]);

  const activeBanner = banners.length
    ? banners[bannerIndex % banners.length]
    : null;
  const bannerImage = activeBanner?.imageURL
    ? getStorefrontImageUrl(activeBanner.imageURL)
    : null;
  const heroImage =
    bannerImage || "/504bbe47ea9dbace7fa8c7e8f1858b928464eabe.png";

  return (
    <div className="space-y-20 pb-16">
      <section
        aria-label="Homepage banners"
        aria-roledescription="carousel"
        className="group relative -mx-4 h-[72vh] min-h-[520px] overflow-hidden bg-neutral-200"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={`${heroImage}-${bannerIndex}`}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src={heroImage}
              alt={
                activeBanner?.altText ||
                activeBanner?.name ||
                "Contemporary neutral fashion collection"
              }
              fill
              priority
              sizes="100vw"
              className="object-cover object-center transition-transform duration-[1200ms] group-hover:scale-[1.03]"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent md:bg-gradient-to-l md:from-white/85 md:via-white/30 md:to-transparent" />
        {banners.length > 1 && (
          <div className="absolute right-6 top-6 z-20 flex gap-2">
            <button
              type="button"
              aria-label="Previous banner"
              onClick={() =>
                setBannerIndex(
                  (current) => (current - 1 + banners.length) % banners.length,
                )
              }
              className="flex size-11 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-sm transition hover:bg-white"
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next banner"
              onClick={() =>
                setBannerIndex((current) => (current + 1) % banners.length)
              }
              className="flex size-11 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-sm transition hover:bg-white"
            >
              <ArrowRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        )}
        <div className="absolute inset-0 flex items-end md:items-center">
          <div className="mx-auto flex w-full max-w-7xl justify-end px-6 pb-10 md:px-12 md:pb-0">
            <div className="max-w-lg text-white md:text-neutral-900">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em]">
                Khuyot essentials
              </p>
              <h1 className="max-w-2xl text-5xl font-semibold leading-[0.98] tracking-tight md:text-7xl">
                Redefine style
              </h1>
              <p className="mt-5 max-w-md text-base text-white/90 md:text-lg md:text-neutral-700">
                Discover considered pieces for the modern wardrobe.
              </p>
              <Link
                href="/products"
                className="mt-8 inline-flex min-h-12 items-center justify-center bg-white px-8 text-xs font-bold uppercase tracking-[0.18em] text-black transition-colors hover:bg-neutral-200 md:bg-black md:text-white md:hover:bg-neutral-800"
              >
                {t("shopNow")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <motion.section
        className="mx-auto w-full max-w-7xl px-2"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-50px" }}
        variants={stagger}
      >
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <motion.h2 className="text-2xl font-semibold md:text-3xl" variants={fadeInUp}>
              {t("featured")}
            </motion.h2>
          </div>
          <Link
            href="/products"
            className="shrink-0 border-b border-current pb-1 text-xs font-semibold uppercase tracking-[0.12em] hover:text-muted-foreground"
          >
            {t("viewAll")}
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="aspect-[3/4] bg-muted" />
                <div className="mt-4 h-4 w-3/4 bg-muted" />
                <div className="mt-2 h-4 w-1/3 bg-muted" />
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
            {products.map((product) => {
              const image = parseImageURLs(product)[0];
              const salePrice = product.discount
                ? product.price - (product.price * product.discount) / 100
                : null;
              return (
                <motion.div key={product._id} variants={fadeInUp}>
                  <Link href={`/products/${product._id}`} className="group block">
                    <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                      <Image
                        src={image}
                        alt={getLocalizedField(product, "name", locale)}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {product.discount ? (
                        <span className="absolute left-3 top-3 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
                          -{product.discount}%
                        </span>
                      ) : null}
                      <span className="absolute inset-x-0 bottom-0 translate-y-full bg-black px-4 py-3 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-transform duration-300 group-hover:translate-y-0">
                        View product
                      </span>
                    </div>
                    <h3 className="mt-4 truncate text-sm font-medium md:text-base">
                      {getLocalizedField(product, "name", locale)}
                    </h3>
                    <div className="mt-1 flex items-center gap-2 text-sm">
                      <span className="font-semibold">
                        {formatPrice(salePrice ?? product.price)}
                      </span>
                      {salePrice !== null && (
                        <span className="text-muted-foreground line-through">
                          {formatPrice(product.price)}
                        </span>
                      )}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-muted-foreground">
            {productError
              ? productsT("loadFailed")
              : t("noFeaturedProducts")}
          </p>
        )}
      </motion.section>

      {categories.length > 0 && (
        <motion.section
          className="mx-auto w-full max-w-7xl px-2"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}
        >
          <motion.h2
            className="mb-8 text-center text-2xl font-semibold uppercase tracking-[0.12em] md:text-3xl"
            variants={fadeInUp}
          >
            {t("categories")}
          </motion.h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <motion.div key={cat._id} variants={fadeInUp}>
                <Link href={`/categories/${cat._id}`}>
                  <motion.div
                    className="group"
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Card className="overflow-hidden rounded-none border-0 bg-transparent shadow-none">
                      {cat.imageURL && (
                        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                          <Image
                            src={getStorefrontImageUrl(cat.imageURL)}
                            alt={getLocalizedField(cat, "name", locale)}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                          <h3 className="absolute inset-x-5 bottom-5 text-xl font-semibold text-white md:text-2xl">
                            {getLocalizedField(cat, "name", locale)}
                          </h3>
                        </div>
                      )}
                      {!cat.imageURL && (
                        <CardContent className="border border-border p-5">
                          <h3 className="font-semibold">
                            {getLocalizedField(cat, "name", locale)}
                          </h3>
                        </CardContent>
                      )}
                    </Card>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

    </div>
  );
}
