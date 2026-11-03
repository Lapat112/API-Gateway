"use client"; // ★ เพิ่มใหม่: ต้องมี เพราะใช้ hook

import Image from "next/image";
import { useEffect, useState } from "react"; // ★ เพิ่มใหม่

// ★ เพิ่มใหม่: URL ของแต่ละ server ที่จะตรวจโดยตรง
const serverUrls = [
  "http://localhost:8001",
  "http://localhost:8002",
  "http://localhost:8003",
];

export default function Home() {
  const servers = ["Server 1", "Server 2", "Server 3"];

  // ★ เพิ่มใหม่: สถานะแต่ละตัว เริ่มต้นถือว่าเปิดไว้ก่อน
  const [online, setOnline] = useState<boolean[]>([true, true, true]);

  // ★ เพิ่มใหม่: ตรวจทุก 2 วินาที
  useEffect(() => {
    async function check(url: string) {
      try {
        // no-cors: ขอแค่รู้ว่าต่อได้ไหม ไม่สนเนื้อหา จึงไม่ติดปัญหา CORS
        await fetch(url, {
          mode: "no-cors",
          signal: AbortSignal.timeout(1500),
        });
        return true; // ต่อได้ = เปิด
      } catch {
        return false; // ต่อไม่ได้ / timeout = ปิด
      }
    }

    async function load() {
      const result = await Promise.all(serverUrls.map(check));
      setOnline(result);
    }

    load(); // เรียกครั้งแรกทันที
    const timer = setInterval(load, 2000);
    return () => clearInterval(timer); // เลิกวนตอนปิดหน้า
  }, []);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex gap-12">
        {servers.map((name, i) => (
          <div key={name} className="flex flex-col items-center gap-4">
            {/* ★ แก้: เขียว = เปิด, แดง = ปิด */}
            <div
              className={`flex h-56 w-56 items-center justify-center rounded-3xl shadow-md transition-colors duration-500 ${
                online[i] ? "bg-green-500" : "bg-red-500"
              }`}
            >
              <div className="flex h-40 w-40 items-center justify-center rounded-2xl bg-white shadow-sm">
                <Image
                  src="/Server.JPG"
                  alt={name}
                  width={120}
                  height={120}
                  className="rounded-xl object-contain"
                />
              </div>
            </div>

            <span className="text-xl font-medium text-zinc-700 dark:text-zinc-300">
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}