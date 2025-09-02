import { Button } from "./ui/button";

export const Nav = () => {
	return (
		<nav className="container mx-auto flex items-center justify-between py-4 relative">
			<h1 className="text-lg font-semibold">Prompt List</h1>
			<Button className="rounded-full h-10 shadow-xl shadow-foreground/5 border border-foreground/10">
				Get Started
			</Button>
		</nav>
	);
};
