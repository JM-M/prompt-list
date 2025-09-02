import { Button } from "@/components/ui/button";

export const Hero = () => {
	return (
		<div className="py-12 relative">
			<div className="flex flex-col gap-8 items-center">
				<div className="space-y-4 text-center">
					<h1 className="text-4xl font-bold">Your todos, alive.</h1>
					<p>Create, manage, and conquer your lists with ease.</p>
				</div>
				<Button className="rounded-full h-10 shadow-xl shadow-foreground/5 border border-foreground/10">
					Get Started For Free
				</Button>
			</div>
		</div>
	);
};
