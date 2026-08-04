import Image from "next/image";
import Link from "next/link";

const FreeQuranSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#f5f9ff] py-20 lg:py-28">
      <div className="relative mx-auto grid w-full max-w-[1320px] items-center gap-10 px-3 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div className="order-2 lg:order-1">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-blue-600">
            Free Quran learning
          </p>
          <h2 className="mt-5 max-w-xl text-lg font-bold leading-[1.08] text-slate-900 sm:text-5xl">
            Help your child grow with the light of Quran.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            One-to-one online lessons with caring, qualified teachers—planned
            around your family and your child&apos;s pace.
          </p>
          <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-3">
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
          <Link
            href="/contact"
            className="mt-9 inline-flex w-fit items-center rounded-full bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Book a free lesson <span className="ml-3">↗</span>
          </Link>
        </div>
        <div className="relative order-1 min-h-[360px] overflow-hidden rounded-3xl lg:order-2 lg:min-h-[500px]">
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
