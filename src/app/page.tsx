import ExpertProfiles from "@/components/ExpertProfiles";
import ConditionsSection from "@/components/ConditionsSection";
import Image from "next/image";
import ProductListing from "@/components/ProductListing";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#263C30]">

      {/* ================= NAVBAR ================= */}

      <header className="sticky top-0 z-50 border-b border-[#1F4E37]/10 bg-[#F7F7F2]/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">

          {/* LOGO */}

          <a href="#home" className="flex shrink-0 items-center gap-3">

            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
              <Image
                src="/images/logo.png"
                alt="GoVedAmrit Herbals Logo"
                fill
                priority
                sizes="48px"
                className="object-contain"
              />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-wide text-[#1F4E37]">
                GoVedAmrit
              </h1>

              <p className="text-xs tracking-[3px] text-[#C9A227]">
                HERBALS
              </p>
            </div>

          </a>

          {/* NAVIGATION */}

          <nav className="hidden items-center gap-8 md:flex">

            <a href="#home" className="text-sm font-medium text-[#1F4E37] transition hover:text-[#C9A227]">
              Home
            </a>

            <a
  href="/doctors"
  className="text-sm font-medium text-[#1F4E37] transition hover:text-[#C9A227]"
>
  Doctors
</a>

            <a href="#about" className="text-sm font-medium text-[#1F4E37] transition hover:text-[#C9A227]">
              About Us
            </a>

            <a href="#products" className="text-sm font-medium text-[#1F4E37] transition hover:text-[#C9A227]">
              Products
            </a>

            <a href="#contact" className="text-sm font-medium text-[#1F4E37] transition hover:text-[#C9A227]">
              Contact
            </a>

          </nav>

          <a
            href="#contact"
            className="rounded-full bg-[#1F4E37] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#C9A227] hover:text-[#173B2B]"
          >
            Enquire Now
          </a>

        </div>
      </header>


      {/* ================= HERO SECTION ================= */}

      <section
        id="home"
        className="relative overflow-hidden bg-[#173B2B] text-white"
      >

        <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:px-8">

          {/* HERO TEXT */}

          <div className="relative z-10">

            <p className="mb-6 inline-block rounded-full border border-[#C9A227]/30 bg-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-[3px] text-[#D8BD65]">
              Nature • Tradition • Wellness
            </p>

            <h2 className="max-w-xl text-4xl font-bold leading-tight md:text-6xl">
              Rediscover the

              <span className="mt-2 block text-[#D8BD65]">
                Goodness of Nature
              </span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-white/75">
              Explore the world of GoVedAmrit Herbals,
              inspired by traditional Indian herbal knowledge
              and a thoughtful approach to everyday wellness.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <a
                href="#products"
                className="rounded-full bg-[#C9A227] px-8 py-4 font-semibold text-[#173B2B] shadow-lg transition hover:bg-white"
              >
                Explore Products →
              </a>

              <a
                href="#about"
                className="rounded-full border border-white/40 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#173B2B]"
              >
                Discover Our Brand
              </a>

            </div>

            {/* HERO HIGHLIGHTS */}

            <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/20 pt-7">

              <div>
                <p className="text-sm font-bold text-[#D8BD65]">
                  Nature Inspired
                </p>
                <p className="mt-2 text-xs text-white/60">
                  Herbal wellness
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-[#D8BD65]">
                  Traditional Roots
                </p>
                <p className="mt-2 text-xs text-white/60">
                  Inspired by heritage
                </p>
              </div>

              <div>
                <p className="text-sm font-bold text-[#D8BD65]">
                  Our Collection
                </p>
                <p className="mt-2 text-xs text-white/60">
                  Product information
                </p>
              </div>

            </div>

          </div>


          {/* HERO BRAND VISUAL */}

          <div className="flex items-center justify-center">

            <div className="relative flex h-[320px] w-[320px] items-center justify-center rounded-full border border-[#C9A227]/40 bg-white/5 p-5 md:h-[440px] md:w-[440px]">

              <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-[#F7F7F2] p-8 text-center shadow-2xl">

                <div className="relative h-28 w-28 md:h-36 md:w-36">
                  <Image
                    src="/images/logo.png"
                    alt="GoVedAmrit"
                    fill
                    sizes="144px"
                    className="object-contain"
                  />
                </div>

                <h3 className="mt-4 text-2xl font-bold text-[#1F4E37] md:text-3xl">
                  GoVedAmrit
                </h3>

                <p className="mt-2 text-xs tracking-[6px] text-[#C9A227]">
                  HERBALS
                </p>

                <div className="my-5 h-px w-20 bg-[#C9A227]" />

                <p className="text-sm italic text-[#68736E]">
                  Rooted in Nature, Inspired by Tradition
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= ABOUT SECTION ================= */}

      <section id="about" className="bg-[#F7F7F2] py-24">

        <div className="mx-auto max-w-4xl px-5 text-center">

          <p className="text-sm font-bold uppercase tracking-[4px] text-[#B18A2B]">
            Welcome to GoVedAmrit
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#1F4E37] md:text-4xl">
            Inspired by Nature, Rooted in Tradition
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#68736E]">
            We bring together traditional herbal inspiration
            and thoughtfully presented wellness products.
            Discover our collection and learn more about
            product ingredients, composition and available information.
          </p>

          <div className="mx-auto mt-9 h-1 w-20 rounded-full bg-[#C9A227]" />

        </div>

      </section>


      {/* ================= PRODUCTS SECTION ================= */}

      <section id="products" className="bg-[#F1F2E9] py-24">

        <div className="mx-auto max-w-7xl px-5 md:px-8">

          {/* SECTION HEADING */}

          <div className="mx-auto mb-16 max-w-2xl text-center">

            <p className="text-sm font-bold uppercase tracking-[4px] text-[#B18A2B]">
              Our Collection
            </p>

            <h2 className="mt-5 text-3xl font-bold text-[#1F4E37] md:text-5xl">
              Discover Our Herbal Products
            </h2>

            <p className="mt-5 leading-8 text-[#68736E]">
              Explore the GoVedAmrit Herbals collection.
              View product images, composition and available information.
            </p>

            <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-[#C9A227]" />

          </div>


          {/* PRODUCT 01 - DIAAMRIT */}

          <div className="mb-12">

            <ProductListing
              number="01"
              name="DiaAmrit"
              description="Explore DiaAmrit from GoVedAmrit Herbals. View its product packaging, composition and available product information."
              images={[
                "/images/products/diaamrit/diaamrit-main.jpeg",
                "/images/products/diaamrit/diaamrit-benefits.jpeg",
                "/images/products/diaamrit/diaamrit-composition.jpeg",
              ]}
              features={[
                "Product Information",
                "Composition",
                "Ingredient Details",
              ]}
            />

          </div>


          {/* PRODUCT 02 - PAIN OIL */}

          <div className="mb-12">

            <ProductListing
              number="02"
              name="Pain Oil"
              description="Discover GoVedAmrit Pain Oil. Explore its product packaging, composition and available product information."
              images={[
                "/images/products/pain-oil/pain-oil-main.jpeg",
                "/images/products/pain-oil/pain-oil-benefits.jpeg",
                "/images/products/pain-oil/pain-oil-composition.jpeg",
              ]}
              features={[
                "Product Information",
                "Composition",
                "Usage Information",
              ]}
            />

          </div>


          {/* PRODUCT 03 - OMEGA CAPSULES */}

          <div className="mb-12">

            <ProductListing
              number="03"
              name="Omega Capsules"
              description="Explore GoVedAmrit Omega Capsules featuring sea buckthorn. View product packaging, composition and available product information."
              images={[
                "/images/products/omega/omega-product-single.jpeg",
                "/images/products/omega/omega-product-pair.jpeg",
                "/images/products/omega/omega-benefits.jpeg",
                "/images/products/omega/omega-composition.jpeg",
                "/images/products/omega/omega-capsules.jpeg",
                "/images/products/omega/omega-lifestyle.jpeg",
              ]}
              features={[
                "Sea Buckthorn",
                "Omega 3, 6, 7, 9",
                "Composition Details",
              ]}
            />

          </div>


                    {/* PRODUCT 04 - GUTAMRIT */}

          <div className="mb-12">

            <ProductListing
              number="04"
              name="GutAmrit"
              description="Explore GutAmrit from GoVedAmrit Herbals. View its 30 ml dropper bottle packaging, composition and available product information."
              images={[
                "/images/products/gutamrit/gutamrit-main.jpeg",
                "/images/products/gutamrit/gutamrit-composition.jpeg",
                "/images/products/gutamrit/gutamrit-benefits.jpeg",
              ]}
              features={[
                "Product Information",
                "Composition",
                "Ingredient Details",
              ]}
            />

          </div>


          {/* UPCOMING PRODUCTS */}

          <div className="mt-16 text-center">

            <p className="text-base font-medium text-[#68736E]">
              More products coming soon to the
              GoVedAmrit Herbals collection.
            </p>

          </div>

        </div>

      </section>



<ConditionsSection />


      {/* ================= CONTACT SECTION ================= */}

      <section id="contact" className="bg-[#1F4E37] py-20 text-white">

        <div className="mx-auto max-w-4xl px-5 text-center">

          <p className="text-sm font-bold uppercase tracking-[4px] text-[#D8BD65]">
            Get in Touch
          </p>

          <h2 className="mt-5 text-3xl font-bold md:text-4xl">
            Interested in Our Products?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/75">
            Contact GoVedAmrit Herbals for further details
            about our products, ingredients, composition
            and availability.
          </p>

          <a
            href="mailto:info@govedamrit.com?subject=Product%20Enquiry"
            className="mt-9 inline-flex rounded-full bg-[#C9A227] px-9 py-4 font-bold text-[#173B2B] shadow-lg transition hover:bg-white"
          >
            Contact Us →
          </a>

          <p className="mt-5 text-xs text-white/60">
            Replace the sample email address with your official business email.
          </p>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="bg-[#142F23] py-12 text-white">

        <div className="mx-auto max-w-7xl px-5 text-center">

          <div className="flex items-center justify-center gap-3">

            <div className="relative h-12 w-12 overflow-hidden rounded-full bg-[#F7F7F2]">
              <Image
                src="/images/logo.png"
                alt="GoVedAmrit logo"
                fill
                sizes="48px"
                className="object-contain"
              />
            </div>

            <div className="text-left">
              <h2 className="text-xl font-bold">
                GoVedAmrit
              </h2>

              <p className="text-xs tracking-[4px] text-[#D8BD65]">
                HERBALS
              </p>
            </div>

          </div>

          <p className="mt-5 text-sm text-white/65">
            Nature • Tradition • Wellness
          </p>

          <div className="my-9 border-t border-white/15" />

          <p className="mx-auto max-w-3xl text-xs leading-7 text-white/55">
            Disclaimer: Product information is provided for
            general informational purposes. Herbal products
            are not substitutes for professional medical advice.
            Consult a qualified healthcare professional when needed.
          </p>

          <p className="mt-7 text-xs text-white/45">
            © 2026 GoVedAmrit Herbals. All rights reserved.
          </p>

        </div>

      </footer>

    </main>
  );
}
