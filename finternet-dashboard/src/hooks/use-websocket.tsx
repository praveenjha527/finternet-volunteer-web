/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useState, useEffect, useRef } from "react";

interface UseWebSocketOptions {
  url: string;
  onMessage?: (data: any) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onError?: (error: Event) => void;
  enabled?: boolean;
  reconnectInterval?: number;
  reconnectAttempts?: number;
  simulateInterval?: number; // For demo purposes only
}

export function useWebSocket({
  url,
  onMessage,
  onOpen,
  onClose,
  onError,
  enabled = true,
  reconnectInterval = 3000,
  reconnectAttempts = 5,
  simulateInterval,
}: UseWebSocketOptions) {
  const [isConnected, setIsConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState<any>(null);
  const [reconnectCount, setReconnectCount] = useState(0);

  const socketRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const simulateIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // For demo purposes - simulate WebSocket messages
  useEffect(() => {
    if (simulateInterval && onMessage) {
      simulateIntervalRef.current = setInterval(() => {
        const mockData = { timestamp: new Date().toISOString() };
        setLastMessage(mockData);
        onMessage(mockData);
      }, simulateInterval);

      return () => {
        if (simulateIntervalRef.current) {
          clearInterval(simulateIntervalRef.current);
        }
      };
    }
  }, [simulateInterval, onMessage]);

  // In a real app, this would connect to a real WebSocket
  useEffect(() => {
    if (!enabled || simulateInterval) return;

    const connect = () => {
      try {
        const socket = new WebSocket(url);

        socket.onopen = () => {
          setIsConnected(true);
          setReconnectCount(0);
          if (onOpen) onOpen();
        };

        socket.onmessage = (event) => {
          const data = JSON.parse(event.data);
          setLastMessage(data);
          if (onMessage) onMessage(data);
        };

        socket.onclose = () => {
          setIsConnected(false);
          if (onClose) onClose();

          // Attempt to reconnect
          if (reconnectCount < reconnectAttempts) {
            reconnectTimeoutRef.current = setTimeout(() => {
              setReconnectCount((prev) => prev + 1);
              connect();
            }, reconnectInterval);
          }
        };

        socket.onerror = (error) => {
          if (onError) onError(error);
        };

        socketRef.current = socket;
      } catch (error) {
        console.error("WebSocket connection error:", error);
      }
    };

    connect();

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }

      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, [
    url,
    enabled,
    onMessage,
    onOpen,
    onClose,
    onError,
    reconnectAttempts,
    reconnectInterval,
    reconnectCount,
    simulateInterval,
  ]);

  return {
    isConnected,
    lastMessage,
    reconnectCount,
  };
}
