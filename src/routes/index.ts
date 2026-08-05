import { Hono } from "hono"; //M
//import { serveStatic } from "hono/bun"; //M

const app = new Hono(); 

// Serve static files
//app.use("/public/*", serveStatic({ root: "./" })); //M
//app.use("/css/*", serveStatic({ root: "./public" }));  //M
// app.use("/js/*", serveStatic({ root: "./public" }));  //M

// Home route - serve the main HTML file
//app.get("/", serveStatic({ path: "./public/index.html" })); //M

export default app; 
