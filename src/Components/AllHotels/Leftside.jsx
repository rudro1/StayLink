import React, { useEffect, useState } from 'react';
import { Outlet, useParams } from 'react-router';
import Leftsinglecard from './Leftsinglecard';
const Leftside = () => {
    const {id}=useParams();
     
    return (
        <div className='w-full p-5'>
            
{
   id !=0 && <Leftsinglecard id={id} ></Leftsinglecard>
}
        </div>
    );
};

export default Leftside;