import Instagram from "lucide-react/dist/esm/icons/instagram";
import Facebook from "lucide-react/dist/esm/icons/facebook";
import Github from "lucide-react/dist/esm/icons/github";

const Footer = () => {

  return (
    <>
      <div className="max-w=[1240px] bg-black mx-auto py-16 px-4 grid
      lg:grid-cols-3 gap-8 text-gray-300">
        <div>
          <h1 className="w-full text-3xl font-bold text-[#00df9a]">REACT.</h1>
          <p>Lorem ipsum dolor sit amet consectetur 
            adipisicing elit. Temporibus quam quasi 
            voluptatem dolores aliquid veniam suscipit 
            deleniti?
          </p>
          <div className="flex justify-between my-6 md:w-[75%]">
            <Instagram size={30} />
            <Facebook size={30} />
            <Github size={30} />
          </div>
        </div>
        <div className="lg:col-span-2 flex justify-between mt-4">
          <div>
            <h6 className="font-medium text-gray-400">Solutions</h6>
            <ul>
              <li className="py-2 text-sm">Analytics</li>
              <li className="py-2 text-sm">Marketing</li>
              <li className="py-2 text-sm">Commerce</li>
              <li className="py-2 text-sm">Insights</li>
            </ul>
          </div>

          <div>
            <h6 className="font-medium text-gray-400">Sopport</h6>
            <ul>
              <li className="py-2 text-sm">Princing</li>
              <li className="py-2 text-sm">Documentation</li>
              <li className="py-2 text-sm">Guide</li>
              <li className="py-2 text-sm">API Status</li>
            </ul>
          </div>

          <div>
            <h6 className="font-medium text-gray-400">Campany</h6>
            <ul>
              <li className="py-2 text-sm">About</li>
              <li className="py-2 text-sm">Blog</li>
              <li className="py-2 text-sm">Jobs</li>
              <li className="py-2 text-sm">Careers</li>
            </ul>
          </div>

          <div>
            <h6 className="font-medium text-gray-400">Legal</h6>
            <ul>
              <li className="py-2 text-sm">Claim</li>
              <li className="py-2 text-sm">Policy</li>
              <li className="py-2 text-sm">Terms</li>
              <li className="py-2 text-sm">Insights</li>
            </ul>
          </div>
        </div>
        <div className="italic">
          &copy; Copyrights 2025. Barry ali
        </div>
      </div>
    </>
  );
};

export default Footer