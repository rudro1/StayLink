// import React from 'react';
// import bannervideo from '../assets/bannervideo.mp4'
// const Banner = () => {
//     return (
//         <div>


//     <section className="relative h-[90vh] w-full overflow-hidden flex items-center justify-center">
//       {/* Background Video */}
//       <video
//         className="absolute top-0 left-0 w-full h-full object-cover"
//         src={bannervideo}
//         autoPlay
//         loop
//         muted
//         playsInline
//       ></video>

//       {/* Gradient Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-transparent"></div>

//       {/* Content */}
//       <div className="relative text-center text-white z-10 px-6">
//         <h1 className="text-5xl md:text-6xl font-bold mb-4">
//           Discover Comfort. Wherever You Go.
//         </h1>
//         <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
//           From cozy retreats to grand resorts — find your perfect stay with StayLink.
//         </p>
//         <div className="flex justify-center gap-4">
//           <button className="btn btn-primary">Book Now</button>
//           <button className="btn btn-outline text-white border-white hover:bg-white hover:text-black">
//             Explore Destinations
//           </button>
//         </div>
//       </div>
//     </section>




//         </div>
//     );
// };

// export default Banner;

import React from 'react';
import bannervideo from '../assets/bannervideo.mp4'
import { Link } from 'react-router';
const Banner = () => {
    return (
  <div className=' w-full  bg-base-100 h-full md:h-[90vh]  flex flex-col items-center'>

      <div className='relative w-full flex items-center h-[70vh]  justify-center  '>
            <video className='absolute w-full top-0 left-0 h-[70vh] object-cover' src={bannervideo}
            loop
            muted
            autoPlay
            ></video>
            <div></div>
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-transparent"></div>
          <div className='absolute  flex flex-col justify-center items-center  gap-4  p-5 '>
              <h1 className='text-white text-5xl md:text-6xl font-bold'>Find Your Perfect Stay</h1>
            <p className='text-white text-lg md:text-xl'>   Book luxury hotels, cozy rooms, and unforgettable experiences — all in one place.</p>
            <div className='space-x-4'>
 <Link to={'/HotelLayout'} className="btn btn-primary text-base-100">Explore Rooms</Link>
          <Link to={'/HotelLayout'} className="btn btn-secondary ">Book Now</Link>
            </div>
          </div>



        </div>
<div className="  card bg-base-100 w-full  md:w-9/12 mx-auto shrink-0 shadow-2xl">
      <div className="card-body  ">
        <form className="fieldset w-full">
<div className='grid  grid-cols-2 gap-4'>
<div className='col-span-1'>
      <br />  <input type="text" className="input w-full" placeholder="Where Are You Staying ?" list="browsers" />
<datalist  id="location">
  <option value="Dhaka"></option>
  <option value="Rajshahi"></option>
  <option value="Chitagong"></option>
  <option value="Shylet"></option>
  <option value="Bandarban"></option>
</datalist>
</div>
<div className='col-span-1 '>
<br />
<input type="text" className=" input w-full" placeholder="How Many room Needed ?"></input>

</div>
</div>

          <button className="  bg-secondary btn btn-primary mt-4">Search Hotels</button>
        </form>


      </div>
    </div>
  </div>
    );
};

export default Banner;