import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Banner from '../Components/Banner';
import Marquee from '../Components/Marquee';
import Features from '../Components/Hotels/Features';
import Footer from '../Components/Footer';


const HomeLayout = () => {
  return (
    <div className="min-h-screen bg-base-100 ">
      {/* Header Section */}
      <header>
        {/* Fixed Navbar */}
        <nav className="fixed top-0 z-20 w-full bg-base-100/80 backdrop-blur-md shadow-md">
          <Navbar />
        </nav>

        {/* Hero / Banner Section */}
        <section className="pt-16 w-full">
          <Banner />
        </section>

        {/* Marquee Section */}
        <div className="my-10 text-center">
          <h1 className="mx-auto w-fit text-3xl font-semibold tracking-wide">
            <span className="bg-secondary text-base-100 px-2 py-1 rounded-l-lg">
              Top
            </span>{' '}
            <span className="bg-primary text-base-100 px-2 py-1 rounded-r-lg">
              Hotels
            </span>
          </h1>

          <div className="mt-4 bg-gradient-to-r from-blue-800 via-slate-900 to-black py-3 rounded-xl shadow-lg w-11/12 mx-auto">
            <Marquee />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mt-6 ">
      <div className=''>
          <section className="px-3 md:px-6">
          <Outlet />
        </section>
      </div>
      </main>
<div className=''>
    <div className="features md:w-9/12 mx-auto my-10">
<Features></Features>
    </div>
</div>
      {/* Footer (optional later) */}
<div>
{/* PanoramaSlider */}
</div>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default HomeLayout;
