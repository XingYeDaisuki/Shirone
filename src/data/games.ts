/**
 * 游戏展示页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/gamesConfig.ts 控制。
 *
 * 封面支持三种写法：
 * - src/assets 相对路径（如本文件所用，走 Astro 图片管线自动优化为 webp/avif）；
 * - /public 绝对路径（如 "/assets/games/xxx.webp"，原样输出）；
 * - 远程 URL（https://…）。
 *
 * 注：以下为演示条目——评分 / 时长 / 状态是占位数值，请按自己的实际情况调整；
 * 封面取自各游戏官方商店页或官网主视觉。
 */
import type { GameItem } from "@/types/gamesConfig";

export const gamesData: GameItem[] = [
	{
		id: "minecraft",
		name: "Minecraft",
		developer: "Mojang Studios",
		category: "sandbox",
		status: "playing",
		cover: "assets/games/minecraft-hero.jpg",
		icon: "material-symbols:widgets-rounded",
		rating: 5,
		hours: 420,
		platform: "PC",
		year: "2011",
		tags: ["Sandbox", "Survival", "Building"],
		description:
			"建造火柴盒，生电。独自探索，或与朋友同行",
		link: "https://www.minecraft.net/",
	},
	{
		id: "bluearchive",
		name: "Blue Archive",
		developer: "Nexon&Yostar",
		category: "RPG",
		status: "playing",
		cover: "assets/games/bluearchive.jpg",
		icon: "material-symbols:widgets-rounded",
		rating: 5,
		hours: 420,
		platform: "PC&Mobile",
		year: "2021",
		tags: ["青春", "剧情", "角色养成"],
		description:
			"在基沃托斯当老师的日常。喜欢这里轻快的音乐、学生们的故事，以及那些从嬉笑日常走向认真与感动的瞬间。",
		link: "https://bluearchive.nexon.com/",
	}
];
