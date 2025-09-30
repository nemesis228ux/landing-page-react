import Single from "../assets/single.png"
import Double from "../assets/double.png"
import Triple from "../assets/triple.png"

const Cards = () => {

  return (
    <>
      <div className="w-full py-[10rem] px-4 bg-white mb-[-5rem] sm:mb-0">
        <div className="max-w-[1240px] mx-auto grid md:grid-cols-3 gap-8">
          <div className="w-full text-[#000] shadow-xl flex flex-col p-4 my-4
          rounded-lg hover:scale-105 duration-300">
            <img className="w-20 mx-auto mt-[-3rem]" src={Single} alt="/" />
            <h2 className="text-2xl font-bold text-center py-8">Single User</h2>
            <p className="text-center text-4xl font-bold">$149</p>
            <div className="text-center font-medium">
              <p className="py-2 border-b mx-8 mt-8">500 GB Storage</p>
              <p className="py-2 border-b mx-8">1 Granted User</p>
              <p className="py-2 border-b mx-8">Send up to 2 GB</p>
            <button className="btn btn-success text-[#000] my-6 w-[200px]">Start Trial</button>
            </div>
          </div>

          <div className="w-full text-[#000] bg-gray-200 shadow-xl flex flex-col p-4 md:my-0 my-8
          rounded-lg hover:scale-105 duration-300">
            <img className="w-20 mx-auto mt-[-3rem] bg-transparent" src={Double} alt="/" />
            <h2 className="text-2xl font-bold text-center py-8">Double User</h2>
            <p className="text-center text-4xl font-bold">$159</p>
            <div className="text-center font-medium">
              <p className="py-2 border-b mx-8 mt-8">1 TB Storage</p>
              <p className="py-2 border-b mx-8">2 Granted User</p>
              <p className="py-2 border-b mx-8">Send up to 4 TB</p>
            <button className="btn bg-black text-[#00df9a] my-6 w-[200px]">Start Trial</button>
            </div>
          </div>

          <div className="w-full text-[#000] shadow-xl flex flex-col p-4 my-8
          rounded-lg hover:scale-105 duration-300">
            <img className="w-20 mx-auto mt-[-3rem]" src={Triple} alt="/" />
            <h2 className="text-2xl font-bold text-center py-8">Triple User</h2>
            <p className="text-center text-4xl font-bold">$179</p>
            <div className="text-center font-medium">
              <p className="py-2 border-b mx-8 mt-8">2 TB Storage</p>
              <p className="py-2 border-b mx-8">3 Granted User</p>
              <p className="py-2 border-b mx-8">Send up to 5 GB</p>
            <button className="btn btn-success text-[#000] my-6 w-[200px]">Start Trial</button>
            </div>
          </div>
        </div>

      </div>
    </>
  );
};

export default Cards