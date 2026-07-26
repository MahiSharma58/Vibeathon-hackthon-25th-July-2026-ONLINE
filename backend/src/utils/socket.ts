import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";

let io: Server | null = null;

export function initSocket(server: HttpServer) {
  io = new Server(server, {
    cors: { origin: process.env.FRONTEND_URL || "http://localhost:3000", credentials: true },
  });

  io.on("connection", (socket: Socket) => {
    socket.on("join:restaurant", (restaurantId: string) => {
      socket.join(`restaurant:${restaurantId}`);
    });
  });

  return io;
}

export function getIo(): Server | null {
  return io;
}
