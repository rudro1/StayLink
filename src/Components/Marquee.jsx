import React, { useEffect, useState } from 'react';
import FastMarquee from 'react-fast-marquee';
const Marquee = () => {
    const [stores,setdata]=useState([]);
 useEffect(()=>{
    fetch('/Hotels.json')
    .then(res=>res.json())
    .then(data=>setdata(data));
 })
    //   const hotels = [
    // {names:"The Grand Horizon"},
    // {names:"Sunset Paradise Resort"},
    // {names:"Royal Stay Inn"},
    // {names:"Oceanview Retreat"},
    // {names:"CityLight Suites"},
    // {names:"Mountain Edge Hotel"},
    // {names:"The Sapphire Bay"},
    // {names:"StayLink Exclusive Villa"},
   
    
// console.log(stores)
// const names=[];
// hotels.map(hotels=> names.push(hotels.names) )
  
    return (
        <div className=' '>
  
   
         <FastMarquee
        speed={80}
     pauseOnHover={true}
        gradient={false}
        className=' h-40  overflow-hidden'
        >
          {
            stores.map((hotel,index)=> <span key={index} className='mx-8 text-lg flex items-center gap-3 font-semibold text-primary'><p className={`border-primary  px-1 w-full text-base-100 py-5  ${index %2 ==0 ? 'border-b-2 rounded-b-xl':' border-t-2 rounded-t-xl'} `}>{hotel.estate_title}</p></span>)
          }
        

        </FastMarquee>
  
        </div>
    );
};

export default Marquee;