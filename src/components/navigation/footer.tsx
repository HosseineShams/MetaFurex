import Link from 'next/link';
import { AnimationContainer, Icons } from "@/components"
import { TextHoverEffect } from "@/components/ui/text-hover-effect"

const Footer = () => {
    return (
        <footer className="flex flex-col relative items-center justify-center border-t border-border pt-16 pb-8 md:pb-0 px-6 lg:px-8 w-full max-w-6xl mx-auto lg:pt-32 bg-[radial-gradient(35%_128px_at_50%_0%,theme(backgroundColor.white/8%),transparent)]">

            <div className="absolute top-0 left-1/2 right-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-1.5 bg-foreground rounded-full"></div>

            <div className="grid gap-8 xl:grid-cols-3 xl:gap-8 w-full">

                <AnimationContainer delay={0.1}>
                    <div className="flex flex-col items-start justify-start md:max-w-[200px]">
                        <div className="flex items-start">
                            <Icons.logo className="w-7 h-7" />
                        </div>
                        <p className="text-muted-foreground mt-4 text-sm text-start">
                            The future of decentralized GameFi on Binance Smart Chain.
                        </p>
                        {/* <span className="mt-4 text-neutral-200 text-sm flex items-center">
                            Made by <Link href="https:///" className="font-semibold ml-1">s</Link>
                        </span> */}
                    </div>
                </AnimationContainer>

                <div className="grid-cols-2 gap-8 grid mt-16 xl:col-span-2 xl:mt-0">
                    <div className="md:grid md:grid-cols-2 md:gap-8">
                        <AnimationContainer delay={0.2}>
                            <div className="">
                                <h3 className="text-base font-medium text-white">
                                    Ecosystem
                                </h3>
                                <ul className="mt-4 text-sm text-muted-foreground">
                                    <li className="mt-2">
                                        <Link href="/features/tokenomics" className="hover:text-foreground transition-all duration-300">
                                            Tokenomics
                                        </Link>
                                    </li>
                                    <li className="mt-2">
                                        <Link href="/features/staking-earn" className="hover:text-foreground transition-all duration-300">
                                            Staking
                                        </Link>
                                    </li>
                                    <li className="mt-2">
                                        <Link href="/features/gaming-ecosystem" className="hover:text-foreground transition-all duration-300">
                                            GameFi & NFTs
                                        </Link>
                                    </li>
                                    <li className="mt-2">
                                        <Link href="/features/security" className="hover:text-foreground transition-all duration-300">
                                            Security & Audit
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </AnimationContainer>
                        <AnimationContainer delay={0.3}>
                            <div className="mt-10 md:mt-0 flex flex-col">
                                <h3 className="text-base font-medium text-white">
                                    Socials
                                </h3>
                                <ul className="mt-4 text-sm text-muted-foreground">
                                    <li className="">
                                        <Link href="https://t.me/metafurex" className="hover:text-foreground transition-all duration-300">
                                            Telegram
                                        </Link>
                                    </li>
                                    <li className="mt-2">
                                        <Link href="https://twitter.com/metafurex" className="hover:text-foreground transition-all duration-300">
                                            Twitter (X)
                                        </Link>
                                    </li>
                                    <li className="mt-2">
                                        <Link href="https://www.facebook.com/profile.php?id=61585423929878" className="hover:text-foreground transition-all duration-300">
                                            Facebook
                                        </Link>
                                    </li>

                                </ul>
                            </div>
                        </AnimationContainer>
                    </div>
                    <div className="md:grid md:grid-cols-2 md:gap-8">
                        <AnimationContainer delay={0.4}>
                            <div className="">
                                <h3 className="text-base font-medium text-white">
                                    Resources
                                </h3>
                                <ul className="mt-4 text-sm text-muted-foreground">
                                    <li className="mt-2">
                                        <Link href="/resources/blog" className="hover:text-foreground transition-all duration-300">
                                            Blog
                                        </Link>
                                    </li>
                                    <li className="mt-2">
                                        <Link href="/changelog" className="hover:text-foreground transition-all duration-300">
                                            Roadmap
                                        </Link>
                                    </li>
                                    <li className="mt-2">
                                        <Link href="/resources/help" className="hover:text-foreground transition-all duration-300">
                                            Whitepaper
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </AnimationContainer>
                        <AnimationContainer delay={0.5}>
                            <div className="mt-10 md:mt-0 flex flex-col">
                                <h3 className="text-base font-medium text-white">
                                    Legal
                                </h3>
                                <ul className="mt-4 text-sm text-muted-foreground">
                                    <li className="">
                                        <Link href="/enterprise" className="hover:text-foreground transition-all duration-300">
                                            Partnerships
                                        </Link>
                                    </li>
                                    <li className="mt-2">
                                        <Link href="/privacy" className="hover:text-foreground transition-all duration-300">
                                            Privacy Policy
                                        </Link>
                                    </li>
                                    <li className="mt-2">
                                        <Link href="/terms" className="hover:text-foreground transition-all duration-300">
                                            Terms & Conditions
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </AnimationContainer>
                    </div>
                </div>

            </div>

            <div className="mt-8 border-t border-border/40 pt-4 md:pt-8 md:flex md:items-center md:justify-between w-full">
                <AnimationContainer delay={0.6}>
                    <p className="text-sm text-muted-foreground mt-8 md:mt-0">
                        &copy; {new Date().getFullYear()} MetaFurex Ecosystem. Built on BSC.
                    </p>
                </AnimationContainer>
            </div>

            <div className="h-[20rem] lg:h-[20rem] hidden md:flex items-center justify-center">
                <TextHoverEffect text="MetaFurex" />
            </div>
        </footer>
    )
}

export default Footer