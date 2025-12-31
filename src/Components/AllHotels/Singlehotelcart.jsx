import React from 'react';
import { NavLink } from 'react-router';

const Singlehotelcart = ({hotel}) => {
        const {id,estate_title,segment_name,description,price,location,image,facilities}=hotel;
    return (
      
              <div>
                       <div className="hero h-full bg-base-200 p-5 w-full">
  <div className=" flex flex-col gap-y-3 md:grid grid-cols-5 gap-5 ">
  <div className='col-span-2'>
      <img
      src={image}
      className="w-full h-full rounded-lg shadow-2xl"
    />
  </div>
    <div className=' col-span-2'>
         <div className=' ml-5 float-right'>
       <div className="badge float-right  MAX-w-[150px] badge-secondary">{price} TK</div>
 </div>
     <div>
         <h1 className="text-2xl font-bold">{estate_title}</h1>
      <p className="py-3">
    {description}
      </p>
     </div>
      
    </div>
   <div className='col-span-1 flex items-center'>
         <NavLink to={`/HotelLayout/book/${id}`} className="btn btn-primary text-base-100">Book Now</NavLink >
    </div>
  </div>
</div>
        </div>
 
    );
};

export default Singlehotelcart;