import { AnimationContainer, MaxWidthWrapper } from "@/components";
import React from 'react';

const Privacy = () => {
    return (
        <MaxWidthWrapper className="max-w-3xl mx-auto px-8 mb-40">
            <AnimationContainer delay={0.1} className="w-full">
                <h1 className="text-4xl md:text-6xl font-heading font-bold my-12 text-center w-full">
                    Privacy Policy
                </h1>
                <p className="text-sm mb-2 italic mt-20">
                    Last updated: 14th February 2026
                </p>
                <p className="mt-4">
                    At <strong>MetaFurex</strong>, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you interact with our decentralized ecosystem, MFX tokens, and gaming services.
                </p>

                <h2 className="text-xl font-medium mt-8">
                    Information We Collect
                </h2>

                <h3 className="text-lg mt-4">
                    Blockchain Data
                </h3>
                <p className="mt-8 text-muted-foreground">
                    When you connect your wallet to MetaFurex, we collect your public wallet address. Transactions you make using MFX tokens are recorded on the Binance Smart Chain (BSC) and are publicly accessible. We do not store your private keys or seed phrases.
                </p>

                <h3 className="text-lg font-medium mt-12">
                    Personal Information
                </h3>
                <p className="mt-8 text-muted-foreground">
                    If you contact our support or sign up for our newsletter, we may collect information such as your name and email address. However, our core services are designed to be used pseudonymously through your blockchain identity.
                </p>

                <h3 className="text-lg font-medium mt-8">
                    Cookies and Analytics
                </h3>
                <p className="mt-8 text-muted-foreground">
                    We use cookies to analyze website traffic and improve your gaming experience. This data includes technical information like your browser type and how you interact with our DApp, but it does not personally identify you.
                </p>

                <h2 className="text-xl font-medium mt-12">
                    How We Use Your Information
                </h2>

                <h3 className="text-lg mt-8">
                    Ecosystem Maintenance
                </h3>
                <div className="mt-8">
                    We use the information we collect to:
                    <ul className="list-disc ml-8 text-muted-foreground">
                        <li>Facilitate staking rewards and P2E game distributions.</li>
                        <li>Enhance security and prevent fraudulent activities within the ecosystem.</li>
                        <li>Provide technical support and respond to community inquiries.</li>
                    </ul>
                </div>

                <h3 className="text-lg mt-8">
                    Marketing and Community
                </h3>
                <div className="mt-8">
                    With your consent, we may:
                    <ul className="list-disc text-muted-foreground ml-8">
                        <li>Notify you about new MFX features, NFT drops, and roadmap milestones.</li>
                        <li>Gather feedback to improve our GameFi offerings.</li>
                    </ul>
                </div>

                <h2 className="text-xl font-medium mt-12">
                    How We Share Your Information
                </h2>

                <h3 className="text-lg mt-8">
                    Public Ledger
                </h3>
                <p className="mt-8 text-muted-foreground">
                    Your transactions are public on the BSC network. Anyone can view your wallet&apos;s transaction history. This is an inherent feature of blockchain technology.
                </p>

                <h3 className="text-lg mt-8">
                    Third-Party Providers
                </h3>
                <p className="mt-8 text-muted-foreground">
                    We may use third-party tools for analytics or hosting. These providers only have access to non-identifiable data necessary to perform their functions.
                </p>

                <h2 className="text-xl font-medium mt-12">
                    Data Security
                </h2>
                <p className="mt-8 text-muted-foreground">
                    MetaFurex employs industry-standard security measures to protect any data we store. However, the security of your MFX tokens depends on your own management of your private keys and wallet security.
                </p>

                <h2 className="text-xl font-medium mt-12">
                    Your Rights
                </h2>
                <p className="mt-8 text-muted-foreground">
                    You have the right to request a copy of the personal data we hold about you or ask for its deletion. Since blockchain data is immutable, we cannot delete or change information recorded on the Binance Smart Chain.
                </p>

                <h2 className="text-xl font-medium mt-12">
                    Children&apos;s Privacy
                </h2>
                <p className="mt-8 text-muted-foreground">
                    MetaFurex services are not intended for individuals under 18. We do not knowingly collect information from minors.
                </p>

                <h2 className="text-xl font-medium mt-12">
                    Contact Us
                </h2>
                <p className="mt-8 text-muted-foreground">
                    If you have any questions or concerns about this Privacy Policy, please contact us at support@metafurex.com.
                </p>

                <p className="mt-8 font-medium">
                    By using MetaFurex, you acknowledge that you have read and understood this Privacy Policy.
                </p>
            </AnimationContainer>
        </MaxWidthWrapper>
    );
};

export default Privacy;