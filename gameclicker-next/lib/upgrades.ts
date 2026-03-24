export type UpgradeType = 'auto' | 'click' | 'special';

export interface Upgrade {
  id: string;
  name: string;
  desc: string;
  baseCost: number;
  basePower: number; // For auto it's XP/s, for click it's XP/c, for special it's multiplier points
  type: UpgradeType;
  icon: string;
  color: string;
  tier: number;
  max?: number;
}

export const UPGRADES: Upgrade[] = [
  // TIER 1 - Novato
  { id: 'bot', name: 'Bot Gamer', desc: '+0.1 XP/s', baseCost: 15, basePower: 0.1, type: 'auto', icon: '🤖', color: '#00ff00', tier: 1 },
  { id: 'mouse', name: 'Mouse RGB', desc: '+1 XP/clic', baseCost: 50, basePower: 1, type: 'click', icon: '🖱️', color: '#ff00ff', tier: 1 },
  { id: 'energyDrink', name: 'Energy Drink', desc: '+1 XP/s, bebida energética', baseCost: 100, basePower: 1, type: 'auto', icon: '🥤', color: '#00ffff', tier: 1 },
  { id: 'rgbDesk', name: 'Escritorio RGB', desc: '+2 XP/clic', baseCost: 250, basePower: 2, type: 'click', icon: '🪑', color: '#8800ff', tier: 1 },

  // TIER 2 - Pro
  { id: 'dualMonitor', name: 'Dual Monitor', desc: '+5 XP/s', baseCost: 600, basePower: 5, type: 'auto', icon: '🖥️', color: '#00ffcc', tier: 2 },
  { id: 'gpuOverclock', name: 'GPU Overclock', desc: '+10 XP/clic', baseCost: 1000, basePower: 10, type: 'click', icon: '🔥', color: '#ff5500', tier: 2 },
  { id: 'gamingRouter', name: 'Gaming Router', desc: '+20 XP/s (Ping 0)', baseCost: 2500, basePower: 20, type: 'auto', icon: '📡', color: '#ffffff', tier: 2 },
  { id: 'twitchStream', name: 'Twitch Stream', desc: '+50 XP/clic', baseCost: 5000, basePower: 50, type: 'click', icon: '🎥', color: '#9146FF', tier: 2 },

  // TIER 3 - Master
  { id: 'esportsChair', name: 'Silla Esports', desc: '+100 XP/s', baseCost: 12000, basePower: 100, type: 'auto', icon: '💺', color: '#ff0044', tier: 3 },
  { id: 'lanParty', name: 'LAN Party', desc: '+250 XP/clic', baseCost: 25000, basePower: 250, type: 'click', icon: '🔌', color: '#00aaff', tier: 3 },
  { id: 'lootBox', name: 'Loot Box', desc: '+500 XP/s', baseCost: 60000, basePower: 500, type: 'auto', icon: '🎁', color: '#ffd700', tier: 3 },
  { id: 'networkBoost', name: 'Boost de Red', desc: 'Bonus Global de Red (+10% global)', baseCost: 100000, basePower: 0.1, type: 'special', icon: '🌐', color: '#00f0ff', tier: 3, max: 1 },

  // TIER 4 - God
  { id: 'quantumCPU', name: 'Quantum CPU', desc: '+2,000 XP/clic', baseCost: 250000, basePower: 2000, type: 'click', icon: '🧠', color: '#aa00ff', tier: 4 },
  { id: 'vrRig', name: 'VR Rig', desc: '+5,000 XP/s', baseCost: 600000, basePower: 5000, type: 'auto', icon: '🥽', color: '#ff00a6', tier: 4 },
  { id: 'nftSkin', name: 'NFT Skin', desc: '+12,000 XP/clic', baseCost: 1500000, basePower: 12000, type: 'click', icon: '💎', color: '#00ffaa', tier: 4 },
  { id: 'neuralLink', name: 'Neural Link', desc: '+30,000 XP/s', baseCost: 4000000, basePower: 30000, type: 'auto', icon: '🔌', color: '#ffdb58', tier: 4 },

  // TIER 5 - Endgame
  { id: 'aiBotnet', name: 'AI Botnet', desc: '+100,000 XP/clic', baseCost: 10000000, basePower: 100000, type: 'click', icon: '🤖', color: '#ff0000', tier: 5 },
  { id: 'serverFarm', name: 'Server Farm', desc: '+250,000 XP/s', baseCost: 35000000, basePower: 250000, type: 'auto', icon: '🏢', color: '#444444', tier: 5 },
  { id: 'cryptoMiner', name: 'Crypto Miner', desc: '+1,000,000 XP/s', baseCost: 100000000, basePower: 1000000, type: 'auto', icon: '⛏️', color: '#f7931a', tier: 5 },
  { id: 'goldenJoystick', name: 'Golden Joystick', desc: '+x10 Multiplicador Mítico', baseCost: 500000000, basePower: 10.0, type: 'special', icon: '🏆', color: '#ffd700', tier: 5, max: 1 },
];
