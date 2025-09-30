import Laptop from '../assets/laptop.jpg'

const Analytics = () => {
   return(
    <div className="w-full bg-white py-16 px-4">
      <div   className="max-w-[1240px] mx-auto grid md:grid-cols-2">
        <img className='w-[500px] mx-auto my-4' src={Laptop} alt="/" />
        <div className='text-black flex flex-col justify-center m-3 md:my-6'>
          <p className='text-[#00df9a] font-bold'>DATA ANALYTICS DSHBOARD</p>
          <h1 className='md:text-4xl sm:text-3xl text-2xl font-bold py-2'>Manage Data Analytics Centrally</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Optio quod harum ipsa delectus? Voluptate debitis laudantium 
            ducimus modi qui mollitia nemo, veritatis expedita repellat 
            labore. Similique nam nisi distinctio odit?
          </p>
          <button className='btn text-[#00df9a] bg-black w-[200px] my-3'>Get Started</button>
        </div>
      </div>
    </div>
   );
};

export default Analytics