export const PLANS = [
    {
        name: "Community",
        info: "For early adopters and gamers",
        price: {
            monthly: 0,
            yearly: 0,
        },
        features: [
            { text: "Access to P2E Games" },
            { text: "Basic Staking APY", limit: "5% APY" },
            { text: "Public Telegram Access" },
            { text: "Community Airdrops", tooltip: "Participate in random community drops" },
            { text: "Standard Support", tooltip: "Access to discord community support" },
            { text: "Read-only Governance", tooltip: "View proposals but cannot vote" },
        ],
        btn: {
        text: "Join Community",
        href: "https://t.me/metafurex",
        variant: "default",
        }
    },
    {
        name: "Holder",
        info: "For serious investors",
        price: {
            monthly: 99,
            yearly: 990,
        },
        features: [
            { text: "Early Beta Access" },
            { text: "Boosted Staking APY", limit: "25% APY" },
            { text: "NFT Whitelist Spot" },
            { text: "Voting Rights", tooltip: "Vote on ecosystem proposals" },
            { text: "Zero Trading Fees", tooltip: "No fees on the internal marketplace" },
            { text: "Priority Support", tooltip: "Get 24/7 ticket support" },
            { text: "AI Trading Signals", tooltip: "Access to basic market analysis AI" },
        ],
        btn: {
            text: "Buy MFX",
            href: "/",
            variant: "purple",
        }
    },
    {
        name: "Whale",
        info: "For institutional partners",
        price: {
            monthly: 499,
            yearly: 4990,
        },
        features: [
            { text: "All Holder Features" },
            { text: "Max Staking APY", limit: "100% APY" },
            { text: "Exclusive NFT Drops" },
            { text: "Governance Council", tooltip: "Propose new ecosystem changes" },
            { text: "Private Wealth Manager", tooltip: "Direct line to the team" },
            { text: "OTC Deals", tooltip: "Buy large amounts with zero slippage" },
            { text: "Advanced AI Analytics", tooltip: "Full access to on-chain AI tools" },
        ],
        btn: {
        text: "Contact Sales",
        href: "mailto:metafurex@gmail.com?subject=Whale Plan Inquiry&body=Hi MetaFurex Team,%0D%0A%0D%0AI’m interested in the Whale plan. Please share more details.%0D%0A",
        variant: "default",
        }
    }
];

export const PRICING_FEATURES = [
    {
        text: "P2E Access",
        tooltip: "Play games and earn tokens",
    },
    {
        text: "Staking Rewards",
        tooltip: "Earn passive income on your holdings",
    },
    {
        text: "Governance",
        tooltip: "Vote on the future of MetaFurex",
    },
    {
        text: "NFT Marketplace",
        tooltip: "Trade in-game assets securely",
    },
    {
        text: "Community Support",
        tooltip: "Join our global community of gamers",
    },
    {
        text: "Priority Access",
        tooltip: "Get early access to new features and drops",
    },
    {
        text: "AI Insights",
        tooltip: "Get AI-powered market predictions",
    },
];

export const WORKSPACE_LIMIT = 2;