/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "shirone",
		title: "Shirone Fork",
		summary:
			"An Astro blog theme shaped around an M3E component system, expressive content, and resilient client navigation.",
		category: "theme",
		phase: "building",
		technologies: ["Astro", "Svelte", "TypeScript", "Tailwind CSS"],
		icon: "material-symbols:deployed-code-outline-rounded",
		cover: "/assets/projects/shirone.webp",
		coverAlt: "Shirone theme homepage preview",
		featured: true,
		repository: "https://github.com/XingYeDaisuki/Shirone",
		year: "2026",
	},
	{
		key: "yyperaccent",
		title: "HyperAccent",
		summary:
			"一个给HyperOS修改强调色的LSPosed模块",
		category: "tool",
		phase: "building",
		technologies: ["Kotlin", "JAVA", "C++",],
		icon: "material-symbols:deployed-code-outline-rounded",
		cover: "/assets/projects/hypera.webp",
		coverAlt: "emmm",
		featured: true,
		repository: "https://github.com/XingYeDaisuki/HyperAccent",
		year: "2026",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
