export default function ExpandSearchBar({ dismiss }) {
  return (
    <div className="w-full h-80 fixed top-0 left-0 bg-white px-4 md:px-10 py-2 overflow-y-scroll z-60">
      <div className="flex items-center justify-between">
        <a href="#" className="hidden lg:block">
          <img
            className="w-15 cursor-pointer"
            src="/icons/icons8-nike-50.png"
          />
        </a>

        <div className="flex items-center gap-2 bg-gray-100 hover:bg-gray-300 rounded-full transition">
          <a className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-400 flex items-center justify-center cursor-pointer transition">
            <img src="/icons/icons8-search-48.png" className="w-6" />
          </a>

          <input
            type="search"
            placeholder="Search"
            className="outline-none w-[30vw] sm:w-[50vw] pr-2"
          />
        </div>

        <button
          onClick={dismiss}
          className="font-semibold text-lg hover:text-gray-600 cursor-pointer"
        >
          Cancel
        </button>
      </div>

      <div className="max-w-4xl mx-auto py-8">
        <p className="font-semibold text-gray-600">Popular Search Terms</p>

        <ul className="max-w-3xl flex gap-2 space-y-2 flex-wrap items-center py-6">
          <li className="bg-gray-100 hover:bg-gray-300 px-6 py-2 rounded-full text-sm font-semibold cursor-pointer">
            <a href="#">p600</a>
          </li>
          <li className="bg-gray-100 hover:bg-gray-300 px-6 py-2 rounded-full text-sm font-semibold cursor-pointer">
            <a href="#">metcon 10</a>
          </li>
          <li className="bg-gray-100 hover:bg-gray-300 px-6 py-2 rounded-full text-sm font-semibold cursor-pointer">
            <a href="#">air max</a>
          </li>
          <li className="bg-gray-100 hover:bg-gray-300 px-6 py-2 rounded-full text-sm font-semibold cursor-pointer">
            <a href="#">jordan</a>
          </li>
          <li className="bg-gray-100 hover:bg-gray-300 px-6 py-2 rounded-full text-sm font-semibold cursor-pointer">
            <a href="#">jordan 4</a>
          </li>
          <li className="bg-gray-100 hover:bg-gray-300 px-6 py-2 rounded-full text-sm font-semibold cursor-pointer">
            <a href="#">air forces</a>
          </li>
          <li className="bg-gray-100 hover:bg-gray-300 px-6 py-2 rounded-full text-sm font-semibold cursor-pointer">
            <a href="#">dunks</a>
          </li>
          <li className="bg-gray-100 hover:bg-gray-300 px-6 py-2 rounded-full text-sm font-semibold cursor-pointer">
            <a href="#">soccer cleats</a>
          </li>
        </ul>
      </div>
    </div>
  );
}
