export default function MobileNav({ close }) {
  return (
    <div className="fixed top-0 right-0 bg-white py-4 w-[100vw] sm:w-[50vw] lg:w-[40vw] h-screen overflow-y-scroll z-50 xl:hidden">
      <div className="flex flex-col gap-4 p-4 ">
        <button
          onClick={close}
          className="w-10 h-10 hover:bg-gray-200 flex items-center justify-center rounded-full transition cursor-pointer self-end mb-10"
        >
          <img className="w-6" src="/icons/icons8-close-50.png" />
        </button>

        <ul className="space-y-10">
          <li className="flex justify-between items-center group cursor-pointer">
            <p className="text-2xl font-semibold group-hover:text-black/50 transition">
              New
            </p>
            <img
              className="w-6 group-hover:opacity-50 transition"
              src="/icons/icons8-forward-50.png"
            />
          </li>

          <li className="flex justify-between items-center group cursor-pointer">
            <p className="text-2xl font-semibold group-hover:text-black/50 transition">
              Men
            </p>
            <img
              className="w-6 group-hover:opacity-50 transition"
              src="/icons/icons8-forward-50.png"
            />
          </li>

          <li className="flex justify-between items-center group cursor-pointer">
            <p className="text-2xl font-semibold group-hover:text-black/50 transition">
              Women
            </p>
            <img
              className="w-6 group-hover:opacity-50 transition"
              src="/icons/icons8-forward-50.png"
            />
          </li>

          <li className="flex justify-between items-center group cursor-pointer">
            <p className="text-2xl font-semibold group-hover:text-black/50 transition">
              Kids
            </p>
            <img
              className="w-6 group-hover:opacity-50 transition"
              src="/icons/icons8-forward-50.png"
            />
          </li>

          <li className="flex justify-between items-center group cursor-pointer">
            <p className="text-2xl font-semibold group-hover:text-black/50 transition">
              Jordan
            </p>
            <img
              className="w-6 group-hover:opacity-50 transition"
              src="/icons/icons8-forward-50.png"
            />
          </li>

          <li className="flex justify-between items-center group cursor-pointer">
            <p className="text-2xl font-semibold group-hover:text-black/50 transition">
              Sport
            </p>
            <img
              className="w-6 group-hover:opacity-50 transition"
              src="/icons/icons8-forward-50.png"
            />
          </li>
        </ul>

        <div className="space-y-6 mt-25 mb-30 font-[500] text-2xl">
          <a className="flex items-center gap-5 cursor-pointer">
            <img className="w-15" src="/icons/icons8-air-jordan-50.png" />
            <span>Jordan</span>
          </a>

          <a className="flex items-center cursor-pointer">
            <img className="w-20" src="/icons/converse-logo.png" />
            <span>Converse</span>
          </a>
        </div>

        <div className="space-y-8 mb-35">
          <p className="text-3xl text-gray-400 font-[500]">
            Become a Nike Member for the best products, inspiration and stories
            in sport.{" "}
            <a href="#" className="text-black cursor-pointer">
              Learn more
            </a>
          </p>

          <div className="space-x-4 font-[500]">
            <button className="bg-black px-6 py-2 rounded-full text-white text-xl hover:bg-gray-400 cursor-pointer transition">
              Join Us
            </button>
            <button className="border border-gray-600 px-6 py-2 text-xl rounded-full hover:bg-gray-500 cursor-pointer transition">
              Sign In
            </button>
          </div>
        </div>

        <div className="pb-80">
          <ul className="space-y-8">
            <li className="flex items-center gap-4 text-2xl font-[500] cursor-pointer">
              <img className="w-10" src="/icons/icons8-help-50.png" />
              <span>Help</span>
            </li>

            <li className="flex items-center gap-4 text-2xl font-[500] cursor-pointer">
              <img className="w-10" src="/icons/icons8-shopping-bag-48.png" />
              <span>Bag</span>
            </li>

            <li className="flex items-center gap-4 text-2xl font-[500] cursor-pointer">
              <img className="w-10" src="/icons/icons8-box-128.png" />
              <span>Orders</span>
            </li>

            <li className="flex items-center gap-4 text-2xl font-[500] cursor-pointer">
              <img className="w-10" src="/icons/icons8-store-48.png" />
              <span>Find a Store</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
