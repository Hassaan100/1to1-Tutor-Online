import { homeTwoCategories } from "@/data";
import Image from "next/image";

const CategorySection2 = () => {
  return (
    <section className="h2_category-area">
      <div className=" w-[90vw] m-auto">
        <div className="flex flex-wrap">
          <div className="w-full">
            <div className="section-area-2 small-section-area-2 text-center">
              <span className="section-subtitle">Explore learning</span>
              <h2 className="section-title mb-15">
                Explore{" "}
                <span>
                  Our Subjects{" "}
                  <Image
                    width={196}
                    height={10}
                    src="/assets/img/banner/2/line.png"
                    alt="img"
                  />
                </span>
              </h2>
              <p className="h2_category-intro">
                Master every subject with expert one-to-one Tutor Onlines
                dedicated to your academic success.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap">
          {homeTwoCategories.map((category) => (
            <div className="w-full px-3 md:w-1/2 lg:w-1/3" key={category.id}>
              <div className="h2_category-item mb-30">
                <div className="h2_category-img">
                  <Image
                    width={90}
                    height={82}
                    src={category.image}
                    alt={category.title}
                  />
                </div>
                <div className="h2_category-content">
                  <h5>{category.title}</h5>
                  <p>{category.items} Items</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection2;
