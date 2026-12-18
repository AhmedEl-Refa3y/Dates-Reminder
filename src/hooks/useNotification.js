import { useCallback } from "react";

export function useNotification() {
  const requestPermission = useCallback(async () => {
    if (!("Notification" in window)) {
      console.log("هذا المتصفح لا يدعم الإشعارات");
      return;
    }

    if (
      Notification.permission !== "granted" &&
      Notification.permission !== "denied"
    ) {
      await Notification.requestPermission();
    }
  }, []);

  const showNotification = useCallback((title, body) => {
    if (Notification.permission === "granted") {
      new Notification(title, {
        body,
        icon: "/vite.svg",
        badge: "/vite.svg",
      });
    }
  }, []);

  return { requestPermission, showNotification };
}
