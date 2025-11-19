import { banners } from "@/lib/constants";
import Image from "next/image";

const PromotionalBanners = () => {
  return (
    <section className=" bg-background">
      <div className="container mx-auto">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-3 lg:grid-cols-4 lg:auto-rows-[minmax(120px,1fr)]">
          {/* Main large banner */}
          <div className="md:col-span-2 lg:col-span-2 lg:row-span-2">
            <div className="relative w-full h-full min-h-[180px] sm:min-h-[220px] md:min-h-[260px] lg:h-[480px] overflow-hidden rounded-lg">
              <Image
                src={banners[0].image}
                alt={banners[0].title}
                fill
                sizes="(min-width:1024px) 50vw, (min-width:768px) 66vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Tall middle banner */}
          <div className="md:row-span-2">
            <div className="relative w-full h-full min-h-[180px] sm:min-h-[220px] md:min-h-[260px] lg:h-full overflow-hidden rounded-lg">
              <Image
                src={banners[1].image}
                alt={banners[1].title}
                fill
                sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Top-right small banner */}
          <div className="col-span-1 h-40">
            <div className="grid grid-cols-2 sm:grid-cols-1 gap-4">
              <div className="">
                <div className="relative w-full h-full min-h-[130px] sm:min-h-[150px] md:min-h-40 overflow-hidden rounded-lg">
                  <Image
                    src={banners[2].image}
                    alt={banners[2].title}
                    fill
                    sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Bottom-right small banner */}
              <div className="">
                <div className="relative w-full h-full min-h-[130px] sm:min-h-[150px] md:min-h-40 overflow-hidden rounded-lg">
                  <Image
                    src={banners[3].image}
                    alt={banners[3].title}
                    fill
                    sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromotionalBanners;
