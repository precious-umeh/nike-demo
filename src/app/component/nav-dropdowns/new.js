export default function NewDropdown() {
  return (
    <div className="max-w-3xl mx-auto grid grid-cols-3 gap-8 p-6">
      <div>
        <h3 className="font-semibold mb-3">New & Featured</h3>

        <ul className="space-y-2 text-sm text-gray-600">
          <li className="hover:text-black cursor-pointer">
            <a href="#">Shop Sale: New Styles Added</a>
          </li>

          <li className="hover:text-black cursor-pointer">
            <a href="#">New Arrivals</a>
          </li>

          <li className="hover:text-black cursor-pointer">
            <a href="#">Best Sellers</a>
          </li>

          <li className="hover:text-black cursor-pointer">
            <a href="#">Latest Drops</a>
          </li>

          <li className="hover:text-black cursor-pointer">
            <a href="#">Nike x LEGO&reg; Collection</a>
          </li>

          <li className="hover:text-black cursor-pointer">
            <a href="#">SNKRS Launch Collection</a>
          </li>
        </ul>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Shop New</h3>

        <ul className="space-y-2 text-sm text-gray-600">
          <li className="hover:text-black cursor-pointer">
            <a href="#">Men</a>
          </li>

          <li className="hover:text-black cursor-pointer">
            <a href="#">Women</a>
          </li>

          <li className="hover:text-black cursor-pointer">
            <a href="#">Kids</a>
          </li>

          <li className="hover:text-black cursor-pointer">
            <a href="#">Shop All</a>
          </li>
        </ul>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Trending</h3>

        <ul className="space-y-2 text-sm text-gray-600">
          <li className="hover:text-black cursor-pointer">
            <a href="#">Metallics Collection</a>
          </li>

          <li className="hover:text-black cursor-pointer">
            <a href="#">24.7 Collection</a>
          </li>

          <li className="hover:text-black cursor-pointer">
            <a href="#">Nike Form Collection</a>
          </li>

          <li className="hover:text-black cursor-pointer">
            <a href="#">Nike Style By</a>
          </li>

          <li className="hover:text-black cursor-pointer">
            <a href="#">ACG Essentials</a>
          </li>

          <li className="hover:text-black cursor-pointer">
            <a href="#">Running Shoe Finder</a>
          </li>
        </ul>
      </div>
    </div>
  );
}
