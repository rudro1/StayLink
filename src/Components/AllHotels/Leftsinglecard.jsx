import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router';

const Leftsinglecard = ({id}) => {
  const [hotel, setHotel] = useState(null);
 useEffect(() => {
    fetch('/Hotels.json')
      .then(res => res.json())
      .then(data => {
        const found = data.find(h => h.id == id);
        setHotel(found);
      });
  }, [id]);

   if (!hotel) return <p>Loading...</p>;
            return (



      
             <div className="card bg-base-100  w-full  flex flex-col shadow-sm hover:shadow-xl duration-300">
  <figure className=''>
    <img
      src={hotel.image}
      alt="Shoes"
      className='object-cover' />
  </figure>
 <div className="card-body flex  flex-1 overflow-hidden">
 <div className=''>
       <div className="badge float-right  w-[150px] badge-secondary">{hotel.segment_name}</div>
 </div>
    <h2 className="card-title ">
    {hotel.estate_title}      
    </h2>
    <p>{hotel.description}</p>
    <div className="  flex flex-row justify-end flex-wrap gap-2 ">
     {hotel.facilities.map((facality,ID)=>{
      return   <div key={ID} className="badge w-fit badge-ghost">{facality}</div>
    
    })} 

    </div>
   
  </div>
   <div className=''>
                      <NavLink to={`/HotelLayout/book/${id}`} className="btn btn-success w-full  text-white  rounded-b-xl ">CheckOut</NavLink >
    </div>
  </div>

      
            );

};

export default Leftsinglecard;