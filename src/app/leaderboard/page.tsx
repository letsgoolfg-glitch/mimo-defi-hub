"use client";
import { useUserStore } from "@/lib/store";

const fakeBoard = [
  { name: "MiMoKing", xp: 5200, level: 11, mimo: 25000 }, { name: "HyperOS_Dev", xp: 4800, level: 10, mimo: 18000 }, { name: "XiaomiFan99", xp: 4200, level: 9, mimo: 15000 },
  { name: "DeFiRanger", xp: 3500, level: 7, mimo: 12000 }, { name: "IoTBuilder", xp: 2800, level: 6, mimo: 8000 }, { name: "NFThunter", xp: 2100, level: 5, mimo: 5000 },
  { name: "ChainWalker", xp: 1400, level: 3, mimo: 2500 }, { name: "NewbieMiMo", xp: 600, level: 2, mimo: 500 },
];

export default function Leaderboard() {
  const { name, xp, level, mimoBalance } = useUserStore();
  const all = [...fakeBoard, { name, xp, level, mimo: mimoBalance }].sort((a, b) => b.xp - a.xp);
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-8"><span className="badge-xiaomi">Xiaomi MiMo</span><h1 className="text-3xl font-bold">🏆 Leaderboard</h1></div>
        <div className="space-y-3">
          {all.map((u, i) => (
            <div key={i} className={`glass p-4 flex items-center gap-4 ${u.name === name ? "border-primary/50 glow" : ""}`}>
              <div className="w-8 text-center font-bold">{i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}</div>
              <div className="flex-1"><div className="font-semibold">{u.name}{u.name === name && " (You)"}</div><div className="text-sm text-gray-500">Level {u.level} · {u.mimo.toLocaleString()} MiMo</div></div>
              <div className="text-primary font-bold">{u.xp.toLocaleString()} XP</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}