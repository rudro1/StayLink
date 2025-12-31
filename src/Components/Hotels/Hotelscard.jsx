import React from 'react';
import { NavLink, useLoaderData } from 'react-router';
import SingleHotelcard from './SingleHotelcard';
import HotelLayout from '../../Layouts/HotelLayout';

const Hotelscard = () => {
    const hotels=useLoaderData();
    // console.log(hotels);
    return (
        <div>
           
            <div className='flex flex-col gap-2  md:flex-row justify-between my-2 items-center px-3 md:px-6'>
                <div>
                    <p className='text-accent text-center md:text-left text-sm font-semibold'>Enjoy World-class Stay Experience </p>

                    <p className='text-3xl font-bold'>The Accommodations</p>
                </div>
                <div>
                    <NavLink to={"/HotelLayout"} className='btn btn-secondary text-white'>Discover All Hotels</NavLink>
                </div>
            </div>
      <div className=' w-full'>
             <div className="carousel  carousel-center   max-w-full space-x-4 p-4">
            {hotels.map((hotel,idx)=> <SingleHotelcard key={idx} hotel={hotel} ></SingleHotelcard> )} 

 </div>
      </div>

        </div>
    );
};

export default Hotelscard;