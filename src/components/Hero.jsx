import { ReactTyped } from "react-typed";

const Hero = () => {

  return (

    <>
      <div className="max-w-[800px] mt-[96px] w-full h-screen mx-auto text-center
      ">
        <p className="text-[#00df9a] text-sm font-bold p-2">GROWIND WITH DATA ANALYTICS</p>
        <h1 className="md:text-7xl sm:text-6xl text-4xl md:py-6 font-bold">Grow with data</h1>
        <div className="flex gap-2 justify-center items-center">
          <p className="md:text-5xl sm:text-4xl text-xl font-bold">
            Fast, flexible financing for 
          </p> 
          <ReactTyped 
          className="md:text-5xl sm:text-4xl text-xl md:pl-4 text-gray-400"
          strings={["BTC", "ETH", "SAAS"]}
          typeSpeed={120}
          backSpeed={140}
          loop/>
        </div>
        <p className="md:text-2xl sm:text-xl text-xs font-black text-gray-500 m-3">
          Monitor your data analytics to increase revenue for BTC, ETH & SAAS platform.
        </p>
        <button className="btn btn-success text-black mx-auto my-4">Get Started</button>
      </div>
    </>
  );
};

export default Hero;