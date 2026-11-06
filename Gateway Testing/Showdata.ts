import express, { Request, Response } from "express";
import cors from "cors";


const app = express();


app.use(cors());
app.use(express.json());

let receivedData: any = null;

app.get("/", (req, res) => {
  res.json({
    message: "API Showdata testing  ON  : /input = showdata"
  });
});


// ตัวเทสสำหรับเอาไว้ยิงข้อมูลผ่า่น postman และข้อมูลจะออกใน /input ข้่างล่างสุด
app.post("/Shoot",async (req: Request, res: Response) => {

   
    console.log("content-type:", req.headers["content-type"]);
    console.log("body:", req.body);



    const result =  req.body ;
   

    console.log("validation result:", result);

    try {

        const response = await fetch("http://localhost:8001/Creerhub/Upload/C_W", {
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





//**   This test will get data from  API Gateway and display the verified information.**//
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


//*  show test */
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