/**
 * 设备展示页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/devicesConfig.ts 控制。
 */
import type { DeviceItem } from "@/types/devicesConfig";

export const devicesData: DeviceItem[] = [
	{
		id: "TX 5 Pro",
		name: '华为硕士版 5 Pro"',
		brand: "ASUS",
		category: "desk",
		status: "active",
		specs: "R9 7940HX / 16GB / 2TB",
		description:
			"不予置评",
		icon: "material-symbols:laptop-mac-rounded",
		featured: false,
		year: "2024",
		link: "https://www.asus.com",
	},
	{
		id: "xiaomi-13",
		name: "Xiaomi 13",
		brand: "Xiaomi",
		category: "mobile",
		status: "active",
		specs: "Snapdragon 8 Gen 2 / 12GB / 256GB",
		description:
			"小米13是一款搭载第二代骁龙8处理器、与徕卡联合调校影像的小尺寸直屏旗舰，主打均衡的性能、出色的拍照与轻巧的握持手感。",
		icon: "material-symbols:phone-iphone",
		featured: false,
		year: "2022",
	},
	{
		id: "iphone-12-pro",
		enable: false,
		name: "iPhone 12 Pro",
		brand: "Apple",
		category: "mobile",
		status: "active",
		specs: "A13 / 128GB",
		description:
			"emmmmm",
		icon: "material-symbols:phone-iphone",
		featured: false,
		year: "2021",
	},
];

/** 获取所有设备数据列表 */
export function getDevicesList(): DeviceItem[] {
	return devicesData;
}
