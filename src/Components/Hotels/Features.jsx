import React, { useEffect, useState } from 'react';
import hotel from '../../assets/Features/hotel.jpg';
import pool from '../../assets/Features/pool.jpg';
import washrrom from '../../assets/Features/washrrom.jpg';
import FeaturesPart from './FeaturesPart';
import { NavLink } from 'react-router';
const Features = () => {
   const [facilities, setFacilities] = useState([]);

  useEffect(() => {
    fetch('/Facalities.json')
      .then(res => res.json())
      .then(data => setFacilities(data));
  }, []);

  console.log(facilities);
  return (
    <div className=" gap-1 px-4 md:px-5 lg:px-5">
      
      {/* Section 1 */}
      <div className="hero  rounded-2xl overflow-hidden my-2">
        <div className="flex flex-col h-full md:flex-row items-center gap-8 p-5 md:p-10">
          <img
            src={hotel}
            className="w-full h-full md:w-1/2 rounded-lg shadow-lg object-cover"
            alt="Hotel"
          />
          <div className="flex flex-col justify-between w-full md:w-1/2 gap-5">
            <div className='flex-1'>
              <p className="text-accent font-semibold mb-2 text-sm md:text-base">
                Discover the Services we offered
              </p>
              <p className="text-xl md:text-5xl font-bold leading-tight">
                All the Essentials for a Cozy and Comfortable Stay
              </p>
              <div className='grid grid-cols-1 md:grid-cols-2 my-5 lg:grid-cols-2 gap-5'>
              { facilities.length>0 && facilities.map((facality,id)=> <FeaturesPart key={id} facality={facality} ></FeaturesPart>)
              
              } 
               
              </div>
            </div>
           {/* <button className="relative overflow-hidden rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500 hover:scale-105 before:absolute before:inset-0 before:bg-gradient-to-r before:from-indigo-500 before:to-blue-500 before:translate-x-[-100%] hover:before:translate-x-0 before:transition-transform before:duration-700">
  Get Started
</button> */}

    <button
  className="relative py-3 overflow-hidden rounded-lg px-6 py-3 font-semibold text-white 
             bg-gradient-to-r from-[#403f3f] via-[#d72050] to-[#403f3f]
             bg-[length:200%_200%] animate-[liquidFlow_6s_ease_infinite] 
             shadow-md hover:scale-105 transition-transform duration-300">
 <br />
</button>


          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div className="hero   rounded-2xl overflow-hidden my-2">
        <div className="flex h-full flex-col md:flex-row-reverse items-center gap-8 p-5 md:p-10">
          <img
            src={pool}
            className="w-full  h-full md:w-1/2 rounded-lg shadow-lg object-cover"
            alt="Pool"
          />
          <div className="flex flex-col justify-between w-full md:w-1/2 gap-5">
            <div className=''>
              <p className="text-accent font-semibold mb-2 text-sm md:text-base">
               Rest by Night, Refresh by Day
              </p>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight">
             Sink into soft beds and dive into blue waters.
              </h1>
            <img
            src={washrrom}
            className="w-full h-[300px] rounded-lg shadow-lg object-cover"
            alt="washroom"
          />
            </div>
          <div>
         <NavLink to={'/HotelLayout'}> <button className="relative w-full overflow-hidden rounded-lg px-6 py-3 font-semibold text-white bg-gradient-to-r from-[#403f3f] to-[#d72050] transition-all duration-500 hover:scale-105 before:absolute before:inset-0 before:bg-gradient-to-r before:from-[#d72050] before:to-[#403f3f] before:translate-x-[-100%] hover:before:translate-x-0 before:transition-transform before:duration-700 before:z-0">
  <span className="relative z-10">Explore More</span>
</button>
</NavLink> 
          </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Features;
