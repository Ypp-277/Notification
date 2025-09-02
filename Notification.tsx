import { Bell, Info, CheckCircle, AlertTriangle, Calendar } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";

interface Notification {
  id: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: "info" | "success" | "warning" | "event";
  link?: string;
}


const Notifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      message: "Welcome to Orbi UIT 🎉",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: false,
      type: "info",
    },
    {
      id: "2",
      message: "Your profile is 80% complete, update it now ✨",
      timestamp: new Date(Date.now() - 1000 * 60 * 10).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), // 10m ago
      read: false,
      type: "success",
    },
    {
      id: "3",
      message: "New event: Hackathon this weekend 🚀",
      timestamp: new Date(Date.now() - 1000 * 60 * 60).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), // 1h ago
      read: true,
      type: "event",
    },
  ]);

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Simulate incoming notifications
  useEffect(() => {
    const interval = setInterval(() => {
      const newNotif: Notification = {
        id: Date.now().toString(),
        message: "You have a new message 🚀",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        read: false,
        type: "info",
      };
      setNotifications((prev) => [newNotif, ...prev]);
    }, 20000); // every 20s for demo

    return () => clearInterval(interval);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  // Choose icon by type
  const renderIcon = (type: Notification["type"]) => {
    switch (type) {
      case "info":
        return <Info className="h-4 w-4 text-blue-500" />;
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case "event":
        return <Calendar className="h-4 w-4 text-orange-500" />;
      default:
        return <Info className="h-4 w-4 text-gray-400" />;
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="hover:bg-accent/50 transition-all duration-200 hover:scale-105 relative"
      >
        <Bell className={`h-5 w-5 ${unreadCount > 0 ? "animate-bounce text-primary" : ""}`} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </Button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-background border border-border/40 rounded-xl shadow-lg overflow-hidden z-50">
          <div className="flex justify-between items-center px-4 py-2 border-b border-border/40">
            <span className="font-medium">Notifications</span>
            <div className="flex gap-3 text-xs">
              {unreadCount > 0 && (
                <button onClick={markAllAsRead} className="text-primary hover:underline">
                  Mark all as read
                </button>
              )}
              {notifications.length > 0 && (
                <button onClick={clearAll} className="text-primary hover:underline">
                  Clear all
                </button>
              )}
            </div>
          </div>
          <div className="max-h-72 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-sm text-muted-foreground">
                <Bell className="h-6 w-6 mx-auto mb-2 opacity-50" />
                No notifications yet
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`flex items-start gap-3 px-4 py-3 text-sm cursor-pointer hover:bg-accent/50 transition ${
                    notif.read ? "text-muted-foreground" : "font-medium"
                  }`}
                  onClick={() =>
                    setNotifications((prev) =>
                      prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
                    )
                  }
                >
                  {renderIcon(notif.type)}
                  <div className="flex-1">
                    <div>{notif.message}</div>
                    <div className="text-xs text-muted-foreground">{notif.timestamp}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;
