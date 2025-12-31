import React from 'react';

const FeaturesPart = ({facality}) => {
    
    const {title,description,image}=facality;
   
    return (
        <div className=' col-span-1 flex  items-center gap-3'>
        <img className=" w-10 h-10 rounded-full  object-cover rounded-box" src={image}/>
        
    <div>
      <div className="text-xs uppercase font-semibold opacity-60">{title}</div>
      {/* <div className="text-xs uppercase font-semibold opacity-60">{description}</div> */}
    </div>
        </div>
    );
};

export default FeaturesPart;