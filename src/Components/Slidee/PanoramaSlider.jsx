// import React from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules'; // ✅ New import path
// import 'swiper/css';
// import 'swiper/css/effect-coverflow';
// import 'swiper/css/pagination';

// const PanoramaSlider = ({ images }) => {
//   return (
//     <div className="w-full h-[60vh] overflow-hidden">
//       <Swiper
//         modules={[Autoplay, EffectCoverflow, Pagination]} // ✅ Use modules prop instead of SwiperCore.use
//         effect="coverflow"
//         coverflowEffect={{
//           rotate: 0,
//           stretch: 0,
//           depth: 200,
//           modifier: 1,
//           slideShadows: false,
//         }}
//         grabCursor={true}
//         centeredSlides={true}
//         slidesPerView="auto"
//         spaceBetween={30}
//         loop={true}
//         autoplay={{
//           delay: 3000,
//           disableOnInteraction: false,
//         }}
//         pagination={{ clickable: true }}
//         className="h-full"
//       >
//         {images.map((src, index) => (
//           <SwiperSlide
//             key={index}
//             className="h-full w-auto flex justify-center items-center"
//           >
//             <img
//               src={src}
//               alt={`slide-${index}`}
//               className="object-cover h-full w-auto rounded-xl shadow-lg"
//             />
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default PanoramaSlider;
