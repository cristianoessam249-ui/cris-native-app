import { io } from "socket.io-client";

// استبدل الرابط برابط السيرفر الحالي أو الثابت عند الاختبار
export const SERVER_URL = "https://electoral-budget-inline-inner.trycloudflare.com";

export const socket = io(SERVER_URL, {
  transports: ["websocket", "polling"],
  autoConnect: false,
});
