import express, { Request, Response } from "express";
import rateLimit from "express-rate-limit";
import { dataStore } from "../DataStore";
import { Validation_Upload } from "./src/Security";
import {RateLimit} from "./src/Ratelimit"
import cors from "cors";
import helmet from "helmet";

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





app.get("/", (req:Request, res:Response) => {
  res.json({
    message: "Server 2"
  });
});


/* Show zone */
app.get("/Showdatausers", async (req:Request, res:Response) => {
    try {
        const response = await fetch(
            "http://localhost:9500/Showdatausers"
        );

        if (!response.ok) {
            throw new Error("Backend API Error");
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "ส่งคำขอไปยังส่วนที่ 3 ไม่สำเร็จ"
        });
    }
});


app.get("/ShowCv/User", async (req:Request, res:Response) => {
    try {
        const response = await fetch(
            "http://localhost:9500/ShowCv/User"
        );

        if (!response.ok) {
            throw new Error("Backend API Error");
        }

        const dataCv = await response.json();

        res.json(dataCv);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "ส่งคำขอไปยังส่วนที่ 3 ไม่สำเร็จ"
        });
    }
});



/*END Show zone */





app.listen(8002, () => {
  console.log("Server running at http://localhost:8002");
});