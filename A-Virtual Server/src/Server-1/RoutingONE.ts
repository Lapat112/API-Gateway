import express, { Request, Response } from "express";
import rateLimit from "express-rate-limit";
import { dataStore } from "../DataStore";
import { Validation_Upload } from "./src/Security";
import {RateLimit} from "./src/Ratelimit"
import cors from "cors";
import helmet from "helmet";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());


app.get("/", (req: Request, res: Response) => {
    res.json({
        message: "Gateway Running"
    });
});




/* Show zone */
app.get("/Showdatausers", async (req, res) => {
    try {
        const response = await fetch(
            "http://localhost:9501/Showdatausers"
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
            "http://localhost:9501/ShowCv/User"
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



/*Upload Zone*/
app.post("/Creerhub/Upload/C_W", RateLimit,async (req: Request, res: Response) => {

    
    dataStore.CreerhubUpload = req.body;

    const result =  Validation_Upload ();
    dataStore.CreerhubResult = result;

    console.log("validation result:", result);

    try {

        const response = await fetch("http://localhost:9500/getinput", {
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
/*END Upload zone */




/*  History zone */
app.get("/Creerhub/User/ShowHistory", async (req: Request, res: Response) => {
    try {
        const id = String(req.query.Id ?? "");

        if (!id || id === "null") {
            return res.status(400).json({ message: "Missing Id" });
        }

        const response = await fetch(
            `http://localhost:9502/History/users?Id=${encodeURIComponent(id)}`
        );

        if (!response.ok) {
            return res
                .status(response.status)
                .json({ message: "Backend API Error" });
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
/*END History zone */

/* Delete  History zone */
app.delete("/Creerhub/User/DeleteHistory/:id", async (req: Request, res: Response) => {
    try {
        const itemId = Number(req.params.id);

        if (!Number.isInteger(itemId) || itemId <= 0) {
            return res.status(400).json({ message: "Invalid Id" });
        }

        const response = await fetch(
            `http://localhost:9502/History/Delete/${itemId}`,
            { method: "DELETE" }
        );

        if (!response.ok) {
            return res
                .status(response.status)
                .json({ message: "Backend API Error" });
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
/*END Delete  History zone */



app.get("/fixCv/User", async (req: Request, res: Response) => {
    try {
        const response = await fetch(
            "http://localhost:9501/fixCv/User"
        );

        if (!response.ok) {
            throw new Error("Backend API Error");
        }

        const dataFixCv = await response.json();

        res.json(dataFixCv);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "ส่งคำขอไปยังส่วนที่ 3 ไม่สำเร็จ"
        });
    }
});









/*  fix zone */
// [แก้ #1] เปลี่ยนจาก app.post("/Creerhub/fix/cv", ...) เป็น app.put("/Creerhub/fix/cv/:id", ...)
//          ให้ตรงกับที่ front ส่งมา (PUT /Creerhub/fix/cv/10)
app.put("/Creerhub/fix/cv/:id", RateLimit,async (req: Request, res: Response) => {

    // [แก้ #2] ดึง id จาก URL  เดิมใช้ ${id} โดยไม่มีตัวแปรนี้อยู่จริง
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: "Invalid Id" });
    }

    
    dataStore.CreerhubUpload = req.body;

    const result =  Validation_Upload ();
    dataStore.CreerhubResult = result;

    console.log("validation result:", result);

    try {

        // [แก้ #3] เปลี่ยน method จาก POST เป็น PUT ให้ตรงกับ backend (@app.put("/fix/putrun/{id}"))
        const response = await fetch(`http://localhost:9502/fix/putrun/${id}`, {
            method: "PUT",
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