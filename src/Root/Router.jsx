import React from 'react';

import HomeLayout from '../Layouts/HomeLayout';
import { createBrowserRouter } from 'react-router';
import About from '../Pages/About';
import Contact from '../Pages/Contact';
import Hotelscard from '../Components/Hotels/Hotelscard';
import HotelLayout from '../Layouts/HotelLayout';
import Rightside from '../Components/AllHotels/Rightside';
import Leftside from '../Components/AllHotels/Leftside';
// import PanoramaSlider from '../Components/Slidee/PanoramaSlider';
const router=createBrowserRouter([
    {
        path:'/',
        element : <HomeLayout></HomeLayout>,
        children:[
        {
            path:"/",
            
            loader:(()=>fetch('/Hotels.json')),
            element: <Hotelscard></Hotelscard>
        }   ,
       


 ]
    },

    {
 path:'/HotelLayout',
element : <HotelLayout></HotelLayout>,
children:[
    {
        path:'/HotelLayout/book/:id',
        element: <Leftside></Leftside>
    }
]
    },

    
{
    path:'/about',
element : <About></About>

        },

           {
path:'/contact',
element : <Contact></Contact>
    },

   

])
export default router;