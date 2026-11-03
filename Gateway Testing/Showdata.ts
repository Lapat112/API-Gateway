import express, { Request, Response } from "express";
import cors from "cors";
import { Pool } from "pg";

export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "postgres",
  password: "lapat2545",
  port: 5432,
});
const app = express();


app.use(cors());
app.use(express.json());

let receivedData: any = null;

app.get("/", (req, res) => {
  res.json({
    message: "API Showdata testing  ON  : /input = showdata"
  });
});


app.post("/getinput", (req: Request, res: Response) => {

    console.log("=== [7023] RECEIVED ===");
    console.log("content-type:", req.headers["content-type"]);
    console.log("body:", req.body);

    receivedData = req.body;

    res.json({
        message: "Gateway Received Data",
        data: receivedData
    });

});

app.get("/input", (req: Request, res: Response) => {

    console.log("=== [7023] GET /input ===");
    console.log("receivedData:", receivedData);

    if (!receivedData) {
        return res.status(404).json({
            message: "ยังไม่มีข้อมูลที่ส่งมา",
            data: null
        });
    }

    res.json({
        message: "Gateway Data",
        data: receivedData
    });

});

app.listen(9000, () => {
  console.log("Server running at http://localhost:9000");
});