import "dotenv/config";
import app from "./app.js";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import generateCaption from "./services/ai.services.js";

app.use(cors());

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});
const chatHistory = [
  // {
  //   role: "user",
  //   parts: [{ text: "what is your name" }, {
  //     role: "model",
  //     parts: [{ text: "my name is Hamza Babar" }]
  //   }]
  // }
];

io.on("connection", (socket) => {
  console.log("A user connected");
  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
  socket.on("ai-message", async (data) => {
    chatHistory.push({
      role: "user",
      path: [{ text: data.prompt }]
    })

    const response = await generateCaption(chatHistory);
    chatHistory.push({
      role: "model",
      path: [{ text: response }]
    })
    socket.emit("ai-message-response", response)
  })


})
httpServer.listen(3000, () => {
  console.log("Server is running on port 3000");
});
