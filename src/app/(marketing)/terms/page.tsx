import { AnimationContainer, MaxWidthWrapper } from "@/components";
import Link from "next/link";

const TermsPage = () => {
    return (
        <MaxWidthWrapper className="max-w-3xl mx-auto px-8 mb-40">
            <AnimationContainer delay={0.1} className="w-full">
                <h1 className="text-4xl md:text-6xl font-heading font-bold my-12 text-center w-full">
                    Terms and Conditions
                </h1>
                <p className="text-sm mb-2 italic mt-20">
                    Last updated: 14th February 2026
                </p>
                <p className="mt-4">
                    Welcome to MetaFurex. These terms and conditions outline the rules and regulations for the use of MetaFurex&apos;s decentralized platform, website, and MFX token ecosystem.
                </p>

                <h2 className="text-xl font-medium mt-8">
                    Acceptance of Terms
                </h2>

                <p className="mt-8 text-muted-foreground">
                    By accessing and using MetaFurex (including purchasing MFX tokens, connecting your wallet, or playing our games), you accept and agree to be bound by these terms and conditions. If you do not agree to these terms, you may not use our platform.
                </p>

                <h2 className="text-xl font-medium mt-12">
                    Risk Disclosure
                </h2>
                <p className="mt-8 text-muted-foreground">
                    <strong>Trading and investing in cryptocurrencies involves substantial risk of loss.</strong> The value of MFX tokens and NFTs may fluctuate significantly. You acknowledge that:
                </p>
                <ul className="list-disc ml-8 mt-4 text-muted-foreground">
                    <li>You are solely responsible for your investment decisions.</li>
                    <li>MetaFurex is not responsible for any financial losses incurred through trading or staking.</li>
                    <li>The crypto market is volatile and unregulated in many jurisdictions.</li>
                </ul>

                <h2 className="text-xl font-medium mt-12">
                    Use of Services
                </h2>

                <h3 className="text-lg mt-8">
                    Eligibility
                </h3>
                <p className="mt-8 text-muted-foreground">
                    To use MetaFurex, you must be at least 18 years old. You represent that you are not a resident of any country where cryptocurrency trading or participation in ICOs/IDOs is prohibited by law.
                </p>

                <h3 className="text-lg mt-8">
                    Wallet Security
                </h3>
                <div className="mt-8">
                    <ul className="list-disc ml-8 text-muted-foreground">
                        <li>You are responsible for maintaining the security of your crypto wallet (e.g., MetaMask, Trust Wallet) and private keys.</li>
                        <li>MetaFurex will never ask for your seed phrase or private keys.</li>
                        <li>We are not liable for any funds lost due to phishing, hacking, or user error.</li>
                    </ul>
                </div>

                <h3 className="text-lg mt-8">
                    Prohibited Activities
                </h3>
                <div className="mt-8">
                    <ul className="list-disc text-muted-foreground ml-8">
                        <li>Using the platform for money laundering or illegal financing.</li>
                        <li>Attempting to exploit smart contracts or hack the game mechanics.</li>
                        <li>Using bots or automated scripts to manipulate gameplay or staking rewards.</li>
                        <li>Spreading FUD (Fear, Uncertainty, and Doubt) or false information to manipulate the token price.</li>
                    </ul>
                </div>

                <h2 className="text-xl font-medium mt-12">
                    GameFi & NFT Assets
                </h2>

                <h3 className="text-lg mt-8">
                    Virtual Ownership
                </h3>
                <p className="mt-8 text-muted-foreground">
                    NFTs purchased or earned within the MetaFurex ecosystem represent virtual items. While you own the NFT on the blockchain, MetaFurex retains the intellectual property rights to the underlying art and game assets.
                </p>

                <h3 className="text-lg mt-8">
                    Play-to-Earn Mechanics
                </h3>
                <p className="mt-8 text-muted-foreground">
                    Rewards earned in the game (MFX tokens) are subject to availability and smart contract logic. MetaFurex reserves the right to adjust reward rates (APY/APR) to maintain the sustainability of the economy.
                </p>

                <h2 className="text-xl font-medium mt-12">
                    Staking & Yield Farming
                </h2>
                <p className="mt-8 text-muted-foreground">
                    Staking MFX involves locking your tokens in a smart contract. You understand that:
                </p>
                <ul className="list-disc ml-8 mt-4 text-muted-foreground">
                    <li>Locked tokens cannot be withdrawn until the lock-up period expires.</li>
                    <li>Smart contracts, while audited, carry inherent risks.</li>
                    <li>Estimated APY is a projection and not a guaranteed return.</li>
                </ul>

                <h2 className="text-xl font-medium mt-12">
                    Limitation of Liability
                </h2>
                <p className="mt-8 text-muted-foreground">
                    In no event shall MetaFurex, its developers, or affiliates be liable for any indirect, incidental, special, or consequential damages arising out of your use of the platform, including but not limited to loss of data, loss of funds, or smart contract failures.
                </p>

                <h2 className="text-xl font-medium mt-12">
                    Governing Law
                </h2>
                <p className="mt-8 text-muted-foreground">
                    These terms shall be governed and construed in accordance with international laws applicable to decentralized finance, without regard to conflict of law provisions.
                </p>

                <h2 className="text-xl font-medium mt-12">
                    Contact Us
                </h2>
                <p className="mt-8 text-muted-foreground">
                    If you have any questions regarding these Terms, please contact us at support@metafurex.com.
                </p>

                <p className="mt-8 font-medium">
                    By connecting your wallet to MetaFurex, you acknowledge that you have read, understood, and agree to be bound by these terms and conditions.
                </p>
            </AnimationContainer>
        </MaxWidthWrapper>
    );
};

export default TermsPage;