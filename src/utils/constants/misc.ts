import { CoinsIcon, Gamepad2Icon, ShieldCheckIcon, WalletIcon } from "lucide-react";

export const DEFAULT_AVATAR_URL = "https://api.dicebear.com/8.x/initials/svg?backgroundType=gradientLinear&backgroundRotation=0,360&seed=";

export const PAGINATION_LIMIT = 10;

export const COMPANIES = [
    {
        name: "Binance Smart Chain",
        logo: "/assets/BinanceSmartChain.png",
    },
    {
        name: "PancakeSwap",
        logo: "/assets/PancakeSwap.png",
    },
    {
        name: "CertiK",
        logo: "/assets/CertiK.png",
    },
    {
        name: "Trust Wallet",
        logo: "/assets/Trust.png",
    },
    {
        name: "CoinMarketCap",
        logo: "/assets/CoinMarketCap.png",
    },
    {
        name: "CoinGecko",
        logo: "/assets/CoinGecko.png",
    }
] as const;

export const PROCESS = [
    {
        title: "Connect Wallet",
        description: "Link your MetaMask or Trust Wallet to the Binance Smart Chain network.",
        icon: WalletIcon,
    },
    {
        title: "Acquire MFX",
        description: "Swap BNB for MFX on PancakeSwap or buy directly via our presale dashboard.",
        icon: CoinsIcon,
    },
    {
        title: "Play & Earn",
        description: "Stake tokens for passive income or use them to play P2E games and trade NFTs.",
        icon: Gamepad2Icon,
    },
] as const;

export const FEATURES = [
    {
        title: "High APY Staking",
        description: "Lock your tokens to earn up to 100% APY in passive rewards.",
    },
    {
        title: "P2E Gaming",
        description: "Immersive gameplay where your skills translate to real-world value.",
    },
    {
        title: "NFT Marketplace",
        description: "Buy, sell, and trade unique in-game assets securely.",
    },
    {
        title: "Audited Security",
        description: "Smart contracts audited by top firms to ensure fund safety.",
    },
    {
        title: "Deflationary Token",
        description: "Automatic burn mechanisms to increase scarcity over time.",
    },
    {
        title: "Low Gas Fees",
        description: "Built on BSC for fast, affordable, and seamless transactions.",
    },
] as const;

export const REVIEWS = [
    {
        name: "Alex Crypto",
        username: "@alexcrypto",
        avatar: "https://randomuser.me/api/portraits/men/1.jpg",
        rating: 5,
        review: "MetaFurex has the best staking APY I've seen on BSC this year. The roadmap looks solid."
    },
    {
        name: "Sarah Jenkins",
        username: "@sarahj_nft",
        avatar: "https://randomuser.me/api/portraits/women/1.jpg",
        rating: 5,
        review: "Finally a P2E game that is actually fun to play. The NFT integration is seamless."
    },
    {
        name: "David Chen",
        username: "@dchen_eth",
        avatar: "https://randomuser.me/api/portraits/men/2.jpg",
        rating: 4,
        review: "Solid project with a transparent team. The launch was smooth and the community is active."
    },
    {
        name: "Emma Wilson",
        username: "@emma_defi",
        avatar: "https://randomuser.me/api/portraits/women/2.jpg",
        rating: 5,
        review: "I've been farming MFX for a month now. The rewards are consistent and the UI is very easy to use."
    },
    {
        name: "Michael Ross",
        username: "@mike_hodl",
        avatar: "https://randomuser.me/api/portraits/men/3.jpg",
        rating: 5,
        review: "Security is my top priority, and seeing the CertiK audit made me confident to invest. Great job team!"
    },
    {
        name: "Lisa Wong",
        username: "@lisawong",
        avatar: "https://randomuser.me/api/portraits/women/3.jpg",
        rating: 4,
        review: "Great potential here. The transaction fees are super low thanks to BSC. Waiting for the mobile app."
    },
    {
        name: "James Miller",
        username: "@jamesm_bnb",
        avatar: "https://randomuser.me/api/portraits/men/4.jpg",
        rating: 5,
        review: "MetaFurex is going to the moon! 🚀 Holding my bag for the long term bull run."
    },
    {
        name: "Sophie Clark",
        username: "@sophie_c",
        avatar: "https://randomuser.me/api/portraits/women/4.jpg",
        rating: 4,
        review: "Community is very helpful on Telegram. The staking dashboard is secure, fast and intuitive."
    },
    {
        name: "Ryan King",
        username: "@ryanking",
        avatar: "https://randomuser.me/api/portraits/men/5.jpg",
        rating: 5,
        review: "One of the few gems on BSC that actually delivers on its promises. Real GameFi is the future."
    },
] as const;