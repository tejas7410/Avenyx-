import { X } from "lucide-react";
import { useState, useEffect } from "react";
import { Login } from "./Login";
import { Signup } from "./Signup";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "login" | "register";
}

export const AuthModal = ({ isOpen, onClose, type }: AuthModalProps) => {
  // 1. Internal state to manage which view is currently active
  const [currentView, setCurrentView] = useState<"login" | "register">(type);

  // 2. Sync internal state with the prop whenever the modal opens
  // This ensures if a user explicitly clicks "Sign Up" in the Navbar, it opens to Signup.
  useEffect(() => {
    if (isOpen) {
      setCurrentView(type);
    }
  }, [isOpen, type]);

  // 3. Internal function to toggle between views
  const handleSwitch = () => {
    setCurrentView((prev) => (prev === "login" ? "register" : "login"));
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm transition-opacity"
      onClick={handleBackdropClick}
    >
      <div 
        className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-[0_20px_70px_rgba(0,0,0,0.4)] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()} 
      >
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 opacity-10 pointer-events-none" />

        <div className="relative p-8">
          <button
            onClick={onClose}
            className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>

          {/* ==========================================
              INTERNAL ROUTER LOGIC
          =========================================== */}
          {currentView === "login" ? (
            <Login 
              onClose={onClose} 
              onSwitch={handleSwitch} // Passes the toggle function to Login
            />
          ) : (
            <Signup 
              onClose={onClose} 
              onSwitch={handleSwitch} // Passes the toggle function to Signup
            />
          )}
        </div>
      </div>
    </div>
  );
};