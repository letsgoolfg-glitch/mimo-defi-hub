"use client";
import { useState } from "react";
export default function Settings() {
  const [dark, setDark] = useState(true);
  const [notify, setNotify] = useState(true);
  const [nfc, setNfc] = useState(true);
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-8"><span className="badge-xiaomi">Xiaomi MiMo</span><h1 className="text-3xl font-bold">⚙️ Settings</h1></div>
        <div className="space-y-4">
          <div className="glass p-4 flex justify-between items-center"><span>Dark Mode</span><button onClick={() => setDark(!dark)} className={`w-12 h-6 rounded-full ${dark ? "bg-primary" : "bg-gray-600"} relative transition`}><div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition ${dark ? "left-6" : "left-0.5"}`}></div></button></div>
          <div className="glass p-4 flex justify-between items-center"><span>Push Notifications</span><button onClick={() => setNotify(!notify)} className={`w-12 h-6 rounded-full ${notify ? "bg-primary" : "bg-gray-600"} relative transition`}><div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition ${notify ? "left-6" : "left-0.5"}`}></div></button></div>
          <div className="glass p-4 flex justify-between items-center"><span>NFC Payments</span><button onClick={() => setNfc(!nfc)} className={`w-12 h-6 rounded-full ${nfc ? "bg-primary" : "bg-gray-600"} relative transition`}><div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition ${nfc ? "left-6" : "left-0.5"}`}></div></button></div>
          <div className="glass p-4 flex justify-between items-center"><span>HyperOS Widget</span><button className="px-4 py-2 bg-primary rounded-lg text-sm">Configure</button></div>
          <div className="glass p-4 flex justify-between items-center"><span>Data Export</span><button className="px-4 py-2 bg-primary rounded-lg text-sm">Export</button></div>
        </div>
      </div>
    </div>
  );
}