
// Import required packages
import express from "express"; // Web framework for handling HTTP requests and serving static files
import { createServer } from "http"; // Built-in Node.js module to create an HTTP server
import { Server } from "socket.io"; // Real-time bidirectional communication library (WebSockets)
import { YSocketIO } from "y-socket.io/dist/server"; // Bridges Yjs (CRDT for collaborative editing) with Socket.IO
import path from "path"; // Built-in Node.js utility for working with file and directory paths
import { fileURLToPath } from "url"; // Helper to convert ES module URL to a standard file path

// Initialize the Express application
const app = express();

// Get the current file path and directory name (needed because ES modules don't have __dirname by default)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware: automatically parse incoming JSON request bodies
app.use(express.json());

// Serve the built React frontend static files located in the "public" folder
app.use(express.static(path.join(__dirname, "public")));

// Create an HTTP server wrapping the Express app (required so Socket.IO can attach to it)
const httpServer = createServer(app);

// Initialize Socket.IO on top of the HTTP server with CORS enabled for all origins
const io = new Server(httpServer, {
    cors: {
        origin: "*", // Allow connections from any domain
        methods: ["GET", "POST"] // Allowed HTTP methods for CORS
    }
});

// Initialize Y-Socket.IO to sync collaborative document edits and user awareness across clients
const ySocketIO = new YSocketIO(io);
ySocketIO.initialize();

// Health check endpoint (useful for AWS/Docker load balancers to verify the server is alive)
app.get("/health", (req, res) => {
    res.status(200).json({
        message: "ok",
        success: true
    });
});

// Start listening on port 3000 on all network interfaces (0.0.0.0 is required for Docker containers)
httpServer.listen(3000, "0.0.0.0", () => {
    console.log("Server is running on port 3000");
});

