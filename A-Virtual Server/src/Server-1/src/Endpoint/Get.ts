
import express, { Request, Response } from "express";
import { RateLimit } from "../Security/Ratelimit";

const router = express.Router();

/******************** WarehouseManager ********************/

router.get("/Gateway/Dashbord/Profit", RateLimit, async (req: Request, res: Response) => {
    console.log("========== Get Sales History Endpoint Called ==========");
    try {
        // ดึงข้อมูลจาก FastAPI Port 9501
        const response = await fetch("http://localhost:9501/Dashbord/Profit", {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });

        const fastApiResult = await response.json();

        console.log("========== FastAPI Sales History Result ==========");
        console.log(fastApiResult);

        // ตรวจสอบผลลัพธ์จาก FastAPI
        if (!response.ok) {
            return res.status(502).json({
                message: "FastAPI Failed",
                result: fastApiResult
            });
        }

        // ส่งข้อมูลไป Frontend
        return res.status(200).json({
            message: "Get Sales History Success",
            result: fastApiResult
        });

    } catch (error) {
        console.log("FastAPI Connection Error:", error);

        return res.status(502).json({
            message: "Cannot connect to FastAPI"
        });
    }
});

export default router;
