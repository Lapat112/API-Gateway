import express, { Request, Response } from "express";
import rateLimit from "express-rate-limit";
import { dataStore, ProductStore, SellProduct } from "../../../DataStore";
import { Validation_ProductStore, Validation_Upload, Validation_SellProduct } from "../Security/Validation";
import { RateLimit } from "../Security/Ratelimit";
const router = express.Router();

/******************** WarehouseManager ********************/
router.post("/Gateway/SellProduct", RateLimit, async (req: Request, res: Response) => {
    console.log("========== SellProduct Endpoint Called ==========");
    // รับข้อมูลจาก React
    const { Name, quantitysold, calculatedProfit, day } = req.body;
    console.log("ชื่อสินค้า:", Name);
    console.log("จำนวนสินค้าที่ขาย:", quantitysold);
    console.log("กำไร:", calculatedProfit);
    console.log("วัน/เดือน/ปี:", day);
    // เก็บข้อมูลลง SellProduct
    SellProduct.SellProductUpload = req.body;
    // Validation
    const result = Validation_SellProduct();
    // เก็บผล Validation
    SellProduct.SellProductResult = result;
    // แสดงผลหลัง Validate
    console.log("========== SellProduct Validation Result ==========");
    console.log(SellProduct.SellProductResult);
    // ถ้า Validation ไม่ผ่าน ให้หยุด
    if (result.Status !== "success") {
        return res.status(400).json({
            message: "Validation Failed",
            result: SellProduct.SellProductResult
        });
    }
    // ส่งข้อมูลไป FastAPI Port 9500
    try {
        const response = await fetch("http://localhost:9500/SellProduct", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(result.RawData)
        });
        const fastApiResult = await response.json();
        console.log("========== FastAPI Result ==========");
        console.log(fastApiResult);
        if (!response.ok) {
            return res.status(502).json({
                message: "FastAPI Failed",
                result: fastApiResult
            });
        }
        return res.status(200).json({
            message: "Validation Success",
            result: result,
            FastAPI: fastApiResult
        });
    } catch (error) {
        console.log("FastAPI Connection Error:", error);
        return res.status(502).json({
            message: "Cannot connect to FastAPI",
            result: result
        });
    }
});

export default router;