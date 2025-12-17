import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import { Navigation, Pagination } from "swiper/modules";
//@ts-ignore
import "swiper/css";
//@ts-ignore
import "swiper/css/navigation";
//@ts-ignore
import "swiper/css/pagination";

SwiperCore.use([Navigation]);

const Home = () => {
  const pagination = {
    clickable: true,
    renderBullet: function (index: number, className: string) {
      return '<span class="' + className + '">' + (index + 1) + "</span>";
    },
  };

  return (
    <div className="container">
      <Swiper
        pagination={pagination}
        modules={[Pagination]}
        navigation={{ nextEl: ".arrow-left", prevEl: ".arrow-right" }}
        spaceBetween={"30px"}
        slidesPerView={2}
      >
        <SwiperSlide>
          <img
            src="https://olcha.uz/image/original/sliders/ru/etALz7NufgJ8sFKv7ZZgJJPIbCk3ka6pnDQt5brev1etacWH3Vvfl6Xuxa8Q.png"
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://olcha.uz/image/original/sliders/ru/etALz7NufgJ8sFKv7ZZgJJPIbCk3ka6pnDQt5brev1etacWH3Vvfl6Xuxa8Q.png"
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://olcha.uz/image/original/sliders/ru/etALz7NufgJ8sFKv7ZZgJJPIbCk3ka6pnDQt5brev1etacWH3Vvfl6Xuxa8Q.png"
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://olcha.uz/image/original/sliders/ru/etALz7NufgJ8sFKv7ZZgJJPIbCk3ka6pnDQt5brev1etacWH3Vvfl6Xuxa8Q.png"
            alt=""
          />
        </SwiperSlide>
        <button className="arrow-left arrow">left</button>
        <button className="arrow-right arrow">right</button>
      </Swiper>
    </div>
  );
};

export default Home;
