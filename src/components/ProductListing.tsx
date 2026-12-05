
"use client";

import { useState } from "react";
import Image from "next/image";

type ProductProps = {
  number: string;
  name: string;
  description: string;
  images: string[];
  features: string[];
};

export default function ProductListing({
  number,
  name,
  description,
  images,
  features,
}: ProductProps) {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <article className="overflow-hidden rounded-3xl border border-[#E7E9DF] bg-white shadow-sm transition duration-300 hover:shadow-lg">

      <div className="grid items-center gap-8 p-5 md:grid-cols-2 md:gap-12 md:p-10">

        {/* LEFT: PRODUCT IMAGE GALLERY */}

        <div className="w-full">

          <div className="relative h-[340px] overflow-hidden rounded-2xl bg-[#F7F7F2] sm:h-[420px] md:h-[480px]">

            <Image
              src={images[activeImage]}
              alt={`${name} product image`}
              fill
              priority={number === "01"}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-5 transition duration-300"
            />

            <div className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold tracking-wider text-[#1F4E37] shadow-sm">
              GOVEDAMRIT HERBALS
            </div>

          </div>

          {/* THUMBNAILS */}

          <div className="mt-5 flex flex-wrap justify-center gap-3">

            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`View image ${index + 1} of ${name}`}
                aria-pressed={activeImage === index}
                className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 bg-[#F7F7F2] transition ${
                  activeImage === index
                    ? "border-[#1F4E37] shadow-md"
                    : "border-[#E7E9DF] hover:border-[#C9A227]"
                }`}
              >
                <Image
                  src={image}
                  alt={`${name} thumbnail ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-contain p-1"
                />
              </button>
            ))}

          </div>

          <p className="mt-3 text-center text-xs text-[#899188]">
            View product images from different angles
          </p>

        </div>

        {/* RIGHT: PRODUCT DETAILS */}

        <div className="flex flex-col justify-center py-3">

          <p className="text-xs font-bold uppercase tracking-[4px] text-[#B18A2B]">
            GOVEDAMRIT COLLECTION / {number}
          </p>

          <p className="mt-6 text-sm font-medium text-[#899188]">
            GoVedAmrit Herbals
          </p>

          <h2 className="mt-2 text-4xl font-bold tracking-tight text-[#1F4E37] md:text-5xl">
            {name}
          </h2>

          <div className="my-6 h-px w-full bg-[#E7E9DF]" />

          <p className="text-base leading-8 text-[#68736E]">
            {description}
          </p>

          <h3 className="mt-8 text-lg font-bold text-[#1F4E37]">
            Product Information
          </h3>

          <div className="mt-4 flex flex-wrap gap-3">

            {features.map((feature) => (
              <span
                key={feature}
                className="rounded-full bg-[#F1F4EC] px-4 py-2 text-sm font-medium text-[#365C43]"
              >
                {feature}
              </span>
            ))}

          </div>

          <div className="mt-9">

            <a
              href={`#contact`}
              className="inline-flex w-full items-center justify-center rounded-full bg-[#1F4E37] px-7 py-4 text-center font-semibold text-white shadow-md transition hover:bg-[#C9A227] hover:text-[#173B2B] sm:w-auto"
            >
              Enquire About {name} →
            </a>

          </div>

          <p className="mt-5 text-xs leading-6 text-[#899188]">
            Contact us for further details about product
            composition, packaging and availability.
          </p>

        </div>

      </div>

    </article>
  );
}
