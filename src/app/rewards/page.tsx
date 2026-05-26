"use client";
const rewards = [{ name: "HyperOS Theme", cost: 200, icon: "🎨" }, { name: "NFC Payment Boost", cost: 500, icon: "💳" }, { name: "Exclusive NFT", cost: 1000, icon: "🖼️" }, { name: "MiMo Token Airdrop", cost: 750, icon: "🪂" }, { name: "Device Insurance", cost: 300, icon: "🛡️" }, { name: "Priority Support", cost: 1500, icon: "⭐" }];
export default function Rewards() {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8"><span className="badge-xiaomi">Xiaomi MiMo</span><h1 className="text-3xl font-bold">🎁 Rewards</h1></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rewards.map((r, i) => (
            <div key={i} className="glass p-6 text-center hover:bg-white/10 transition cursor-pointer">
              <div className="text-4xl mb-3">{r.icon}</div><div className="font-semibold">{r.name}</div><div className="text-primary text-sm mt-1">{r.cost} MiMo</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}