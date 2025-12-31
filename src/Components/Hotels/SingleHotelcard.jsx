import React, { useState } from 'react';
import { NavLink } from 'react-router';

const SingleHotelcard = ({hotel}) => {
    // console.log(hotel);
    const {id,estate_title,segment_name,description,price,location,image,facilities}=hotel;
    const shortthedescription=description.split(" ").filter((value,idx)=> idx<=5&& value);
  console.log(shortthedescription.join("  "));
  const [gettrue,settrue]=useState(false);
  console.log(gettrue,"yes")
    return (
     <NavLink to={'/HotelLayout'}> 
     
     <div className="carousel-item">
   <div onMouseEnter={()=>settrue(true)} onMouseLeave={()=>settrue(false)} className=" card bg-base-100 relative h-fit w-80 group flex flex-col shadow-sm hover:shadow-xl duration-300">
  <figure className={`h-50`}>
    <img
      src={image}
      alt={estate_title}
      className={`object-cover h-full w-full }`} />
  </figure>
  {/* <div className="absolute inset-0 flex flex-col items-center justify-center 
  bg-gradient-to-t from-[#000000b3] via-[#d72050b3] to-transparent 
  opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out rounded-xl backdrop-blur-sm">
  <h2 className="text-white text-xl font-bold text-center drop-shadow-lg px-3">
    {estate_title}
  </h2>
</div> */}
   <div
            className={
              "absolute inset-0 flex flex-col items-center justify-center " +
              "bg-gradient-to-t from-black/75 via-[#d72050]/50 to-transparent " +
              "backdrop-blur-sm rounded-lg transform transition-all duration-400 ease-in-out " +
              (gettrue
                ? "opacity-100 translate-x-0 z-20 pointer-events-auto"
                : "opacity-0 translate-x-4 z-10 pointer-events-none")
            }
          >
              {/* <div className="badge float-right   badge-secondary">{segment_name}</div> */}
            <h2 className="text-white text-lg md:text-xl font-bold text-center drop-shadow-md px-3">
              {estate_title}
            
            </h2>
            <p className="text-gray-200 text-sm mt-2 px-3 text-center">{description}...</p>
            
          </div>
  {/* <div className="card-body flex-1 overflow-hidden">
 <div className=''>
       <div className="badge float-right  w-[150px] badge-secondary">{segment_name}</div>
 </div>
    <h2 className="card-title ">
    {estate_title}      
    </h2>
    <p>{shortthedescription.join(" ")}</p>
    {/* <div className="card-actions justify-end">
     {facilities.map((facality,ID)=>{
      return ID<2 && <div key={ID} className="badge badge-ghost">{facality}</div>
    
    })} 
     
    </div> 
  </div> */}
</div>
  </div>
  </NavLink> 
    );
};

export default SingleHotelcard;