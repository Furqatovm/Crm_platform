import React, { useState } from "react";
import { RxDashboard } from "react-icons/rx";
import { NavLink } from "react-router-dom";


const SidebarNav = () => {
  const [open, setOpen] = useState(false);


  return (
    <div className="relative h-screen">
      {/* Mobile toggle button (NEW) */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow"
      >
        ☰
      </button>

      {/* Overlay (NEW) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      {/* Sidebar (FAҚAT responsive class qo‘shildi) */}
      <div
        className={`
          fixed md:static z-50
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          bg-clip-border rounded-xl bg-white text-gray-700
          h-[calc(100vh)] w-full max-w-[20rem]
          p-4 shadow-xl shadow-blue-gray-900/5
        `}
      >
        {/* ORIGINAL CONTENT — o‘zgartirilmagan */}
        <nav className="flex flex-col gap-1 min-w-60 p-2 font-sans text-base font-normal text-gray-700">
          <h1>Admin crm</h1>
          <div className="flex flex-col gap-2 p-2">
            <NavLink to={"/"} className={({isActive}) =>`flex gap-2 items-center p-3 ${isActive ? "bg-[#f1eefe] rounded-[5px] text-[#7839cd] font-semibold" : "bg-none"}`}>
              <RxDashboard  className="text-[22px]!"/>
              <span>Dashboard</span>
            </NavLink>

            <NavLink to={"/"} className={({isActive}) =>`flex gap-2 items-center p-3 ${isActive ? "bg-[#f1eefe] rounded-[5px] text-[#7839cd] font-semibold" : "bg-none"}`}>
              <RxDashboard  className="text-[22px]!"/>
              <span>Dashboard</span>
            </NavLink>

            <NavLink to={"/"} className={({isActive}) =>`flex gap-2 items-center p-3 ${isActive ? "bg-[#f1eefe] rounded-[5px] text-[#7839cd] font-semibold" : "bg-none"}`}>
              <RxDashboard  className="text-[22px]!"/>
              <span>Dashboard</span>
            </NavLink>

            <NavLink to={"/"} className={({isActive}) =>`flex gap-2 items-center p-3 ${isActive ? "bg-[#f1eefe] rounded-[5px] text-[#7839cd] font-semibold" : "bg-none"}`}>
              <RxDashboard  className="text-[22px]!"/>
              <span>Dashboard</span>
            </NavLink>

            <NavLink to={"/"} className={({isActive}) =>`flex gap-2 items-center p-3 ${isActive ? "bg-[#f1eefe] rounded-[5px] text-[#7839cd] font-semibold" : "bg-none"}`}>
              <RxDashboard  className="text-[22px]!"/>
              <span>Dashboard</span>
            </NavLink>

            <NavLink to={"/"} className={({isActive}) =>`flex gap-2 items-center p-3 ${isActive ? "bg-[#f1eefe] rounded-[5px] text-[#7839cd] font-semibold" : "bg-none"}`}>
              <RxDashboard  className="text-[22px]!"/>
              <span>Dashboard</span>
            </NavLink>



          </div>
          {/* menu itemlar — 100% original */}
          {/* ... siz yuborgan barcha itemlar shu yerda qoladi */}
        </nav>
      </div>

      {/* Footer — o‘zgartirilmagan */}
    </div>
  );
};

export default SidebarNav;
