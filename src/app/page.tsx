import Link from "next/link";
const features = ["MiMo token staking", "Yield farming pools", "Device reward system", "Portfolio analytics", "Gas optimization"];
export default function Landing() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <div className="badge-xiaomi mb-4">Xiaomi MiMo Ecosystem</div>
      <div className="text-8xl mb-6">🏦</div>
      <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">MiMo DeFi Hub</h1>
      <p className="text-xl text-gray-400 mb-8 max-w-lg">DeFi dashboard for Xiaomi ecosystem. Stake MiMo tokens, yield farming, device rewards.</p>
      <div className="flex gap-4 mb-12">
        <Link href="/dashboard" className="px-8 py-3 bg-primary rounded-xl font-semibold hover:opacity-90 transition">Get Started</Link>
        <Link href="/about" className="px-8 py-3 border border-white/20 rounded-xl hover:bg-white/5 transition">Learn More</Link>
      </div>
      <div className="glass p-6 max-w-lg mb-8">
        <h2 className="text-lg font-semibold mb-4">Key Features</h2>
        <ul className="text-left space-y-2 text-gray-300">
          {features.map((f, i) => <li key={i} className="flex items-center gap-2"><span className="text-primary">✓</span>{f}</li>)}
        </ul>
      </div>
      <div className="grid grid-cols-3 gap-8 text-center">
        <div><div className="text-3xl font-bold text-primary">50+</div><div className="text-gray-500">Active Quests</div></div>
        <div><div className="text-3xl font-bold text-accent">2.5K</div><div className="text-gray-500">MiMo Rangers</div></div>
        <div><div className="text-3xl font-bold text-green-400">98%</div><div className="text-gray-500">Success Rate</div></div>
      </div>
    </main>
  );
}