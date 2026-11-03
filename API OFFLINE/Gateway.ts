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
  // ★ เพิ่มใหม่: วนลองได้สูงสุดเท่าจำนวนเซิร์ฟเวอร์ (3 ครั้ง)
  for (let attempt = 0; attempt < threeServer.length; attempt++) {
    const target = testRoundRobin();
    const url = target + path;

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      });

      const data = await response.json();

      console.log(`[OK] ${target}`);
      return { target, status: response.status, data };
    } catch (error) {
      console.error(`[DOWN] ${target} error ${(error as Error).message}`);

      // ★ เพิ่มใหม่: ไม่ throw แล้ว ปล่อยให้ลูปวนไปลองตัวถัดไป
    }
  }

  // ★ เพิ่มใหม่: ลองครบทุกตัวแล้วยังพังหมด ค่อยโยน error ให้ route ตอบ 502
  throw new Error("ALL_SERVERS_DOWN");
}

// ---------- olo API ----------
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Gatway" });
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

app.listen(8005, () => console.log("Gateway running on port 8005"));