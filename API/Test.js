import http from "k6/http";
import { check } from "k6";

// ตั้งค่าการยิง
export const options = {
  vus: 5,        // ผู้ใช้จำลองพร้อมกัน 10 คน
  duration: "3s", // ยิงนาน 10 วินาที
};

// ฟังก์ชันนี้ถูกรันซ้ำเรื่อยๆ โดยผู้ใช้จำลองแต่ละคน
export default function () {
  const payload = JSON.stringify({ 
    firstName: "test k6 5user 5s Server 1,2,3 off",
    nationalId: "1235468794235", 
});

  const res = http.post("http://localhost:8000/users", payload, {
    headers: { "Content-Type": "application/json" },
  });

  // ตรวจว่าได้ status 200 ไหม
  check(res, {
    "status is 200": (r) => r.status === 200,
  });
}