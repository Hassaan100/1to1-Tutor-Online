"use client";
import Image from "next/image";

const FreeQuranSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#f5f9ff] py-20 lg:py-28">
      <div className="relative mx-auto grid w-[90vw] max-w-[1320px] items-center gap-15! px-3 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div className="order-2 lg:order-1 flex flex-col gap-2 ">
          <div className="section-area-2 small-section-area-2 text-left  ">
            <h2 className="section-title mb-15">
              Help your child grow with the
              <span>
                Light of Quran
                <Image
                  width={196}
                  height={10}
                  src="/assets/img/banner/2/line.png"
                  alt="img"
                />
              </span>
            </h2>
          </div>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            One-to-one online lessons with caring, qualified teachers—planned
            around your family and your child&apos;s pace.
          </p>
          <div className=" grid max-w-xl gap-3 sm:grid-cols-3">
            {[
              "Qualified teachers",
              "Flexible timings",
              "Personal attention",
            ].map((item) => (
              <div
                key={item}
                className="border-l-2 border-blue-500 pl-3 text-sm font-semibold text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-quran-popup"))}
            className="theme-btn theme-btn-big mt-9 inline-flex w-fit items-center mt-4"
          >
            Book a free lesson <span className="ml-3">↗</span>
          </button>
        </div>
        <div className="relative order-1 min-h-[2000px] overflow-hidden rounded-3xl lg:order-2 lg:min-h-[370px]">
          <Image
            src="/assets/img/quran-learning-new.png"
            alt="Online Quran learning"
            fill
            className="object-cover object-[77%_30%]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
};

export default FreeQuranSection;
