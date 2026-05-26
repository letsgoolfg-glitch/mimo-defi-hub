import Link from "next/link";
export default function About() {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-3xl mx-auto">
        <span className="badge-xiaomi">Xiaomi MiMo Ecosystem</span>
        <h1 className="text-4xl font-bold mt-4 mb-6">About MiMo DeFi Hub</h1>
        <p className="text-gray-300 text-lg mb-6">DeFi dashboard for Xiaomi ecosystem. Stake MiMo tokens, yield farming, device rewards.</p>
        <div className="glass p-6 mb-6">
          <h2 className="text-xl font-bold mb-3">Built for Xiaomi MiMo</h2>
          <ul className="space-y-2 text-gray-400">
            <li>• MiMo token staking</li>
<li>• Yield farming pools</li>
<li>• Device reward system</li>
<li>• Portfolio analytics</li>
<li>• Gas optimization</li>
          </ul>
        </div>
        <div className="glass p-6 mb-6">
          <h2 className="text-xl font-bold mb-3">How It Works</h2>
          <ol className="space-y-2 text-gray-400"><li>1. 🎯 Pick a quest from the quest board</li><li>2. 📸 Complete it & log your progress</li><li>3. ⚡ Earn XP and MiMo tokens</li><li>4. 🏆 Compete on the leaderboard</li><li>5. 🏅 Collect badges and rewards</li></ol>
        </div>
        <Link href="/dashboard" className="inline-block px-6 py-3 bg-primary rounded-xl">Start Your Journey →</Link>
      </div>
    </div>
  );
}