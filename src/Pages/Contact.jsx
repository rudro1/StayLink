import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
// import Features from '../Components/Hotels/Features';
import LocationMap from '../Components/LocationMap.JSX';
import Bannerprompt from '../Components/Bannerprompt';
const Contact = () => {
    return (
        <div className='min-h-screen flex flex-col'>

            <header>
                <nav>
<Navbar></Navbar>
                </nav>
                {/* <Banner></Banner> */}
               <div className=''>
                 <Bannerprompt></Bannerprompt>
               </div>
            </header>
            <div className='flex flex-row gap-3 items-center  flex-1'>
<div className='w-[50%]'> <LocationMap></LocationMap></div>
<div> <LocationMap></LocationMap></div>

            </div>
             <footer>
        <Footer></Footer>
      </footer>
        </div>
    );
};

export default Contact;