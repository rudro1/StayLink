import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Outlet } from 'react-router';
const About = () => {
    return (

        <div className='min-h-screen flex flex-col'>
      <header>
        <nav>
            <Navbar></Navbar>
        </nav>
      </header>
      <div className='flex-1'>
      <h1>about me</h1>
      </div>
      <footer>
        <Footer></Footer>
      </footer>
        </div>
    );
};

export default About;