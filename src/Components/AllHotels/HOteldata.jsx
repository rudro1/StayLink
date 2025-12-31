import React, { useEffect, useState } from 'react';
import SingleHotelcard from '../Hotels/SingleHotelcard';
import Singlehotelcart from './Singlehotelcart';

const HOteldata = () => {
    const [hoteldata,sethoteldata]=useState([]);
    useEffect(()=>{

fetch('/Hotels.json')
.then(res=>res.json())
.then(data=>sethoteldata(data))




    },[])
    return (
    <>
    
    <div className=' flex flex-col gap-3'>
        {hoteldata.map((hotel,idx)=> <Singlehotelcart key={idx} hotel={hotel}></Singlehotelcart>)}
    </div>
    
    </>
    );
};

export default HOteldata;