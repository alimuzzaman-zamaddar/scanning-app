import Signupimg from "../../assets/images/signupimg.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Authslider = () => {
  return (
    <div className="relative w-full">
      <h3 className="font-popins font-semibold text-2xl sm:text-3xl xl:text-[44px] text-white text-center">
        What People Are Saying
      </h3>
      <Swiper
        modules={[Pagination]}
        spaceBetween={20}
        pagination={{
          el: ".custom-swiper-pagination",
          clickable: true,
        }}
        className="mt-10 sm:mt-16"
      >
        {[1, 2, 3].map((_, index) => (
          <SwiperSlide key={index}>
            <div className="p-6 sm:p-8 bg-[#1D4274] rounded-[20px] sm:rounded-[30px]">
              <figure className="w-full flex justify-center">
                <img
                  src={Signupimg}
                  alt="Signup"
                  className="w-[80px] sm:w-[100px] h-auto object-contain"
                />
              </figure>
              <p className="py-6 sm:py-10 font-popins font-medium text-base sm:text-lg lg:text-[20px] text-white text-center sm:text-left">
                “Caring Hearts changed my life! As a busy mom, finding a
                trustworthy nanny was challenging until I found this platform.
                The process was seamless, and my nanny is fantastic! She takes
                care of my two-year-old with so much love and dedication.”
              </p>
              <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end gap-2">
                <h4 className="font-popins text-lg sm:text-xl lg:text-[24px] font-normal text-white">
                  Willian
                </h4>
                <h5 className="font-popins text-sm sm:text-base lg:text-[18px] font-normal text-white">
                  New York
                </h5>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="custom-swiper-pagination flex justify-center mt-6 sm:mt-8 gap-2"></div>
    </div>
  );
};

export default Authslider;
