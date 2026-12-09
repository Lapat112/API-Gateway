"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
export default function Home() {
  const servers = ["Server 1", "Server 2", "Server 3"];
  const [online, setOnline] = useState<boolean[]>([true, true, true]);
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/status", { cache: "no-store" });
        setOnline(await res.json());
      } catch {
        setOnline([false, false, false]);
      }
    }
    load();
    const timer = setInterval(load, 2000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex gap-12">
        {servers.map((name, i) => (
          <div key={name} className="flex flex-col items-center gap-4">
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