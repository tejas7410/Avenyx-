import { useState } from "react";
import { Navbar } from "./components/Navbar/Navbar";
import { Footer } from "./components/Footer/Footer";
import RouterComponent from "./router";
import { CartProvider } from "./contexts/CartContext";
import { AuthProvider } from "./contexts/AuthContext";
import { BrowserRouter } from "react-router-dom";
import { Bounce, ToastContainer } from "react-toastify";
import { WebSocketProvider } from "./contexts/WebSocketContext";
import { AuthModal } from "./components/Auth/AuthModal"; // Make sure path is correct

const App = () => {
  // Global modal state
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
      <AuthProvider>
        <WebSocketProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col bg-gray-50">
              
              {/* Pass triggers to Navbar */}
              <Navbar 
                onOpenLogin={() => setIsLoginOpen(true)}
                onOpenSignup={() => setIsSignupOpen(true)}
              />
              
              <main className="flex-grow container mx-auto px-4 py-8">
                {/* Pass login trigger to Router for protected routes */}
                <RouterComponent onOpenLoginModal={() => setIsLoginOpen(true)} />
              </main>
              
              <Footer />
              
              {/* Global Auth Modals */}
              <AuthModal
                isOpen={isLoginOpen}
                onClose={() => setIsLoginOpen(false)}
                type="login"
              />
              <AuthModal
                isOpen={isSignupOpen}
                onClose={() => setIsSignupOpen(false)}
                type="register"
              />
            </div>
          </CartProvider>
        </WebSocketProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;