import { Coins, Gamepad2, HelpCircleIcon, NewspaperIcon, ShieldCheck, TrendingUp } from "lucide-react";

export const NAV_LINKS = [
    {
        title: "Features",
        href: "/features",
        menu: [
            {
                title: "Tokenomics",
                tagline: "Understand the MFX economy and allocation.",
                href: "/features/tokenomics",
                icon: Coins,
            },
            {
                title: "Staking & Earn",
                tagline: "Generate passive income with high APY.",
                href: "/features/staking-earn",
                icon: TrendingUp,
            },
            {
                title: "Security & Audit",
                tagline: "Fully audited contracts and locked liquidity.",
                href: "/features/security",
                icon: ShieldCheck,
            },
            {
                title: "GameFi & NFTs",
                tagline: "Play to earn and trade in-game assets.",
                href: "/features/gaming-ecosystem",
                icon: Gamepad2,
            },
        ],
    },
    {
        title: "Token Sale",
        href: "/pricing",
    },
    {
        title: "Partners",
        href: "/enterprise",
    },
    {
        title: "Resources",
        href: "/resources",
        menu: [
            {
                title: "Blog",
                tagline: "Read the latest news and updates.",
                href: "/resources/blog",
                icon: NewspaperIcon,
            },
            {
                title: "Help Center",
                tagline: "Get answers to your questions.",
                href: "/resources/help",
                icon: HelpCircleIcon,
            },
        ]
    },
    {
        title: "Roadmap",
        href: "/changelog",
    },
];