
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 body-font">

      <div className="container px-9 py-15">

        {/* Brand and Address */}
        <div className="mb-24">
          <h1 className="font-extrabold text-2xl text-black">
            Furniro.
          </h1>

          <p className="text-gray-400 text-md mt-6 leading-7">
            400 University Drive Suite 200 Coral Gables,
            <br />
            FL 33134 USA
          </p>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 -mt-8">

          {/* Links */}
          <div>
            <h2 className="text-gray-400 font-semibold text-lg mb-8">
              Links
            </h2>

            <ul className="space-y-5 text-md font-semibold text-black">
              <li>
                <a href="#" className="hover:text-gray-500">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-gray-500">
                  Shop
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-gray-500">
                  About
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-gray-500">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h2 className="text-gray-400 font-semibold text-lg mb-8">
              Help
            </h2>

            <ul className="space-y-5 text-md font-semibold text-black">
              <li>
                <a href="#" className="hover:text-gray-500">
                  Payment Options
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-gray-500">
                  Returns
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-gray-500">
                  Privacy Policies
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h2 className="text-gray-400 font-semibold text-lg mb-8">
              Newsletter
            </h2>

            <form className="flex items-center gap-5">

              <input
                type="email"
                placeholder="Enter Your Email Address"
                className="w-full max-w-xs border-b border-black
                outline-none py-2 text-sm placeholder:text-gray-400
                focus:border-gray-500"
              />

              <button
                type="submit"
                className="text-black font-semibold text-base
                border-b border-black pb-2 whitespace-nowrap
                hover:text-gray-500 hover:border-gray-500"
              >
                SUBSCRIBE
              </button>

            </form>
          </div>

        </div>

      </div>


{/* Bottom Footer Section */}
<div className="border-t border-gray-300 mt-20">

  <div className="container px-9 py-12 flex flex-col md:flex-row justify-between items-center">

    {/* Left Side */}
    <p className="text-black text-md">
      Designed by <span className="font-semibold">UI-UX Expert</span>
    </p>

    {/* Right Side */}
    <p className="text-gray-400 text-md mt-5 md:mt-0 -mr-60">
      Made with <span className="text-red-400">♥</span> by
      <span className="text-black ml-1">ThemeWagon</span>
    </p>

  </div>

</div>


    </footer>
  );
};

export default Footer;
