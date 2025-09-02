import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
	ArrowLeftIcon,
	CopyIcon,
	GripVerticalIcon,
	PlusIcon,
	SearchIcon,
	SunIcon,
	Trash2Icon,
	HeartIcon,
	StarIcon,
	HomeIcon,
	UserIcon,
	SettingsIcon,
	BellIcon,
	MailIcon,
	PhoneIcon,
	CameraIcon,
	MusicIcon,
	VideoIcon,
	BookIcon,
	GamepadIcon,
	PaletteIcon,
	ZapIcon,
	ShieldIcon,
	LockIcon,
	KeyIcon,
	GlobeIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { ChartContainer } from "@/components/ui/chart";

export const Showcase = () => {
	return (
		<div className="container mx-auto relative">
			<div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-full">
				<Search />
			</div>
			<div className="z-[1] relative">
				<Upcoming />
			</div>
			<div className="absolute top-1/2 -translate-y-1/2 right-1/2 translate-x-full">
				<Icons />
			</div>
		</div>
	);
};

const Icons = () => {
	const icons = [
		SunIcon,
		HeartIcon,
		StarIcon,
		HomeIcon,
		UserIcon,
		SettingsIcon,
		BellIcon,
		MailIcon,
		PhoneIcon,
		CameraIcon,
		MusicIcon,
		VideoIcon,
		BookIcon,
		GamepadIcon,
	];

	const colors = [
		"bg-blue-500",
		"bg-green-500",
		"bg-red-500",
		"bg-yellow-500",
		"bg-purple-500",
		"bg-pink-500",
		"bg-orange-500",
		"bg-teal-500",
	];

	return (
		<Card className="backdrop-blur-lg rounded-3xl text-foreground py-3 bg-neutral-700/20 border border-white/5 shadow-lg shadow-background/50 gap-3 max-w-[345px] max-h-[300px]">
			<CardHeader className="px-3">
				<CardTitle className="flex items-center gap-2  text-foreground/70">
					<Button size="icon" variant="ghost" className="rounded-full">
						<SearchIcon />
					</Button>
					<span className="text-s font-normal">Search lists...</span>
				</CardTitle>
			</CardHeader>
			<CardContent className="px-3 gap-4 flex flex-col h-fit bg-foreground/5 rounded-2xl m-3 p-2 border border-white/5">
				<div>
					<div className="flex items-center gap-2 flex-wrap justify-between">
						{icons.map((Icon, index) => (
							<Button
								key={index}
								size="icon"
								variant="ghost"
								className="rounded-full"
							>
								<Icon />
							</Button>
						))}
					</div>
				</div>
				<div className="flex items-center gap-3 justify-between">
					{colors.map((color, index) => (
						<div
							key={index}
							className={cn("w-full size-5 rounded-full", color)}
						/>
					))}
				</div>
			</CardContent>
			<CardFooter className="px-3">
				<Button variant="ghost" size="icon">
					<SearchIcon />
				</Button>
				<span className="text-foreground/70 font-normal">Search icons...</span>
			</CardFooter>
		</Card>
	);
};

const Search = () => {
	return (
		<Card className="backdrop-blur-lg rounded-3xl text-foreground py-3 bg-neutral-700/20 border border-white/5 shadow-lg shadow-background/50 gap-3">
			<CardHeader className="px-3">
				<CardTitle className="flex items-center gap-2  text-foreground/70">
					<Button size="icon" variant="ghost" className="rounded-full">
						<SearchIcon />
					</Button>
					<span className="text-s font-normal">Search lists...</span>
				</CardTitle>
			</CardHeader>
			<CardContent className="px-3 gap-4 flex flex-col">
				<ul className="space-y-2">
					<li>
						<SearchItem />
					</li>
					<li>
						<SearchItem />
					</li>
					<li>
						<SearchItem />
					</li>
					<li>
						<SearchItem />
					</li>
				</ul>
			</CardContent>
		</Card>
	);
};

const SearchItem = () => {
	return (
		<div className="flex items-center min-w-xs rounded-xl gap-2 bg-neutral-700/30 backdrop-blur-lg border border-foreground/5 p-3">
			<SunIcon strokeWidth={1.2} />
			<span>Today</span>
		</div>
	);
};

const Upcoming = () => {
	return (
		<div className="p-3 rounded-4xl backdrop-blur-md bg-white/10 border border-white/10 bg-blur w-fit max-w-sm mx-auto shadow-2xl shadow-foreground/20">
			<Card className="backdrop-blur-lg rounded-3xl text-foreground py-3 border-none bg-background/80 border-white/5 shadow-lg shadow-background/50 gap-3">
				<CardHeader className="px-3">
					<CardTitle className="flex items-center gap-2">
						<Button size="icon" variant="ghost" className="rounded-full">
							<ArrowLeftIcon />
						</Button>
						<span>Upcoming</span>
						<Button
							size="icon"
							variant="ghost"
							className="rounded-full ml-auto"
						>
							<PlusIcon />
						</Button>
					</CardTitle>
				</CardHeader>
				<CardContent className="px-3 gap-4 flex flex-col">
					<ul className="space-y-2">
						<li>
							<UpcomingItem />
						</li>
						<li className="relative h-12 bg-white/1 rounded-lg">
							<UpcomingItem className="absolute -rotate-2 top-3 left-8 w-full z-[1]" />
						</li>
						<li>
							<UpcomingItem />
						</li>
						<li>
							<UpcomingItem />
						</li>
						<li>
							<UpcomingItem />
						</li>
					</ul>
					<div className="flex items-center gap-2">
						<ProgressChart completed={1} total={5} />
						<span className="flex font-medium items-center gap-2 text-xs text-foreground/50">
							COMPLETED
							<span className="text-foreground">1/5</span>
						</span>
					</div>
				</CardContent>
			</Card>
		</div>
	);
};

interface ProgressChartProps {
	completed: number;
	total: number;
	className?: string;
}

export const ProgressChart = ({
	completed,
	total,
	className,
}: ProgressChartProps) => {
	const data = [
		{ name: "completed", value: completed, fill: "var(--foreground)" },
		{ name: "remaining", value: total - completed, fill: "hsl(var(--muted))" },
	];

	const config = {
		completed: {
			label: "Completed",
			color: "hsl(var(--chart-1))",
		},
		remaining: {
			label: "Remaining",
			color: "hsl(var(--muted))",
		},
	};

	return (
		<ChartContainer config={config} className="h-8 w-8">
			<ResponsiveContainer width="100%" height="100%">
				<PieChart>
					<Pie
						data={data}
						cx="50%"
						cy="50%"
						innerRadius={8}
						outerRadius={12}
						startAngle={90}
						endAngle={450}
						dataKey="value"
						stroke="none"
					>
						{data.map((entry, index) => (
							<Cell key={`cell-${index}`} fill={entry.fill} />
						))}
					</Pie>
				</PieChart>
			</ResponsiveContainer>
		</ChartContainer>
	);
};

const UpcomingItem = ({ className }: { className?: string }) => {
	return (
		<div
			className={cn(
				"flex items-center rounded-lg gap-2 bg-neutral-700/70 backdrop-blur-lg border border-foreground/5 p-3",
				className
			)}
		>
			<Checkbox />
			<span>Promote Bento Card v.2</span>
			<div className="flex items-center gap-2 ml-auto">
				<Button size="icon" variant="ghost" className="size-6">
					<CopyIcon />
				</Button>
				<Button size="icon" variant="ghost" className="size-6">
					<Trash2Icon />
				</Button>
				<Button size="icon" variant="ghost" className="size-6">
					<GripVerticalIcon />
				</Button>
			</div>
		</div>
	);
};
