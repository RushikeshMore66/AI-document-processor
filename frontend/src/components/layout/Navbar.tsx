"use client";

import { Bell, Search, User, Inbox } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b bg-white px-6 shadow-sm">
      {/* Search area */}
      <div className="flex flex-1 items-center gap-x-4">
        <div className="relative w-full max-w-md">
          <label htmlFor="search-field" className="sr-only">Search</label>
          <Search className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-gray-400 ml-3" aria-hidden="true" />
          <input
            id="search-field"
            className="block h-full w-full border-0 py-0 pl-10 pr-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm bg-transparent"
            placeholder="Search documents, invoices, contracts..."
            type="search"
            name="search"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-x-4">
        <button type="button" className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500 relative">
          <span className="sr-only">Notifications</span>
          <Bell className="h-6 w-6" aria-hidden="true" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 border-2 border-white"></span>
        </button>

        <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" aria-hidden="true" />

        <div className="flex items-center gap-x-4">
           <button type="button" className="flex items-center gap-x-2 text-sm font-semibold leading-6 text-gray-900">
             <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
               <User className="h-5 w-5 text-gray-400" />
             </div>
             <span className="hidden lg:flex lg:items-center">
               <span className="ml-2 text-sm" aria-hidden="true">Acme Inc.</span>
             </span>
           </button>
        </div>
      </div>
    </header>
  );
}
