import { useState, useEffect } from "react";

export default function Navbar({ appName = "My App" }) {
  const [user, setUser] = useState(null);

  // Example: fetch current user from API
  useEffect(() => {
    fetch("/api/current_user")
      .then(res => res.json())
      .then(data => setUser(data.user || null))
      .catch(() => setUser(null));
  }, []);

  return (
    <nav className="bg-[#F57138] rounded-full mx-4 mt-8 mb-4 h-12">
      <div className="px-4 h-full flex items-center justify-between">
        <a className="font-semibold -ml -4" href="/">{appName}</a>

        <div className="flex items-center gap-20 text-base text-slate-600">
          <a className="hover:border-b-2 hover:pb-1 text-black" href="/">Home</a>
          <a className="hover:border-b-2 hover:pb-1 text-black" href="/tennis">Tennis</a>
          <a className="hover:border-b-2 hover:pb-1 text-black" href="/padel">Padel</a>
          <a className="hover:border-b-2 hover:pb-1 text-black" href="/ladders">Ladders</a>
          <a className="hover:border-b-2 hover:pb-1 text-black" href="/agenda">Agenda</a>
          <a className="hover:border-b-2 hover:pb-1 text-black" href="/join_club">Join Club</a>
        </div>

        <div>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-black text-sm">
                {user.username || user.email || "User"}
              </span>
              <a
                className="hover:border-b-2 hover:pb-1 text-black bg-white border-2 border-black rounded-full px-4 py-1 flex items-center gap-2"
                href="/logout"
              >
                Logout
                <img
                  src="https://api.iconify.design/mdi/account-circle.svg"
                  alt="icon"
                  className="w-5 h-5"
                />
              </a>
            </div>
          ) : (
            <a
              className="hover:border-b-2 hover:pb-1 text-black bg-white border-2 border-black rounded-full px-4 py-1 flex items-center gap-2"
              href="/login"
            >
              Registreer/Login
              <img
                src="https://api.iconify.design/mdi/account-circle.svg"
                alt="icon"
                className="w-5 h-5"
              />
            </a>
          )}
        </div>
      </div>
    </nav>
  );
}