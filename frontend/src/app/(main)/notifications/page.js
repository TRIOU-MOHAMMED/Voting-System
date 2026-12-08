"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bell, Check, Trash2 } from "lucide-react";
import { DeleteNotification, getUserNotifications, MarkAllNotificationAsRead, MarkNotificationAsRead } from "@/lib/notifications";
import Notification from "@/components/Notification";
import { useRouter } from "next/navigation";
import NotificationOverlay from "@/components/NotificationOverlay";
import { useAuth } from "@/context/AuthContext";
import { io } from "socket.io-client";
import { useDispatch } from "react-redux";
import { DecrementUnreadCount, setUnreadCount } from "@/toolkit/notificationsSlice";
export default function NotificationList() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const [notifications, setNotifications] = useState([]);
  const [selectedNotification, setSelectedNotification] = useState(null);
  useEffect(() => {
    fetchNotifications();
  }, []);

  useEffect(() => {
    if (!user) return;

    const socket = io("http://localhost:5000", {
      transports: ["websocket"],
    });
    socket.emit("registerUser", user.id);
    socket.on("poll_closed", (data) => {
      setNotifications((prev) => [data.notification,...prev]);
    });
    return () => {
      socket.disconnect();
    };
  }, [user]);
  
  const fetchNotifications = async ()=>{
    const response = await getUserNotifications();
    console.log(response)
    const Notifications = response.data.notifications;
    setNotifications(Notifications);
  }

  const markAsRead = async (id,is_read) => {
    await MarkNotificationAsRead(id);
    if (!is_read) dispatch(DecrementUnreadCount())
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === id ? { ...notif, is_read: true } : notif
      )
    );
  };

  const deleteNotification = async (id,is_read) => {
    await DeleteNotification(id);
    if (!is_read) dispatch(DecrementUnreadCount());
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
  };

  const markAllAsRead = async () => {
    await MarkAllNotificationAsRead()
    dispatch(setUnreadCount(0));
    setNotifications((prev) =>
      prev.map((notif) => ({ ...notif, is_read: true }))
    );
  };
 const showNofication = (notification) => {
   markAsRead(notification.id, notification.is_read);
   setSelectedNotification(notification);
  };
  const closeNotification = () => {
    setSelectedNotification(null);
  };

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <>
      <NotificationOverlay
        isOpen={!!selectedNotification}
        onClose={closeNotification}
        notification={selectedNotification}
      />
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="flex flex-row items-center justify-between border-b">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
              <Bell className="size-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl">Notifications</CardTitle>
              {unreadCount > 0 && (
                <p className="text-sm text-muted-foreground">
                  {unreadCount} non {unreadCount === 1 ? "lue" : "lues"}
                </p>
              )}
            </div>
          </div>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllAsRead}>
              <Check className="size-4" />
              <span className="hidden md:block">Tout marquer comme lu</span>
              <span className="block md:hidden">Tout lu</span>
            </Button>
          )}
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[500px]">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
                <div className="flex size-16 items-center justify-center rounded-full bg-muted mb-4">
                  <Bell className="size-8 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Aucune notification
                </p>
              </div>
            ) : (
              <div className="divide-y">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    onClick={() => showNofication(notification)}
                    className="cursor-pointer"
                  >
                    <Notification
                      notification={notification}
                      markAsRead={markAsRead}
                      deleteNotification={deleteNotification}
                    />
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </>
  );
}
