

const Newsletter = () => {

  return (
    <>
      <div className="w-full bg-black text-white py-16">
        <div className="max-w-[1240px] mx-auto p-6 grid lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h1 className="md:text-4xl sm:text-3xl text-2xl font-bold py-3">Want tips & tricks to optimize your flow ?</h1>
            <p>Sign up to our newsletter and stay up to date.</p>
          </div>  
          <div className="my-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center w-full">
              <input className="w-full flex bg-white border-2 p-3 text-black rounded-md" type="email" placeholder="Enter Email" />
              <button className="btn btn-success text-black w-[150px]">Notify Me</button>
            </div>
            <p className="py-3">We care about the protection of your data. Read our <span className="text-[#00df9a]"> Privacy Policy</span>.</p>
          </div>        
        </div>

      </div>
    </>
  );
};

export default  Newsletter