import React from 'react';
import Navbar from '../Components/Navbar';
import Banner from '../Components/Banner';
import Footer from '../Components/Footer';
import Leftside from '../Components/AllHotels/Leftside';
import Rightside from '../Components/AllHotels/Rightside';
import { Outlet } from 'react-router';
const HotelLayout = () => {
    return (
        <div className='min-h-screen flex flex-col  '>
        <div>
                <Navbar></Navbar>
                
        </div>
     <div className='flex-1 flex flex-col-reverse md:grid grid-cols-3 md:px-10 py-10 gap-5 md:w-11/12 md:mx-auto'>
<div className='bg-base-200 col-span-1 sticky top-0 h-fit z-10'>
<Outlet></Outlet>
</div>
<div className='col-span-2 z-20'>
    <Rightside></Rightside>
</div>
     </div>
           <div> <Footer></Footer></div>
        </div>
    );
};

export default HotelLayout;