import React from 'react';

const Search = () => {
    return (
      <div className="  card bg-base-100 w-full  md:w-9/12 mx-auto shrink-0 shadow-2xl">
      <div className="card-body  ">
        <form className="fieldset w-full">
<div className='grid  grid-cols-2 gap-4'>
<div className='col-span-1'>
      <br />  <input type="text" className="input w-full" placeholder="Where Are You Staying ?" list="browsers" />
<datalist  id="location">
  <option value="Dhaka"></option>
  <option value="Rajshahi"></option>
  <option value="Chitagong"></option>
  <option value="Shylet"></option>
  <option value="Bandarban"></option>
</datalist>
</div>
<div className='col-span-1 '>
<br />
<input type="text" className=" input w-full" placeholder="How Many room Needed ?"></input>

</div>
</div>

          <button className="  bg-secondary btn btn-primary mt-4">Search Hotels</button>
        </form>


      </div>
    </div>
    );
};

export default Search;