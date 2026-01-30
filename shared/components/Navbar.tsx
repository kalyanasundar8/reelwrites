import { BellIcon, PenLine, SearchIcon } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-white fixed w-full z-20 top-0 border-b border-gray-100">
      <div className="p-2 md:p-4 md:max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-5">
          <SearchIcon className="w-4 h-4 md:w-5 md:h-5 text-gray-500" />
          <BellIcon className="w-4 h-4 md:w-5 md:h-5 text-gray-500" />
        </div>
        <h1 className="logo-font text-xl md:text-2xl font-black tracking-tighter">
          ReelWrites
        </h1>
        <button className="text-xs md:text-sm text-white px-3 py-1 bg-black flex items-center gap-2 cursor-pointer">
          <PenLine className="w-2 h-2 md:w-3 md:h-3"/> Write
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
