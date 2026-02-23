import AnimationContainer from "@/components/global/animation-container";
import React from 'react'

const ChangeLogPage = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20 px-4">
            <AnimationContainer delay={0.1} className="w-full max-w-3xl">
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold font-heading text-center mt-6 !leading-tight">
                    Project Updates & Roadmap
                </h1>
                <p className="text-base md:text-lg mt-6 text-center text-muted-foreground">
                    Follow the development journey of MetaFurex and the MFX Token ecosystem.
                </p>

                <div className="mt-16 flex flex-col gap-8 relative border-l border-muted pl-8 ml-4 md:ml-0">
                    {/* Latest Update */}
                    <div className="relative">
                        <span className="absolute -left-[39px] top-1 h-5 w-5 rounded-full bg-primary border-4 border-background" />
                        <span className="text-sm text-primary font-medium mb-1 block">Latest - Q4 2024</span>
                        <h3 className="text-xl font-bold text-foreground">Official Token Launch (BEP-20)</h3>
                        <p className="mt-2 text-muted-foreground">
                            MetaFurex (MFX) is officially live on Binance Smart Chain. Smart contracts have been audited and liquidity pools are established.
                        </p>
                    </div>

                    {/* Previous Update */}
                    <div className="relative">
                        <span className="absolute -left-[39px] top-1 h-5 w-5 rounded-full bg-muted-foreground/30 border-4 border-background" />
                        <span className="text-sm text-muted-foreground font-medium mb-1 block">Q3 2024</span>
                        <h3 className="text-xl font-bold text-foreground">Game Development Phase 1</h3>
                        <p className="mt-2 text-muted-foreground">
                            Core mechanics for the P2E ecosystem designed. Partnerships secured with lead game studios for asset creation.
                        </p>
                    </div>

                    {/* Previous Update */}
                    <div className="relative">
                        <span className="absolute -left-[39px] top-1 h-5 w-5 rounded-full bg-muted-foreground/30 border-4 border-background" />
                        <span className="text-sm text-muted-foreground font-medium mb-1 block">Q2 2024</span>
                        <h3 className="text-xl font-bold text-foreground">Community & Whitepaper</h3>
                        <p className="mt-2 text-muted-foreground">
                            Release of the MetaFurex whitepaper detailing the mission for decentralized gaming solutions. Initial community building on Telegram and Twitter.
                        </p>
                    </div>
                </div>
            </AnimationContainer>
        </div>
    )
};

export default ChangeLogPage