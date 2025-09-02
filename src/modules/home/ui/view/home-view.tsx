"use client";

import { Hero } from "../components/hero";
import { Showcase } from "../components/showcase";
import { SocialProof } from "../components/social-proof";

export const HomeView = () => {
	return (
		<div>
			<div className="fixed -top-1/5 left-1/2 w-[150vw] h-[150vw] -translate-x-1/2 -translate-y-2/3 rounded-b-full bg-radial from-neutral-800 to-background shadow-2xl shadow-neutral-800/80 -z-[1]" />
			<Hero />
			<Showcase />
			<SocialProof />
		</div>
	);
};
