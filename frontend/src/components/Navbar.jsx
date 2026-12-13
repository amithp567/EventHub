
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, User, LogOut } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

    const navigate = useNavigate();

    const isLoggedIn = Boolean(localStorage.getItem("access"));
    const name = localStorage.getItem("name") || "User";
    const role = localStorage.getItem("role") || "USER";
    const isAdmin = role === "ADMIN";

    const navLinks = [
        { name: "Home", path: "/" },
        ...(isLoggedIn ? [{ name: "My Bookings", path: "/book/me" }] : []),
        ...(isAdmin ? [{ name: "Events", path: "/events" }] : []),
        { name: "About", path: "/about" },
        ...(!isLoggedIn ? [{ name: "Login", path: "/login" }] : []),
    ];

  const linkStyle = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-all duration-200 ${
      isActive
        ? " text-primary"
        : "text-text hover:bg-primary/3 hover:text-primary"
    }`;

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("name");
    localStorage.removeItem("role");

    setShowLogoutConfirm(false);
    setProfileOpen(false);
    setIsOpen(false);

    navigate("/login", { replace: true });
  };

  const handleLogoutClick = () => {
    setProfileOpen(false);
    setIsOpen(false);
    setShowLogoutConfirm(true);
  };

  const ProfileInfo = () => (
    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-navy">
        {name}
      </p>
      <p className="text-xs capitalize text-muted">
        {role.replaceAll("_", " ").toLowerCase()}
      </p>
    </div>
  );

  const Avatar = () => (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
      <User size={21} />
    </div>
  );

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-white/50 bg-white/70 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">

          <Link to="/" className="text-2xl font-bold tracking-tight text-navy">
            EventHub<span className="text-primary">.</span>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <div className="flex items-center gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  className={linkStyle}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {isLoggedIn && (
              <div className="relative border-l border-border pl-5">
                <button
                  type="button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-3 text-left transition-opacity hover:opacity-80"
                  aria-label="Open profile menu"
                  aria-expanded={profileOpen}
                >
                  <Avatar />
                  <ProfileInfo />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-full mt-3 w-64 rounded-xl border border-border bg-white p-3 shadow-xl">
                    <div className="flex items-center gap-3 border-b border-border px-2 pb-3">
                      <Avatar />
                      <ProfileInfo />
                    </div>

                    <button
                      type="button"
                      onClick={handleLogoutClick}
                      className="mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                    >
                      <LogOut size={17} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-full p-2 text-navy transition-colors hover:bg-white/70 md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {isOpen && (
          <div className="absolute left-0 top-full w-full border-t border-white/50 bg-white/95 px-5 py-4 shadow-lg backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  className={linkStyle}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {isLoggedIn && (
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar />
                  <ProfileInfo />
                </div>

                <button
                  type="button"
                  onClick={handleLogoutClick}
                  className="ml-3 flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </nav>

      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
              <LogOut size={21} />
            </div>

            <h2 className="text-lg font-semibold text-navy">
              Confirm Logout
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              Are you sure you want to logout from your EventHub account?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-text transition-colors hover:bg-background"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
