
import { Bell, Search, UserCircle } from "lucide-react";

function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-[#D8A58E]/40 bg-[#FFF9F4] px-8">

      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-bold text-[#713724]">
          Security Dashboard
        </h2>
        <p className="text-sm text-[#8B6B5D]">
          Monitor and manage your security environment
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <div className="flex items-center gap-2 rounded-lg border border-[#D8A58E]/50 bg-[#F8E8DC] px-3 py-2">
          <Search size={18} className="text-[#A94F38]" />

          <input
            type="text"
            placeholder="Search..."
            className="w-36 bg-transparent text-sm outline-none placeholder:text-[#9B7A6C]"
          />
        </div>

        {/* Notifications */}
        <button className="relative rounded-lg p-2 text-[#713724] hover:bg-[#F8E8DC]">
          <Bell size={21} />

          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-2 text-[#713724]">
          <UserCircle size={30} />

          <div>
            <p className="text-sm font-semibold">Admin</p>
            <p className="text-xs text-[#8B6B5D]">Security Analyst</p>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Header;
