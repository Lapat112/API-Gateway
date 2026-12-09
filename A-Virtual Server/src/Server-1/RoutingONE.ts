import express, { Request, Response } from "express";
import rateLimit from "express-rate-limit";
import { dataStore, ProductStore, SellProduct } from "../DataStore";
import { Validation_ProductStore, Validation_Upload, Validation_SellProduct } from "./src/Security/Validation";
import { RateLimit } from "./src/Security/Ratelimit";
import cors from "cors";
import helmet from "helmet";
import RORouter from "./src/Endpoint/UploadAndDelete";
import DashbordRouter from "./src/Endpoint/Get";




const app = express();
const router = express.Router();


app.use(cors());
app.use(helmet());
app.use(express.json());




app.get("/", (req: Request, res: Response) => {
    res.json({
        message: "Gateway Running"
    });
});



app.use(RORouter);


//This way
app.use(DashbordRouter);







/************************** CarrerHub **************************/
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

app.put("/Creerhub/fix/cv/:id", RateLimit,async (req: Request, res: Response) => {


    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: "Invalid Id" });
    }

    
    dataStore.CreerhubUpload = req.body;

    const result =  Validation_Upload ();
    dataStore.CreerhubResult = result;

    console.log("validation result:", result);

    try {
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

/************************** END CarrerHub **************************/







/************************** WarehouseManager **************************/

/*Get zone*/
app.get("/Gateway/Dashbord/totalprice", async (req, res) => {
    try {
        const response = await fetch(
            "http://localhost:9501/Dashbord/totalprice"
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




app.get("/Gateway/Dashbord/Profit", async (req, res) => {
    try {
        const response = await fetch(
            "http://localhost:9501/Dashbord/Profit"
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




app.get("/Gateway/Product", async (req, res) => {
    try {
        const response = await fetch(
            "http://localhost:9501/Product"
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
/*END Get zone*/



/* Post zone */



app.post("/Gateway/AddProduct", RateLimit, async (req: Request, res: Response) => {
    ProductStore.ProductUpload = req.body;
    const result = Validation_ProductStore();
    ProductStore.ProductResult = result;
    console.log("validation result:", result);

    if (result.XSS !== "pass" || result.Status !== "success") {
        return res.status(400).json({
            message: "Validation Failed",
            result
        });
    }

    try {
        const response = await fetch("http://localhost:9500/AddProduct", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(result.RawData)
        });

        console.log("backend status:", response.status);

        const backend = await response.json();

        if (!response.ok) {
            return res.status(response.status).json(backend);
        }

        return res.status(response.status).json({
            message: "SE_API",
            result,
            backend
        });

    } catch (error) {
        console.error("Forward Error:", error);

        return res.status(502).json({
            message: "Cannot connect to backend",
            error: error instanceof Error ? error.message : "Unknown Error"
        });
    }
});








app.delete("/Creerhub/Product/:id", async (req: Request, res: Response) => {
    try {
        const itemId = Number(req.params.id);

        if (!Number.isInteger(itemId) || itemId <= 0) {
            return res.status(400).json({ message: "Invalid Id" });
        }

        const response = await fetch(
            `http://localhost:9500/Product/${itemId}`,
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



app.put("/Gateway/UpdateProduct/:id", RateLimit, async (req: Request, res: Response) => {
    // รับ ID
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: "Invalid Id" });
    }

    // รับข้อมูลจาก Request
    SellProduct.SellProductUpload = req.body;

    // Validation
    const result = Validation_SellProduct();
    SellProduct.SellProductResult = result;

    console.log("validation result:", result);

    // ตรวจสอบ Validation
    if (result.XSS !== "pass" || result.Status !== "success") {
        return res.status(400).json({
            message: "Validation Failed",
            result
        });
    }

    try {
        const response = await fetch(`http://localhost:9500/Product/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(result.RawData)
        });

        console.log("backend status:", response.status);

        const backend = await response.json();

        if (!response.ok) {
            return res.status(response.status).json(backend);
        }

        return res.json({
            message: "SE_API",
            result,
            backend
        });

    } catch (error) {
        console.error("Forward Error:", error);
        return res.status(502).json({
            message: "Cannot connect to backend",
            error: error instanceof Error ? error.message : "Unknown Error"
        });
    }
});





/* offline 
app.post("/Gateway/SellProduct/SalesRecord", RateLimit, async (req: Request, res: Response) => {

    // รับข้อมูลจาก Request
    ProductStore.ProductUpload = req.body;

    // Validation
    const result = Validation_ProductStore();

    ProductStore.SellProductResult = result;

    console.log("validation result:", result);

    // หยุดถ้า Validation ไม่ผ่าน
    if (result.XSS !== "pass" || result.Status !== "success") {
        return res.status(400).json({
            message: "Validation Failed",
            result
        });
    }

    try {

        const response = await fetch("http://localhost:9500/SellProduct/SalesRecord", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(result.RawData)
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

*/




/************************** END WarehouseManager **************************/











app.listen(8001, () => {
    console.log("Gateway running on port 8001");
});