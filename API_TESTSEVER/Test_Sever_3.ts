import express from "express";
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



app.listen(8003, () => {
  console.log("Server running at http://localhost:8003");
});