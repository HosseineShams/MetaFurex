import { AnimationContainer, MaxWidthWrapper } from "@/components";
import { Button } from "@/components/ui/button";
import { LampContainer } from "@/components/ui/lamp";
import MagicBadge from "@/components/ui/magic-badge";
import { COMPANIES } from "@/utils";
import { ArrowRightIcon, CheckCircle2, Coins, Lock, ShieldCheck, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const PERKS = [
  {
    title: "Earn Rewards Daily",
    description: "Stake MFX and receive rewards based on your tier and lock duration.",
    icon: TrendingUp,
  },
  {
    title: "Flexible or Locked Plans",
    description: "Choose flexible staking or lock for higher APY and bonus multipliers.",
    icon: Lock,
  },
  {
    title: "Transparent Rewards",
    description: "On-chain accounting and clear reward logic—no hidden conditions.",
    icon: Coins,
  },
  {
    title: "Security First",
    description: "Audited smart contracts and best-practice safeguards for stakers.",
    icon: ShieldCheck,
  },
];

const STEPS = [
  {
    title: "Connect Wallet",
    description: "Connect your wallet and check your MFX balance.",
  },
  {
    title: "Choose a Plan",
    description: "Pick flexible staking or lock for higher rewards.",
  },
  {
    title: "Stake & Earn",
    description: "Confirm the transaction and start earning automatically.",
  },
  {
    title: "Claim Anytime",
    description: "Claim rewards (and unstake based on your plan rules).",
  },
];

const StakingEarnPage = () => {
  return (
    <>
      <MaxWidthWrapper>
        {/* HERO */}
        <AnimationContainer delay={0.1} className="w-full">
          <div className="flex flex-col items-center justify-center py-10 max-w-lg mx-auto">
            <MagicBadge title="Staking & Earn" />
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold font-heading text-center mt-6 !leading-tight">
              Stake MFX. Earn More MFX.
            </h1>
            <p className="text-base md:text-lg mt-6 text-center text-muted-foreground">
              Generate passive income by staking MetaFurex (MFX). Choose flexible staking or lock your tokens for higher APY.
            </p>

            <div className="flex items-center justify-center gap-x-4 mt-8">
              <Button size="sm" asChild>
                <Link href="/features/staking-earn">
                  Start Staking
                </Link>
              </Button>
              <Button size="sm" variant="outline" asChild>
                <Link href="/resources/help">
                  Learn About Rewards
                </Link>
              </Button>
            </div>

            {/* quick stats chips */}
            <div className="mt-8 w-full grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border/60 bg-background/50 p-4">
                <p className="text-xs text-muted-foreground">Reward Type</p>
                <p className="mt-1 font-medium">Auto-Accruing</p>
              </div>
              <div className="rounded-xl border border-border/60 bg-background/50 p-4">
                <p className="text-xs text-muted-foreground">Plans</p>
                <p className="mt-1 font-medium">Flexible / Locked</p>
              </div>
            </div>
          </div>
        </AnimationContainer>

        {/* <AnimationContainer delay={0.2} className="w-full">
          <div className="w-full flex max-w-4xl py-10 mx-auto">
            <Image
              src="/assets/qr-codes.svg"
              alt="Staking & Earn"
              width={80}
              height={80}
              className="w-full h-auto opacity-70"
            />
          </div>
        </AnimationContainer> */}

        {/* BENEFITS */}
        <AnimationContainer delay={0.3} className="w-full">
          <div className="py-10">
            <div className="mx-auto px-4 md:px-8">
              <h2 className="text-center text-sm font-medium font-heading text-neutral-400 uppercase">
                Why Stake MFX
              </h2>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
                {PERKS.map((perk) => (
                  <div
                    key={perk.title}
                    className="rounded-2xl border border-border/60 bg-background/50 p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl border border-border/60 p-2">
                        <perk.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-lg">
                          {perk.title}
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {perk.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* HOW IT WORKS */}
              <div className="mt-14 max-w-4xl mx-auto">
                <div className="rounded-2xl border border-border/60 bg-background/50 p-6 md:p-8">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl border border-border/60 p-2">
                      <Coins className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading font-semibold text-xl">
                      How Staking Works
                    </h3>
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {STEPS.map((step, idx) => (
                      <div key={step.title} className="flex gap-3">
                        <div className="mt-0.5">
                          <CheckCircle2 className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium">
                            {idx + 1}. {step.title}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <Button asChild>
                      <Link href="/features/staking-earn" className="flex items-center">
                        Stake MFX Now
                        <ArrowRightIcon className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/features/security" className="flex items-center">
                        View Security
                        <ShieldCheck className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>

                  <p className="mt-4 text-xs text-muted-foreground">
                    * APY varies by plan and market conditions. Terms apply for locked staking.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </AnimationContainer>

        {/* COMPANIES */}
        <AnimationContainer delay={0.35} className="w-full">
          <div className="py-14">
            <div className="mx-auto px-4 md:px-8">
              <h2 className="text-center text-sm font-medium font-heading text-neutral-400 uppercase">
                Trusted by Ecosystem Partners
              </h2>
              <div className="mt-8">
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-6 md:gap-x-16 justify-center py-8">
                  {COMPANIES.map((company) => (
                    <li key={company.name}>
                      <Image
                        src={company.logo}
                        alt={company.name}
                        width={80}
                        height={80}
                        quality={100}
                        className="w-28 h-auto"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </AnimationContainer>
      </MaxWidthWrapper>

      {/* BOTTOM LAMP CTA */}
      <MaxWidthWrapper className="pt-20">
        <AnimationContainer delay={0.4} className="w-full">
          <LampContainer className="max-w-2xl mx-auto">
            <div className="flex flex-col items-center justify-center relative w-full text-center">
              <h2 className="bg-gradient-to-br from-neutral-300 to-neutral-500 py-4 bg-clip-text text-center text-4xl font-semibold font-heading tracking-tight text-transparent md:text-7xl mt-8">
                Stake Today, Earn Tomorrow
              </h2>
              <p className="text-muted-foreground mt-6 max-w-lg mx-auto text-base md:text-lg">
                Put your MFX to work. Start staking in minutes and grow your holdings with transparent rewards.
              </p>
              <div className="mt-6">
                <Button asChild>
                  <Link href="/features/staking-earn" className="flex items-center">
                    Start Staking
                    <ArrowRightIcon className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </LampContainer>
        </AnimationContainer>
      </MaxWidthWrapper>
    </>
  );
};

export default StakingEarnPage;