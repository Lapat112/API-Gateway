import express from "express";
import cors from "cors";
import { Pool } from "pg";
import express, { Request, Response } from "express";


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
    message: "Server 3"
  });
});


app.post("/users", async (req, res) => {
  try {
    const { firstName, nationalId } = req.body;

    const result = await pool.query(
      'INSERT INTO "Load Balance" ("Name", "National_id") VALUES ($1, $2) RETURNING *',
      [firstName, nationalId]
    );

    res.status(201).json({
      message: "บันทึกสำเร็จ",
      data: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "บันทึกข้อมูลไม่สำเร็จ" });
  }
});



/* CreerHub  Post CV API */
app.post("/Upload", async (req, res) => {

  const { FullName, Profes, Email, address, Phon, Bio, jobName, jobLocation, jobType, salary, jobSkill, userId } = req.body;

  try {
    // 1. สร้าง CV ก่อน
    const cvResult = await pool.query(
      'INSERT INTO public."CV" ("FullName", "Profes", "Email", "address", "Phon", "Bio") VALUES ($1, $2, $3, $4, $5, $6) RETURNING "Id"',
      [FullName, Profes, Email, address, Phon, Bio]
    );

    // 2. เอา Id ของ CV ที่เพิ่งสร้าง
    const newId = cvResult.rows[0].Id;

    console.log("CV new Id :", newId);

    // 3. เอา Id ไปใส่ Cvlink ตอนสร้าง Head
    await pool.query(
      'INSERT INTO public."SearchforPersonnel" ("jobName","jobLocation","jobType","salary","jobSkill","Usercreate","Cvlink") VALUES ($1, $2, $3, $4, $5, $6, $7)',
      [ jobName, jobLocation, jobType, salary, jobSkill, userId, newId]);

    // 4. ส่งผลกลับ Frontend
    res.json({
      message: "เพิ่มข้อมูลสำเร็จ",
      CvId: newId
    });

  } catch (error) {
    console.log("ERROR :", error);

    res.status(500).json({
      message: "เพิ่มข้อมูลไม่สำเร็จ"
    });
  }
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



app.listen(8003, () => {
  console.log("Server running at http://localhost:8003");
});