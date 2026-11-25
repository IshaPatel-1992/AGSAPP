import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";

import logo from "../assets/logo/ags-logo-new-2026-Sp.png";
import AuthDropdown from "./AuthDropdown";

const mainItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Sponsors", path: "/#sponsors" },
];

const dropdownItems = [
  {
    name: "Events",
    items: [
      { name: "Upcoming Events", path: "/events" },
      { name: "Gallery", path: "/gallerypage" },
    ],
  },
  {
    name: "Membership",
    items: [
      { name: "Membership Info", path: "/membershipinfo" },
      { name: "Member Dashboard", path: "/membershipdashboard" },
      { name: "My Tickets", path: "/member/mytickets" },
    ],
  },
  {
    name: "More",
    items: [
      { name: "Our Team", path: "/ourteam" },
      { name: "Contact Us", path: "/contact" },
    ],
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  // Load and synchronize logged-in user
  useEffect(() => {
    const loadUser = () => {
      try {
        const storedUser = localStorage.getItem("member");
        setUser(storedUser ? JSON.parse(storedUser) : null);
      } catch {
        setUser(null);
      }
    };

    loadUser();

    window.addEventListener("storage", loadUser);
    window.addEventListener("authChanged", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
      window.removeEventListener("authChanged", loadUser);
    };
  }, []);

  // Scroll to Sponsors section on the Home page
  useEffect(() => {
    if (
      location.pathname !== "/" ||
      location.hash !== "#sponsors"
    ) {
      return;
    }

    const frameId = requestAnimationFrame(() => {
      document.getElementById("sponsors")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frameId);
  }, [location]);

  const closeMenus = () => {
    setIsOpen(false);
    setOpenDropdown(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("member");
    window.dispatchEvent(new Event("authChanged"));

    setUser(null);
    closeMenus();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-gradient-to-r from-orange-50 via-white to-green-50 shadow-sm">
      <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2 md:px-4">

        {/* AGS Logo */}
        <Link
          to="/"
          className="flex min-w-0 flex-1 items-center lg:flex-none"
          onClick={closeMenus}
        >
          <img
            src={logo}
            alt="Airdrie Gujarati Samaj Logo"
            className="h-[56px] w-auto max-w-[240px] object-contain transition duration-300 hover:scale-105 sm:h-[65px] lg:h-[78px] lg:max-w-none"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {mainItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={closeMenus}
              className="whitespace-nowrap rounded-md px-3 py-2 font-semibold text-gray-900 transition hover:bg-orange-100 hover:text-[#d4503e]"
            >
              {item.name}
            </Link>
          ))}

          {/* Desktop Dropdown Menus */}
          {dropdownItems.map((group) => (
            <div
              key={group.name}
              className="relative"
              onMouseEnter={() => setOpenDropdown(group.name)}
              onMouseLeave={() => setOpenDropdown(null)}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setOpenDropdown(null);
                }
              }}
            >
              <button
                type="button"
                aria-expanded={openDropdown === group.name}
                onFocus={() => setOpenDropdown(group.name)}
                onClick={() => setOpenDropdown(group.name)}
                className="flex items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 font-semibold text-gray-900 transition hover:bg-orange-100 hover:text-[#d4503e]"
              >
                {group.name}

                <FaChevronDown
                  size={12}
                  aria-hidden="true"
                  className={`transition-transform ${
                    openDropdown === group.name ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown === group.name && (
                <div className="absolute right-0 top-full min-w-[210px] rounded-2xl border border-orange-100 bg-white p-2 shadow-xl">
                  {group.items.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={closeMenus}
                      className="block rounded-xl px-4 py-2 text-sm font-semibold text-gray-800 transition hover:bg-[#fdf6ef] hover:text-[#d4503e]"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Desktop Account Menu */}
          <div className="ml-2 flex items-center gap-3">
            {user && (
              <span className="hidden max-w-[120px] truncate text-sm font-medium text-gray-900 xl:block">
                Hi, {user.full_name || user.email}
              </span>
            )}

            <AuthDropdown
              user={user}
              setUser={setUser}
              onLogout={handleLogout}
            />
          </div>
        </nav>

        {/* Mobile and Tablet Controls */}
        <div className="relative z-30 flex shrink-0 items-center gap-2 lg:hidden">
          <div className="relative">
            <AuthDropdown
              user={user}
              setUser={setUser}
              onLogout={handleLogout}
              mobile
            />
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="rounded-md bg-white/40 p-2 text-gray-900 transition hover:bg-white/70"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="relative z-20 max-h-[75vh] overflow-y-auto bg-white px-5 py-4 shadow-lg lg:hidden"
        >
          {/* Home, About and Sponsors */}
          {mainItems.map((item) => (
            <MobileLink
              key={item.name}
              to={item.path}
              label={item.name}
              onClick={closeMenus}
            />
          ))}

          {/* Events, Membership and More */}
          {dropdownItems.map((group) => (
            <div key={group.name}>
              <MobileSection title={group.name} />

              {group.items.map((item) => (
                <MobileLink
                  key={item.name}
                  to={item.path}
                  label={item.name}
                  onClick={closeMenus}
                />
              ))}
            </div>
          ))}

          {user && (
            <p className="mt-4 border-t pt-3 text-center text-sm text-gray-600">
              Logged in as {user.full_name || user.email}
            </p>
          )}
        </nav>
      )}
    </header>
  );
}

function MobileSection({ title }) {
  return (
    <p className="mt-4 border-t pt-3 text-xs font-bold uppercase tracking-wide text-[#d4503e]">
      {title}
    </p>
  );
}

function MobileLink({ to, label, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="block rounded-lg px-3 py-2 text-sm font-semibold text-gray-800 transition hover:bg-[#fdf6ef] hover:text-[#d4503e]"
    >
      {label}
    </Link>
  );
}