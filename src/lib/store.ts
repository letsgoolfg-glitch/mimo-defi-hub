import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Quest { id: string; title: string; xp: number; difficulty: string; desc: string; category: string; completed: boolean; }
interface Device { id: string; name: string; model: string; connected: boolean; }
interface UserState {
  name: string; xp: number; level: number; badges: string[]; completedQuests: string[];
  devices: Device[]; mimoBalance: number;
  completeQuest: (id: string, xp: number) => void; setName: (n: string) => void;
  addDevice: (d: Device) => void; addMimo: (amount: number) => void;
}

export const useUserStore = create<UserState>()(persist((set) => ({
  name: "MiMo Ranger", xp: 0, level: 1, badges: [], completedQuests: [],
  devices: [
    { id: "1", name: "Xiaomi 14 Ultra", model: "24012RN11G", connected: true },
    { id: "2", name: "Mi Band 8 Pro", model: "M2303B1", connected: true },
    { id: "3", name: "Xiaomi Pad 6", model: "23046RP50C", connected: false },
  ],
  mimoBalance: 1250,
  completeQuest: (id, xp) => set((s) => {
    const nxp = s.xp + xp;
    const nl = Math.floor(nxp / 500) + 1;
    const nb = nl > s.level ? [...s.badges, `Level ${nl} Badge`] : s.badges;
    return { xp: nxp, level: nl, badges: nb, completedQuests: [...s.completedQuests, id] };
  }),
  setName: (n) => set({ name: n }),
  addDevice: (d) => set((s) => ({ devices: [...s.devices, d] })),
  addMimo: (a) => set((s) => ({ mimoBalance: s.mimoBalance + a })),
}), { name: "mimo-defi-hub-store" }));

export const QUESTS: Quest[] = [{"id": "first-stake", "title": "First Stake", "xp": 100, "difficulty": "Easy", "desc": "Stake your first MiMo tokens", "category": "staking", "completed": false}, {"id": "yield-farm", "title": "Yield Farmer", "xp": 300, "difficulty": "Medium", "desc": "Join 3 yield farming pools", "category": "farming", "completed": false}, {"id": "device-reward", "title": "Device Rewards", "xp": 200, "difficulty": "Easy", "desc": "Earn rewards from 3 Xiaomi devices", "category": "rewards", "completed": false}, {"id": "portfolio-pro", "title": "Portfolio Pro", "xp": 250, "difficulty": "Medium", "desc": "Track $1000+ in DeFi positions", "category": "analytics", "completed": false}, {"id": "whale-status", "title": "Whale Status", "xp": 500, "difficulty": "Hard", "desc": "Accumulate 10,000 MiMo tokens", "category": "milestone", "completed": false}];