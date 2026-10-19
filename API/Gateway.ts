import express, { Request, Response } from "express";
import cors from "cors";

const threeServer = [
  "http://localhost:8001",
  "http://localhost:8002",
  "http://localhost:8003",
];

let currentIndex = 0;

function testRoundRobin(): string {
  const server = threeServer[currentIndex];
  currentIndex = (currentIndex + 1) % threeServer.length;
  return server;
}

async function sendToServer(path: string, method = "GET", body?: unknown) {
  const target = testRoundRobin();
  const url = target + path;

  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json();
  return { target, status: response.status, data };
}


// ---------- olo API ----------
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req:Request,res:Response) =>{
    res.json({
        message:"Gatway"
    });  
});

app.post("/users", async (req: Request, res: Response) => {
  try {
    const result = await sendToServer("/users", "POST", req.body);
    res.status(result.status).json(result.data);
  } catch (error) {
    console.error(error);
    res.status(502).json({ message: "Server ปลายทางไม่ตอบสนอง" });
  }
});

app.listen(8000, () => console.log("Gateway running on port 8000"));