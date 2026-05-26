"use client";
import Link from "next/link";
import { useUserStore } from "@/lib/store";
import { motion } from "framer-motion";
import { Trophy, Target, Star, Zap, Map, Award, Settings, Smartphone, Wifi } from "lucide-react";

const navItems = [{ icon: Target, label: "Quests", href: "/quests" }, { icon: Trophy, label: "Leaderboard", href: "/leaderboard" }, { icon: Award, label: "Badges", href: "/profile" }, { icon: Map, label: "Rewards", href: "/rewards" }, { icon: Settings, label: "Settings", href: "/settings" }];

export default function Dashboard() {
  const { name, xp, level, badges, completedQuests, devices, mimoBalance } = useUserStore();
  const xpInLevel = xp % 500;
  const pct = Math.round((xpInLevel / 500) * 100);
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div><span className="badge-xiaomi">Xiaomi MiMo</span><h1 className="text-3xl font-bold mt-2">Welcome, {name} 🔐</h1></div>
          <div className="text-right"><div className="text-2xl font-bold text-orange-400">{mimoBalance} MiMo</div><div className="text-sm text-gray-500">Level {level}</div></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          {[{ icon: Zap, label: "XP", value: xp, color: "text-yellow-400" }, { icon: Star, label: "Level", value: level, color: "text-primary" }, { icon: Trophy, label: "Quests", value: completedQuests.length, color: "text-green-400" }, { icon: Award, label: "Badges", value: badges.length, color: "text-purple-400" }, { icon: Smartphone, label: "Devices", value: devices.filter(d => d.connected).length, color: "text-blue-400" }].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass p-4">
              <s.icon className={`w-6 h-6 ${s.color} mb-2`} /><div className="text-2xl font-bold">{s.value}</div><div className="text-gray-500 text-sm">{s.label}</div>
            </motion.div>
          ))}
        </div>
        <div className="glass p-6 mb-8">
          <h2 className="text-lg font-semibold mb-3">Level Progress</h2>
          <div className="w-full bg-dark-700 rounded-full h-4"><div className="h-4 rounded-full bg-gradient-to-r from-primary to-accent transition-all" style={{ width: `${pct}%` }}></div></div>
          <p className="text-sm text-gray-400 mt-2">{xpInLevel} / 500 XP</p>
        </div>
        <div className="glass p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Connected Devices</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {devices.map((d) => (
              <div key={d.id} className={`p-3 rounded-xl border ${d.connected ? "border-green-500/30 bg-green-500/5" : "border-gray-500/30 bg-gray-500/5"}`}>
                <div className="flex items-center gap-2"><Smartphone className="w-5 h-5" /><span className="font-semibold text-sm">{d.name}</span></div>
                <div className="text-xs text-gray-500 mt-1">{d.model} · {d.connected ? "🟢 Online" : "🔴 Offline"}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {navItems.map((n, i) => (
            <Link key={i} href={n.href} className="glass p-4 hover:bg-white/10 transition text-center">
              <n.icon className="w-8 h-8 mx-auto mb-2 text-primary" /><div className="text-sm">{n.label}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}