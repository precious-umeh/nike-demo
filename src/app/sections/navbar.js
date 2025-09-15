"use client";
import { useState } from "react";
import MobileNav from "../component/mobile-nav";
import NewDropdown from "../component/nav-dropdowns/new";
import MenDropdown from "../component/nav-dropdowns/men";
import WomenDropdown from "../component/nav-dropdowns/women";
import KidsDropdown from "../component/nav-dropdowns/kids";
import JordanDropdown from "../component/nav-dropdowns/jordan";
import SportDropdown from "../component/nav-dropdowns/sport";
import ExpandSearchBar from "../component/search-bar";

export default function Navbar() {
  const [displayNav, setDisplayNav] = useState(false);
  const [searchBar, setSearchBar] = useState(false);

  function showNav() {
    setDisplayNav(true);
  }

  function hideNav() {
    setDisplayNav(false);
  }

  function openSearch() {
    setSearchBar(true);
  }

  function closeSearch() {
    setSearchBar(false);
  }

  return (
    <nav className="w-full">
      <div>
        <div className="hidden px-14 py-2 bg-gray-100 xl:flex justify-between">
          <div className="flex items-center gap-4">
            <a href="#">
              <img
                className="w-6 cursor-pointer"
                src="/icons/icons8-air-jordan-50.png"
              />
            </a>

            <a href="#">
              <img
                className="w-10 cursor-pointer"
                src="/icons/converse-logo.svg"
              />
            </a>
          </div>

          <ul className="flex items-center gap-3 text-sm">
            <li className="group">
              <a href="#" className="cursor-pointer group-hover:text-black/60">
                Find a Store
              </a>
            </li>

            <div className="border border-black/80 h-[100%]" />

            <li className="group">
              <a href="#" className="cursor-pointer group-hover:text-black/60">
                Help
              </a>

              <div className="hidden group-hover:block bg-transparent w-60 py-4 rounded-lg fixed top-6 right-45 z-60">
                <div className=" bg-white w-60 p-4 rounded-lg">
                  <p className="text-lg font-semibold pb-4">Help</p>

                  <ul className="space-y-2 text-gray-700 font-semibold">
                    <li className="group">
                      <a href="#" className="hover:text-black cursor-pointer">
                        Order Status
                      </a>
                    </li>
                    <li className="group">
                      <a href="#" className="hover:text-black cursor-pointer">
                        Shipping & Delivery
                      </a>
                    </li>
                    <li className="group">
                      <a href="#" className="hover:text-black cursor-pointer">
                        Returns
                      </a>
                    </li>
                    <li className="group">
                      <a href="#" className="hover:text-black cursor-pointer">
                        Order Cancellation
                      </a>
                    </li>
                    <li className="group">
                      <a href="#" className="hover:text-black cursor-pointer">
                        Size Charts
                      </a>
                    </li>
                    <li className="group">
                      <a href="#" className="hover:text-black cursor-pointer">
                        Contact Us
                      </a>
                    </li>
                    <li className="group">
                      <a href="#" className="hover:text-black cursor-pointer">
                        Membership
                      </a>
                    </li>
                    <li className="group">
                      <a href="#" className="hover:text-black cursor-pointer">
                        Promotions & Discount
                      </a>
                    </li>
                    <li className="group">
                      <a href="#" className="hover:text-black cursor-pointer">
                        Product Advice
                      </a>
                    </li>
                    <li className="group">
                      <a href="#" className="hover:text-black cursor-pointer">
                        Send Us Feedback
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </li>

            <div className="border border-black/80 h-[100%]" />

            <li className="group">
              <a href="#" className="cursor-pointer group-hover:text-black/60">
                Join Us
              </a>
            </li>

            <div className="border border-black/80 h-[100%]" />

            <li className="group">
              <a href="#" className="cursor-pointer group-hover:text-black/60">
                Sign In
              </a>
            </li>
          </ul>
        </div>

        <div className="px-4 md:px-14 py-2 flex items-center justify-between">
          <div>
            <a href="#">
              <img
                className="w-10 md:w-15 xl:mr-50 cursor-pointer"
                src="/icons/icons8-nike-50.png"
              />
            </a>
          </div>

          <ul className="hidden xl:flex items-center gap-8 font-semibold text-lg">
            <li className="group">
              <a href="#" className="pb-1 hover:border-b-2 cursor-pointer">
                New
              </a>
              <div className="hidden group-hover:flex bg-transparent py-4 shadow-2xl w-full fixed top-25.5 left-0 z-70">
                <div className="bg-white w-full pb-8">
                  <NewDropdown />
                </div>
              </div>
            </li>

            <li className="group">
              <a href="#" className="pb-1 hover:border-b-2 cursor-pointer">
                Men
              </a>
              <div className="hidden group-hover:flex bg-transparent py-4 shadow-2xl w-full fixed top-25.5 left-0 z-70">
                <div className="bg-white w-full pb-8">
                  <MenDropdown />
                </div>
              </div>
            </li>

            <li className="group">
              <a href="#" className="pb-1 hover:border-b-2 cursor-pointer">
                Women
              </a>
              <div className="hidden group-hover:flex bg-transparent py-4 shadow-2xl w-full fixed top-25.5 left-0 z-70">
                <div className="bg-white w-full pb-8">
                  <WomenDropdown />
                </div>
              </div>
            </li>

            <li className="group">
              <a href="#" className="pb-1 hover:border-b-2 cursor-pointer">
                Kids
              </a>
              <div className="hidden group-hover:flex bg-transparent py-4 shadow-2xl w-full fixed top-25.5 left-0 z-70">
                <div className="bg-white w-full pb-8">
                  <KidsDropdown />
                </div>
              </div>
            </li>

            <li className="group">
              <a href="#" className="pb-1 hover:border-b-2 cursor-pointer">
                Jordan
              </a>
              <div className="hidden group-hover:flex bg-transparent py-4 shadow-2xl w-full fixed top-25.5 left-0 z-70">
                <div className="bg-white w-full pb-8">
                  <JordanDropdown />
                </div>
              </div>
            </li>

            <li className="group">
              <a href="#" className="pb-1 hover:border-b-2 cursor-pointer">
                Sport
              </a>
              <div className="hidden group-hover:flex bg-transparent py-4 shadow-2xl w-full fixed top-25.5 left-0 z-70">
                <div className="bg-white w-full pb-8">
                  <SportDropdown />
                </div>
              </div>
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <div
              onClick={openSearch}
              className="hidden bg-gray-100 hover:bg-gray-300 rounded-full xl:flex items-center gap-2  transition"
            >
              <a className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-400 flex items-center justify-center cursor-pointer transition">
                <img src="/icons/icons8-search-48.png" className="w-6" />
              </a>

              <input
                type="search"
                placeholder="Search"
                className="outline-none w-35"
              />
            </div>
            {/* Expanded Search Bar */}
            {searchBar && (
              <>
                <div
                  onClick={closeSearch}
                  className="fixed inset-0 bg-black/50 z-40"
                ></div>
                <ExpandSearchBar dismiss={closeSearch} />
              </>
            )}

            <a
              onClick={openSearch}
              className="xl:hidden w-10 h-10 hover:bg-gray-200 rounded-full flex items-center justify-center transition cursor-pointer"
            >
              <img src="/icons/icons8-search-48.png" className="w-6" />
            </a>

            <a
              href="#"
              className="hidden w-10 h-10 hover:bg-gray-200 rounded-full xl:flex items-center justify-center transition cursor-pointer"
            >
              <img className="w-6" src="/icons/icons8-favorite-50.png" />
            </a>

            <a
              href="#"
              className="xl:hidden w-10 h-10 hover:bg-gray-200 rounded-full flex items-center justify-center transition cursor-pointer"
            >
              <img className="w-6" src="/icons/icons8-client-24.png" />
            </a>

            <a
              href="#"
              className="w-10 h-10 hover:bg-gray-200 rounded-full flex items-center justify-center transition cursor-pointer"
            >
              <img className="w-6" src="/icons/icons8-shopping-bag-48.png" />
            </a>

            {/* Hamburger button for mobile navigation */}
            <button
              onClick={showNav}
              className="xl:hidden w-10 h-10 hover:bg-gray-200 rounded-full flex items-center justify-center transition cursor-pointer group"
            >
              <img className="w-6" src="/icons/icons8-hamburger-50.png" />
            </button>

            {displayNav && (
              <>
                <div
                  onClick={hideNav}
                  className="fixed inset-0 bg-black/50 z-40 xl:hidden"
                ></div>
                <MobileNav close={hideNav} />
              </>
            )}
          </div>
        </div>
      </div>

      <div></div>
    </nav>
  );
}
