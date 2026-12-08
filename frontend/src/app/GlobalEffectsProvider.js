"use client";
import { useAuth } from "@/context/AuthContext";
import { NotReadNotificationsCount } from "@/lib/notifications";
import { setUnreadCount } from "@/toolkit/notificationsSlice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { io } from "socket.io-client";
import { toast } from "sonner";

export default function GlobalEffectsProvider({ children }) {
  const dispatch = useDispatch();
  const { user } = useAuth(); 
  useEffect(() => {
    fetchData()
  }, [])
  const fetchData = async () => {
    if (!user) return; 
    const responce = await NotReadNotificationsCount();
    dispatch(setUnreadCount(responce.data.count));
  }
  useEffect(() => {
    if (!user) return; 

    const socket = io("http://localhost:5000", {
      transports: ["websocket"],
    });
    socket.emit("registerUser", user.id);
    socket.on("poll_closed", (data) => {
      console.log("Poll closed event received:", data);
      const words = data.pollName.split(" ");
      const truncated =
        words.length > 5 ? words.slice(0, 5).join(" ") + "..." : data.pollName;

      toast(`Poll ended: "${truncated}"`);
      dispatch(setUnreadCount(data.count));
    });

    return () => {
      socket.disconnect();
    };
  }, [user]);

  return children;
}
