// ********* Navbar Operations here (My Account, Shopping Cart Count etc.) *********

import {
  ShoppingCart,
  LogIn,
  UserPlus,
  LogOut,
  User,
  Sparkles,
  Package,
  FileText,
  ChevronDown,
} from "lucide-react";

import { useCart } from "../../contexts/CartContext";
import { useEffect, useState } from "react";
import { CartModal } from "../ShoppingCart/CartModal";
import { useAuth } from "../../contexts/AuthContext";
import { Link } from "react-router-dom";
import logo from "../../assets/Logo.png";
import { AlertDescription, AlertTitle } from "@/components/ui/alert";

interface NavbarProps {
  onOpenLogin: () => void;
  onOpenSignup: () => void;
}

export const Navbar = ({ onOpenLogin, onOpenSignup }: NavbarProps) => {
  const logoUrl = logo;

  const { userId, user, logout } = useAuth();

  const [isCartOpen, setIsCartOpen] = useState(false);
  
  const [showWelcome, setShowWelcome] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  // Announcement state
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [announcementVisible, setAnnouncementVisible] = useState(true);

  const { basketData, getTotalItems, fetchBasket } = useCart();

  // ---------------------------------------------------------
  // Fetch basket + welcome popup
  // ---------------------------------------------------------

  useEffect(() => {
    if (userId) {
      fetchBasket();

      setShowWelcome(true);

      const timer = setTimeout(() => {
        setShowWelcome(false);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [userId]);

  // ---------------------------------------------------------
  // Rotating promotional announcements
  // ---------------------------------------------------------

  const announcements = [
    {
      highlight: "BIG SALE IS LIVE",
      text: "Save big. Shop more. Spend less.",
    },
    {
      highlight: "FOLLOW THE TREND",
      text: "Discover what's new before everyone else.",
    },
    {
      highlight: "LIMITED TIME OFFERS",
      text: "Your wishlist called. It's time to shop.",
    },
    {
      highlight: "UPGRADE YOUR STYLE",
      text: "Fresh picks. Better prices. Endless possibilities.",
    },
    {
      highlight: "DON'T MISS OUT",
      text: "The best deals won't wait forever.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setAnnouncementVisible(false);

      setTimeout(() => {
        setAnnouncementIndex(
          (prev) => (prev + 1) % announcements.length
        );
        setAnnouncementVisible(true);
      }, 350);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const currentAnnouncement = announcements[announcementIndex];

  return (
    <>
      {/* =====================================================
          PROMOTIONAL ANNOUNCEMENT BAR
      ====================================================== */}

      <div className="relative z-[60] h-9 overflow-hidden border-b border-black/10 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">

        {/* Subtle shine */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        <div
          className={`relative flex h-full items-center justify-center gap-2 px-4 text-white transition-all duration-500 ease-in-out ${
            announcementVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-yellow-300" />

          <p className="text-[11px] font-medium tracking-wide sm:text-xs md:text-sm">
            <span className="font-bold tracking-wider text-yellow-300">
              {currentAnnouncement.highlight}
            </span>

            <span className="mx-2 text-white/40">•</span>

            <span className="text-white/90">
              {currentAnnouncement.text}
            </span>
          </p>

          <Sparkles className="h-3.5 w-3.5 shrink-0 text-yellow-300" />
        </div>
      </div>

      {/* =====================================================
          NAVBAR
      ====================================================== */}

      <nav className="sticky top-0 z-50 border-b border-slate-900/10 bg-[#DCE4E7] shadow-[0_10px_30px_rgba(0,0,0,0.06)] backdrop-blur-2xl">

        {/* Background ambient lighting overlay */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 -top-40 h-72 w-72 rounded-full bg-blue-500/[0.06] blur-3xl" />
          <div className="absolute right-0 -top-40 h-72 w-72 rounded-full bg-purple-500/[0.06] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-9xl px-2 sm:px-6 lg:px-8">
          <div className="flex h-[70px] items-center justify-between">

            {/* =================================================
                LOGO (Shifted left + background blending mix)
            ================================================== */}

            <div className="flex items-left -ml-2 sm:-ml-4">
              <Link
                to="/"
                className="group relative flex items-center"
              >
                {/* Logo container glow */}
                <div className="absolute -inset-4 rounded-full bg-slate-900/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                <img
                  src={logoUrl}
                  alt="Avenyx"
                  className="relative h-14 w-auto object-contain mix-blend-multiply transition-all duration-300 group-hover:scale-[1.03]"
                />
              </Link>
            </div>

            {/* =================================================
                RIGHT SIDE ACTIONS
            ================================================== */}

            <div className="flex items-center gap-2 sm:gap-3">

              {/* =================================================
                  ACCOUNT
              ================================================== */}

              {userId ? (
                <div className="relative">

                  <button
                    onMouseEnter={() => setShowAccountMenu(true)}
                    className="group flex items-center gap-2 rounded-xl border border-slate-900/15 bg-white/60 px-2.5 py-2 text-slate-800 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-slate-900/30 hover:bg-white hover:text-slate-950 hover:shadow-md sm:px-3"
                  >

                    <div className="relative">
                      <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 shadow-md">
                        <User className="h-4.5 w-4.5 text-white" />
                      </div>
                    </div>

                    <div className="hidden flex-col items-start sm:flex">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Account
                      </span>

                      <span className="text-sm font-bold text-slate-900">
                        My Account
                      </span>
                    </div>

                    <ChevronDown
                      className={`hidden h-4 w-4 text-slate-600 transition-transform duration-300 sm:block ${
                        showAccountMenu ? "rotate-180" : ""
                      }`}
                    />

                  </button>

                  {/* =================================================
                      ACCOUNT DROPDOWN
                  ================================================== */}

                  {showAccountMenu && (
                    <div
                      className="absolute right-0 mt-3 w-[310px] overflow-hidden rounded-2xl border border-slate-950/15 bg-slate-900/95 text-white shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-3xl transition-all duration-200"
                      onMouseEnter={() => setShowAccountMenu(true)}
                      onMouseLeave={() => {
                        setTimeout(() => {
                          setShowAccountMenu(false);
                        }, 200);
                      }}
                    >

                      <div className="relative border-b border-white/[0.08] px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20">
                            <User className="h-5 w-5 text-white" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white">
                              Welcome back!
                            </p>
                            <p className="mt-0.5 truncate text-xs text-gray-400">
                              {user?.email}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-2">
                        <Link
                          to="/profile"
                          className="group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200 hover:bg-blue-500/[0.08]"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/10 bg-blue-500/10 transition-colors group-hover:bg-blue-500/20">
                            <User className="h-4.5 w-4.5 text-blue-400" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-200 transition-colors group-hover:text-white">
                              My Profile
                            </p>
                            <p className="text-xs text-gray-500">
                              Manage your account
                            </p>
                          </div>
                        </Link>

                        <Link
                          to="/orders"
                          className="group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200 hover:bg-blue-500/[0.08]"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/10 bg-blue-500/10 transition-colors group-hover:bg-blue-500/20">
                            <Package className="h-4.5 w-4.5 text-blue-400" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-200 transition-colors group-hover:text-white">
                              My Orders
                            </p>
                            <p className="text-xs text-gray-500">
                              Track your purchases
                            </p>
                          </div>
                        </Link>

                        <Link
                          to="/invoices"
                          className="group flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200 hover:bg-blue-500/[0.08]"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/10 bg-blue-500/10 transition-colors group-hover:bg-blue-500/20">
                            <FileText className="h-4.5 w-4.5 text-blue-400" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-200 transition-colors group-hover:text-white">
                              My Invoices
                            </p>
                            <p className="text-xs text-gray-500">
                              View your invoices
                            </p>
                          </div>
                        </Link>

                        <div className="mt-2 border-t border-white/[0.08] pt-2">
                          <button
                            onClick={logout}
                            className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200 hover:bg-red-500/[0.08]"
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-400/10 bg-red-500/10 transition-colors group-hover:bg-red-500/20">
                              <LogOut className="h-4.5 w-4.5 text-red-400" />
                            </div>
                            <span className="text-sm font-medium text-red-400 transition-colors group-hover:text-red-300">
                              Logout
                            </span>
                          </button>
                        </div>
                      </div>

                    </div>
                  )}

                </div>
              ) : (
                <>
                  {/* =================================================
                      LOGIN
                  ================================================== */}

                  <button
                    onClick={onOpenLogin}
                    className="group flex items-center gap-2 rounded-xl border border-blue-600/30 bg-white/60 px-3.5 py-2.5 text-blue-700 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-md sm:px-4"
                  >
                    <LogIn className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
                    <span className="text-sm font-semibold">
                      Login
                    </span>
                  </button>

                  {/* =================================================
                      SIGN UP
                  ================================================== */}

                  <button
                    onClick={onOpenSignup}
                    className="group flex items-center gap-2 rounded-xl border border-emerald-600/30 bg-emerald-600 px-3.5 py-2.5 text-white shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-emerald-700 hover:bg-emerald-700 hover:shadow-md sm:px-4"
                  >
                    <UserPlus className="h-4.5 w-4.5 transition-transform duration-300 group-hover:scale-110" />
                    <span className="text-sm font-semibold">
                      Sign Up
                    </span>
                  </button>
                </>
              )}

              {/* =================================================
                  CART
              ================================================== */}

              <button
                onClick={() => setIsCartOpen(true)}
                aria-label="Shopping cart"
                className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-900/15 bg-white/60 text-slate-800 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-slate-900/30 hover:bg-white hover:text-slate-950 hover:shadow-md"
              >
                <ShoppingCart className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />

                {getTotalItems() > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#DCE4E7] bg-gradient-to-r from-blue-600 to-indigo-600 px-1 text-[10px] font-bold text-white shadow-md">
                    {getTotalItems()}
                  </span>
                )}
              </button>

            </div>

          </div>
        </div>
      </nav>

      {/* =====================================================
          WELCOME MODAL
      ====================================================== */}

      {showWelcome && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/[0.15] bg-slate-900/90 p-7 text-white shadow-[0_25px_80px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
            <button
              onClick={() => setShowWelcome(false)}
              aria-label="Close welcome message"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-gray-400 transition-all duration-200 hover:bg-white/[0.10] hover:text-white"
            >
              ✕
            </button>

            <div className="relative">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.07] p-2.5 shadow-lg backdrop-blur-xl">
                  <img
                    src={logoUrl}
                    alt="Welcome"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400">
                    Welcome Back
                  </p>
                  <AlertTitle className="text-xl font-bold text-white sm:text-2xl">
                    Welcome {user?.name}!
                  </AlertTitle>
                </div>
              </div>

              <AlertDescription className="text-base leading-relaxed text-gray-300">
                We're glad to see you again. Discover something you love,
                explore the latest trends, and enjoy your shopping experience
                with us.
              </AlertDescription>

              <button
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-400 hover:to-indigo-500 hover:shadow-blue-500/30"
                onClick={() => setShowWelcome(false)}
              >
                <Sparkles className="h-4 w-4" />
                Start Discovering
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          CART MODAL
      ====================================================== */}

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        basketData={basketData}
      />
    </>
  );
};