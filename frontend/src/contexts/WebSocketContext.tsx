// frontend/src/contexts/WebSocketContext.tsx
import { LoadingSpinner } from "@/components/LoadingSpinner/LoadingSpinner";
import { createContext, useContext, useEffect, useRef, useState, ReactNode } from "react";
import { io, Socket } from "socket.io-client";

type SocketOrNull = Socket | null;

// Use `undefined` default so we can detect "provider missing" vs "provider present but socket is null".
const WebSocketContext = createContext<SocketOrNull | undefined>(undefined);

interface WebSocketProviderProps {
  children: ReactNode;
}

export const WebSocketProvider = ({ children }: WebSocketProviderProps) => {
  const [loading, setLoading] = useState(true);
  const socketRef = useRef<SocketOrNull>(null);

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");

    if (!token) {
      console.warn("[WebSocket] No JWT token found in localStorage — running without WebSocket.");
      setLoading(false);
      return;
    }

    console.log("[WebSocket] Connecting to basket-service with token...");

    const socket = io("ws://localhost:3001", {
      transports: ["websocket"],
      timeout: 5000,
      reconnectionAttempts: 3,
      auth: { token },
    });

    socketRef.current = socket;

    const onConnect = () => {
      console.log("[WebSocket] Connected:", socket.id);
      setLoading(false);
    };

    const onConnectError = (err: any) => {
      console.error("[WebSocket] Connection failed:", err?.message ?? err);
      setLoading(false);
    };

    const onDisconnect = (reason: string) => {
      console.warn("[WebSocket] Disconnected:", reason);
    };

    socket.on("connect", onConnect);
    socket.on("connect_error", onConnectError);
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("connect", onConnect);
      socket.off("connect_error", onConnectError);
      socket.off("disconnect", onDisconnect);
      try { socket.disconnect(); } catch (e) {}
      socketRef.current = null;
    };
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return <WebSocketContext.Provider value={socketRef.current}>{children}</WebSocketContext.Provider>;
};

// Hook returns Socket | null. Only throws when provider itself is missing.
export function useWebSocket(): SocketOrNull {
  const ctx = useContext(WebSocketContext);
  if (ctx === undefined) {
    throw new Error("[useWebSocket] Must be used within WebSocketProvider.");
  }
  return ctx;
}
