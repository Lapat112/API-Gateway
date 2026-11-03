import express, { Request, Response } from "express";
import rateLimit from "express-rate-limit";
import { dataStore } from "./Creerhub/DataStore";
import { Validation_Upload } from "./Creerhub/Security";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const loginLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many login attempts. Please try again later.",
    },
});

app.get("/", (req: Request, res: Response) => {
    res.json({
        message: "Gateway Running"
    });
});

// upload → validation → ส่งต่อไป 7023 (จบในครั้งเดียว)
app.post("/Creerhub/Upload/C_W", loginLimiter, async (req: Request, res: Response) => {

    console.log("=== [7001] UPLOAD ===");
    console.log("content-type:", req.headers["content-type"]);
    console.log("body:", req.body);

    dataStore.CreerhubUpload = req.body;

    const result =  Validation_Upload ();
    dataStore.CreerhubResult = result;

    console.log("validation result:", result);

    try {

        const response = await fetch("http://localhost:9000/getinput", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(result)
        });

        console.log("backend status:", response.status);

        if (!response.ok) {
            return res.status(response.status).json({
                message: "Backend Error",
                status: response.status
            });
        }

        const backend = await response.json();

        res.json({
            message: "SE_API",
            result,
            backend
        });

    } catch (error) {

        console.error("Forward Error:", error);

        res.status(502).json({
            message: "Cannot connect to backend",
            error: error instanceof Error ? error.message : "Unknown Error"
        });

    }
});



app.listen(8001, () => {
    console.log("Gateway running on port 8001");
});