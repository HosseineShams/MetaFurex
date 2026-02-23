import React from 'react'
import AnimationContainer from "@/components/global/animation-container";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Building2, Handshake, Network } from "lucide-react";

const EnterprisePage = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20 px-4">
            <AnimationContainer delay={0.1} className="w-full max-w-4xl flex flex-col items-center">
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold font-heading text-center mt-6 !leading-tight">
                    Partnerships & Solutions
                </h1>
                <p className="text-base md:text-lg mt-6 text-center text-muted-foreground max-w-2xl">
                    MetaFurex offers robust solutions for game studios, VC firms, and institutional investors looking to enter the Web3 gaming space.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 w-full">
                    <div className="flex flex-col items-center text-center p-6 rounded-2xl border bg-card text-card-foreground shadow-sm">
                        <div className="p-3 bg-primary/10 rounded-full mb-4">
                            <Network className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold">For Game Studios</h3>
                        <p className="text-sm text-muted-foreground mt-2">
                            Integrate MFX as a reward currency in your games. Use our SDKs to enable seamless blockchain transactions.
                        </p>
                    </div>

                    <div className="flex flex-col items-center text-center p-6 rounded-2xl border bg-card text-card-foreground shadow-sm">
                        <div className="p-3 bg-primary/10 rounded-full mb-4">
                            <Building2 className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold">Institutional Investors</h3>
                        <p className="text-sm text-muted-foreground mt-2">
                            Secure OTC deals and early access to ecosystem governance. Join the future of decentralized finance.
                        </p>
                    </div>

                    <div className="flex flex-col items-center text-center p-6 rounded-2xl border bg-card text-card-foreground shadow-sm">
                        <div className="p-3 bg-primary/10 rounded-full mb-4">
                            <Handshake className="w-8 h-8 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold">Strategic Partners</h3>
                        <p className="text-sm text-muted-foreground mt-2">
                            Collaborate on marketing, cross-chain initiatives, and liquidity provision across the BSC network.
                        </p>
                    </div>
                </div>

                <div className="mt-12">
                    <Button asChild size="lg">
                        <Link href="mailto:metafurex@gmail.com">
                            Contact Our Team
                        </Link>
                    </Button>
                </div>
            </AnimationContainer>
        </div>
    )
};

export default EnterprisePage