import NewsletterForm2 from "../form/NewsletterForm2";
import Image from "next/image";

const CtaSection2 = () => {
  return (
    <div className="h2_cta-area py-[3rem]">
      <div className="w-[90vw] m-auto">
        <div className="h2_cta-wrap bg-default pt-[70px] pb-[80px]">
          <div className="flex flex-wrap justify-center">
            <div className="w-full md:w-10/12 lg:w-2/3 xl:w-1/2">
              <div className="h2_cta-content">
                <div className="section-area-2 small-section-area-2 text-center">
                  <span className="section-subtitle">
                    Global learning support
                  </span>
                  <h2 className="section-title mb-30">
                    Are You Ready To Start <br />
                    Your{" "}
                    <span>
                      Course?{" "}
                      <Image
                        width={148}
                        height={8}
                        src="/assets/img/banner/2/line.png"
                        alt="img"
                      />
                    </span>
                  </h2>
                </div>
                <NewsletterForm2 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CtaSection2;
