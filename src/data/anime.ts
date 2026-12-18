/**
 * 番剧收藏数据（本地数据源）。
 * 用于番剧页：src/pages/anime.astro → organisms/AnimeSection → molecules/AnimeCard。
 *
 * 添加条目：在 animeData 中追加一项即可，状态筛选 chips 与计数自动生成。
 * - cover 省略时卡片显示主题色渐变占位（补图前不破版）；
 * - link 省略时封面不可点；rating 为 0-10 个人评分；
 * - progress 是结构化追番进度，watching 状态在卡片上渲染进度条。
 * JSON 数据源（外部收藏服务拉取）见 utils/anime-data.ts 的 AnimeSource 分发。
 */

import type { AnimeIdentity } from "../types/animeConfig.ts";

/** 收藏状态（Bangumi 领域通行五态） */
export type AnimeStatus =
	| "watching"
	| "completed"
	| "planned"
	| "onHold"
	| "dropped";

export interface AnimeItem {
	title: string;
	/** 封面图地址（相对 /public 或绝对 URL）；省略 = 渐变占位 */
	cover?: string;
	/** 条目外链（Bangumi/官方站等）；省略则封面不可点 */
	link?: string;
	status: AnimeStatus;
	/** 个人评分 0-10 */
	rating: number;
	/** 追番进度：已看 / 总集数（未知时可选省略） */
	progress?: { watched: number; total: number };
	/** 一句话感想 */
	description?: string;
	/** 放送年份（展示用） */
	year: string;
	/** 制作公司 */
	studio?: string;
	/** 题材标签 */
	genres: string[];
	/** 观看时间段（年-月） */
	period?: { start: string; end: string };
	/** 条目来源身份标识（可选，用于跨源去重与归档） */
	identity?: AnimeIdentity;
}

export const animeData: AnimeItem[] = [
	{
		title: "若叶女孩",
		cover: "/assets/anime/rynh.webp",
		link: "https://www.bilibili.com/bangumi/media/md2590",
		status: "planned",
		rating: 9.5,
		progress: { watched: 1, total: 12 },
		description:
			"大小姐若叶一心想当个辣妹，和三个新朋友一起放学、逛街，每天都有新鲜事。",
		year: "2015",
		studio: "Nexus",
		genres: ["日常", "治愈"],
		period: { start: "2015-07", end: "2015-09" },
	},
	{
		title: "恋爱小行星",
		cover: "/assets/anime/laxxx.webp",
		link: "https://www.bilibili.com/bangumi/media/md28224128",
		status: "onHold",
		rating: 9.2,
		progress: { watched: 5, total: 12 },
		description:
			"为了兑现儿时一起寻找小行星的约定，米拉加入了地学社。从此，抬头看星星，低头也能发现有趣的石头。",
		year: "2020",
		studio: "Doga Kobo",
		genres: ["恋爱", "治愈"],
		period: { start: "2020-01", end: "2020-03" },
	},
	{
		title: "请问您今天想要来点兔子吗？",
		cover: "/assets/anime/qwnjtxyldtzm1.webp",
		link: "https://www.bilibili.com/bangumi/media/md2762",
		status: "completed",
		rating: 9.6,
		progress: { watched: 12, total: 12 },
		description:
			"心爱循着兔子招牌走进一家咖啡店，没想到这里正是她要找的寄宿处，还遇见了头顶一团毛球的智乃。",
		year: "2014",
		studio: "White Fox",
		genres: ["日常", "治愈"],
		period: { start: "2014-04", end: "2014-06" },
	},
	{
		title: "龙王的工作",
		cover: "/assets/anime/lwdgz.webp",
		link: "https://www.bilibili.com/bangumi/media/md8932",
		status: "completed",
		rating: 9.5,
		progress: {watched: 12, total: 12},
		description: "龙王的牢饭",
		year: "2018",
		studio: "白鳥士郎",
		genres: ["日常", "萌"],
		period: {start:"2018-1", end: "2018-3"},
	},
	{
		title: "贤惠幼妻仙狐小姐",
		cover: "/assets/anime/xhyqxhxj.webp",
		link: "https://bgm.tv/subject/268165",
		status: "completed",
		rating: 10,
		description:
			"加班到深夜的中野推开家门，厨房里竟有位狐仙在忙活。从这天起，回家有了热饭和一句问候。",
		year: "2019",
		studio: "动画工房",
		genres: ["日常", "治愈", "奇幻"],
		identity: {
			provider: "bangumi",
			sourceId: "268165",
			subjectId: "268165",
		},
	},
	{
		title: "幸运星",
		cover: "/assets/anime/xyx.webp",
		link: "https://www.bilibili.com/bangumi/play/ss1293",
		status: "completed",
		rating: 10,
		description:
			"巧克力螺面包该从哪头吃？泉此方和朋友们能把这点小事聊上好一阵。",
		year: "2007",
		studio: "京都动画",
		genres: ["日常", "治愈", "搞笑"],
		identity: {
			provider: "bilibili",
			sourceId: "1293",
			seasonId: "1293",
		},
	},
	{
		title: "一起一起这里那里",
		cover: "/assets/anime/yqyqzlnl.webp",
		link: "https://www.bilibili.com/bangumi/play/ss782",
		status: "planned",
		rating: 10,
		description:
			"摘希一靠近伊御就会害羞，偏偏伊御总能若无其事地说出让她脸红的话。",
		year: "2012",
		studio: "AIC",
		genres: ["日常", "治愈", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "782",
			seasonId: "782",
		},
	},
	{
		title: "斯特拉的魔法",
		cover: "/assets/anime/stldmf.webp",
		link: "https://www.bilibili.com/bangumi/play/ss5540",
		status: "onHold",
		rating: 9,
		description:
			"珠辉加入同人游戏社，接下了画师的工作。离交稿越近，脑子里的点子越难落到纸上。",
		year: "2016",
		studio: "SILVER LINK.",
		genres: ["萌系", "校园", "社团"],
		identity: {
			provider: "bilibili",
			sourceId: "5540",
			seasonId: "5540",
		},
	},
	{
		title: "魔女之旅",
		cover: "/assets/anime/mnzl.webp",
		link: "https://www.bilibili.com/bangumi/play/ss34412",
		status: "completed",
		rating: 9,
		description:
			"灰之魔女伊蕾娜骑着扫帚穿过一个个国度，在旅途中见过童话，也见过童话背后的代价。",
		year: "2020",
		studio: "C2C",
		genres: ["奇幻", "小说改", "魔法"],
		identity: {
			provider: "bilibili",
			sourceId: "28229881",
			seasonId: "34412",
		},
	},
	{
		title: "请问您今天要来点兔子吗？？～Dear My Sister～",
		cover: "/assets/anime/qwnjtyldtzmdms.webp",
		link: "https://www.bilibili.com/bangumi/play/ss24702?theme=movie",
		status: "completed",
		rating: 10,
		description:
			"心爱回老家过暑假，智乃才发现，少了那声招呼的咖啡店原来这么安静。",
		year: "2017",
		studio: "production dóA",
		genres: ["日常", "治愈", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "122632",
			seasonId: "24702",
		},
	},
	{
		title: "黄金拼图",
		cover: "/assets/anime/hjpt.webp",
		link: "https://www.bilibili.com/bangumi/play/ss443",
		status: "planned",
		rating: 10,
		description:
			"当年在英国接待小忍的爱丽丝来日本留学了，这回轮到小忍做东。",
		year: "2013",
		studio: "Studio 五组",
		genres: ["日常", "治愈", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "443",
			seasonId: "443",
		},
	},
	{
		title: "总之就是非常可爱",
		cover: "/assets/anime/zzjsfcka.webp",
		link: "https://www.bilibili.com/bangumi/play/ss34230",
		status: "completed",
		rating: 8,
		description:
			"星空好不容易再见到一见钟情的司，两人从签下结婚申请书开始学习谈恋爱。",
		year: "2020",
		studio: "Seven Arcs",
		genres: ["日常", "恋爱", "漫画改"],
		identity: {
			provider: "bilibili",
			sourceId: "28229676",
			seasonId: "34230",
		},
	},
	{
		title: "放学后海堤日记",
		cover: "/assets/anime/fxhhdrj.webp",
		link: "https://www.bilibili.com/bangumi/play/ss33026",
		status: "planned",
		rating: 10,
		description:
			"阳渚本想进手工艺部，却被拉到海堤边握起了钓竿。第一道难关是碰一碰钓上来的鱼。",
		year: "2020",
		studio: "动画工房",
		genres: ["少女", "日常", "搞笑"],
		identity: {
			provider: "bilibili",
			sourceId: "28228414",
			seasonId: "33026",
		},
	},
	{
		title: "未确认进行式",
		cover: "/assets/anime/wqrjxs.webp",
		link: "https://www.bilibili.com/bangumi/play/ss33328",
		status: "planned",
		rating: 10,
		description:
			"十六岁生日那天，小红第一次听说自己有个未婚夫，紧接着就和他还有他妹妹住到了一起。",
		year: "2014",
		studio: "动画工房",
		genres: ["搞笑", "萌系", "漫画改"],
		identity: {
			provider: "bilibili",
			sourceId: "28228719",
			seasonId: "33328",
		},
	},
	{
		title: "小桃小栗 Love Love 物语",
		cover: "/assets/anime/xtxlllwy.webp",
		link: "https://www.bilibili.com/bangumi/play/ss5016",
		status: "planned",
		rating: 10,
		description:
			"小桃以为两人刚开始交往，小栗却早就把和他有关的每个小细节都珍藏了起来。",
		year: "2016",
		studio: "SATELIGHT",
		genres: ["日常", "校园", "恋爱"],
		identity: {
			provider: "bilibili",
			sourceId: "5016",
			seasonId: "5016",
		},
	},
	{
		title: "亚托莉 -我挚爱的时光-",
		cover: "/assets/anime/ytlwzadsg.webp",
		link: "https://www.bilibili.com/bangumi/play/ss48029",
		status: "completed",
		rating: 10,
		description:
			"海水淹没了小镇，夏生潜入祖母留下的海底仓库，唤醒了沉睡其中的机器人亚托莉。",
		year: "2024",
		studio: "TROYCA",
		genres: ["科幻", "校园", "恋爱"],
		identity: {
			provider: "bilibili",
			sourceId: "22097455",
			seasonId: "48029",
		},
	},
	{
		title: "转生公主与天才千金的魔法革命",
		cover: "/assets/anime/zsgzytcqjdmfgm.webp",
		link: "https://www.bilibili.com/bangumi/play/ss44468",
		status: "completed",
		rating: 9,
		description:
			"不会魔法的公主骑着自制扫帚闯进宴会，带走了刚被解除婚约的天才千金。",
		year: "2023",
		studio: "Diomedéa",
		genres: ["奇幻", "战斗", "恋爱"],
		identity: {
			provider: "bilibili",
			sourceId: "28480896",
			seasonId: "44468",
		},
	},
	{
		title: "关于前辈很烦人的事",
		cover: "/assets/anime/gyqbhfrds.webp",
		link: "https://www.bilibili.com/bangumi/play/ss39424",
		status: "completed",
		rating: 9,
		description:
			"双叶一心想独当一面，偏偏总被武田前辈当小孩照顾。最让她烦恼的，是自己偶尔还挺开心。",
		year: "2021",
		studio: "动画工房",
		genres: ["搞笑", "恋爱", "漫画改"],
		identity: {
			provider: "bilibili",
			sourceId: "28235116",
			seasonId: "39424",
		},
	},
	{
		title: "轻音少女 第一季",
		cover: "/assets/anime/qysn1.webp",
		link: "https://www.bilibili.com/bangumi/play/ss1172",
		status: "planned",
		rating: 10,
		description:
			"不会弹吉他的平泽唯走进了快要废部的轻音部，放学后的音乐教室从此飘着红茶香。",
		year: "2009",
		studio: "京都动画",
		genres: ["日常", "音乐", "校园"],
		identity: {
			provider: "bilibili",
			sourceId: "28220978",
			seasonId: "1172",
		},
	},
	{
		title: "擅长捉弄的高木同学 剧场版",
		cover: "/assets/anime/sczndgmtxjcb.webp",
		link: "https://www.bilibili.com/bangumi/play/ss44219",
		status: "completed",
		rating: 10,
		description:
			"初中最后一个暑假，西片和高木捡到一只小猫，约好一起为它找个家。",
		year: "2022",
		studio: "新锐动画",
		genres: ["治愈", "搞笑", "校园"],
		identity: {
			provider: "bilibili",
			sourceId: "28435376",
			seasonId: "44219",
		},
	},
	{
		title: "NEW GAME!",
		cover: "/assets/anime/ng.webp",
		link: "https://www.bilibili.com/bangumi/play/ss5027",
		status: "planned",
		rating: 10,
		description:
			"青叶入职了做出她童年最爱游戏的公司，第一次坐在偶像身边，画起了游戏角色。",
		year: "2016",
		studio: "动画工房",
		genres: ["日常", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "5027",
			seasonId: "5027",
		},
	},
	{
		title: "前进吧！登山少女 第一季",
		cover: "/assets/anime/qjbdssn1.webp",
		link: "https://www.bilibili.com/bangumi/play/ss4145",
		status: "completed",
		rating: 9,
		description:
			"怕高的葵重逢儿时好友日向，两人从一座小山出发，想再看一次记忆里的山顶日出。",
		year: "2013",
		studio: "8bit",
		genres: ["日常", "泡面", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "134672",
			seasonId: "4145",
		},
	},
	{
		title: "请问您今天要来点兔子吗？？（第二季）",
		cover: "/assets/anime/qwnjtyldtzm2.webp",
		link: "https://www.bilibili.com/bangumi/play/ss2762",
		status: "completed",
		rating: 10,
		description:
			"心爱的姐姐摩卡来到小镇，平时总想当姐姐的心爱，一下子成了大家眼里的小妹妹。",
		year: "2015",
		studio: "WHITE FOX、KINEMA CITRUS",
		genres: ["日常", "萌系", "美食"],
		identity: {
			provider: "bilibili",
			sourceId: "2762",
			seasonId: "2762",
		},
	},
	{
		title: "请问您今天要来点兔子吗？？～Sing for You～",
		cover: "/assets/anime/qwnjtyldtzmsfy.webp",
		link: "https://www.bilibili.com/bangumi/play/ss30288",
		status: "completed",
		rating: 10,
		description:
			"智乃被选为音乐会的独唱者。理世安排了一场特训，结果大家先在卡拉 OK 唱嗨了。",
		year: "2019",
		studio: "production dóA",
		genres: ["日常", "治愈", "搞笑"],
		identity: {
			provider: "bilibili",
			sourceId: "28225115",
			seasonId: "30288",
		},
	},
	{
		title: "牵牛花与加濑同学。",
		cover: "/assets/anime/qnhyjltx.webp",
		link: "https://www.bilibili.com/bangumi/play/ss24951",
		status: "completed",
		rating: 9,
		description:
			"山田在花坛边照料牵牛花，加濑在跑道上练习。两人的视线，渐渐越过了操场。",
		year: "2018",
		studio: "ZEXCS",
		genres: ["日常", "校园", "漫画改"],
		identity: {
			provider: "bilibili",
			sourceId: "952544",
			seasonId: "24951",
		},
	},
	{
		title: "小木乃伊到我家",
		cover: "/assets/anime/xmnydwj.webp",
		link: "https://www.bilibili.com/bangumi/play/ss21720",
		status: "completed",
		rating: 8,
		description:
			"父亲从埃及寄来一口大棺材，柏木空打开一看，里面的小木乃伊刚好能捧在手心。",
		year: "2018",
		studio: "8bit",
		genres: ["日常", "搞笑", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "11732",
			seasonId: "21720",
		},
	},
	{
		title: "请问您今天要来点兔子吗？BLOOM",
		cover: "/assets/anime/qwnjtyldtzm3.webp",
		link: "https://www.bilibili.com/bangumi/play/ss34415",
		status: "completed",
		rating: 10,
		description:
			"小镇入秋，校园祭和万圣节接踵而来，智乃她们也开始琢磨明年要穿哪所高中的制服。",
		year: "2020",
		studio: "Encourage Films",
		genres: ["日常", "治愈", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "28229884",
			seasonId: "34415",
		},
	},
	{
		title: "花丸幼稚园",
		cover: "/assets/anime/hwyzy.webp",
		link: "https://www.bilibili.com/bangumi/play/ss982",
		status: "completed",
		rating: 9,
		description:
			"新老师土田刚到花丸幼稚园，杏、小梅和柊就用层出不穷的奇思妙想给他上了一课。",
		year: "2010",
		studio: "GAINAX",
		genres: ["日常", "治愈", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "982",
			seasonId: "982",
		},
	},
	{
		title: "鹿乃子乃子乃子虎视眈眈",
		cover: "/assets/anime/lnznznzhsdd.webp",
		link: "https://www.bilibili.com/bangumi/play/ss48923",
		status: "completed",
		rating: 7,
		description:
			"虎子救下一个鹿角挂在电线上的女孩，从此她的优等生形象每天都要经受鹿部的考验。",
		year: "2024",
		studio: "WIT STUDIO",
		genres: ["搞笑", "校园", "漫画改"],
		identity: {
			provider: "bilibili",
			sourceId: "23187923",
			seasonId: "48923",
		},
	},
	{
		title: "One Room 第三季",
		cover: "/assets/anime/or3.webp",
		link: "https://www.bilibili.com/bangumi/play/ss34715",
		status: "completed",
		rating: 9,
		description:
			"暑假将近，只有两个人的园艺部还得照看花草。总爱捉弄你的学妹，最近似乎藏着心事。",
		year: "2020",
		studio: "ZERO-G",
		genres: ["日常", "治愈", "泡面"],
		identity: {
			provider: "bilibili",
			sourceId: "28230234",
			seasonId: "34715",
		},
	},
	{
		title: "出租女友 第一季",
		cover: "/assets/anime/czny1.webp",
		link: "https://www.bilibili.com/bangumi/play/ss33865",
		status: "dropped",
		rating: 6,
		description:
			"失恋的和也租了一位女友，原本只约好见一次面，却在家人面前把这场戏越演越真。",
		year: "2020",
		studio: "TMS Entertainment",
		genres: ["恋爱", "漫画改"],
		identity: {
			provider: "bilibili",
			sourceId: "28229298",
			seasonId: "33865",
		},
	},
	{
		title: "One Room 第二季",
		cover: "/assets/anime/or2.webp",
		link: "https://www.bilibili.com/bangumi/play/ss24572",
		status: "completed",
		rating: 9,
		description:
			"住在七桥汤的日子，常从御乃梨来叫你起床开始。第二季以第一人称讲述三段相遇。",
		year: "2018",
		studio: "ZERO-G",
		genres: ["日常", "治愈", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "103032",
			seasonId: "24572",
		},
	},
	{
		title: "擅长捉弄的高木同学 第二季",
		cover: "/assets/anime/sczndgmtx2.webp",
		link: "https://www.bilibili.com/bangumi/play/ss28006",
		status: "completed",
		rating: 10,
		description:
			"西片还在盘算下一场胜负，一句夏日祭的邀请，却比任何捉弄都更难说出口。",
		year: "2019",
		studio: "新锐动画",
		genres: ["日常", "搞笑", "校园"],
		identity: {
			provider: "bilibili",
			sourceId: "28221403",
			seasonId: "28006",
		},
	},
	{
		title: "天体的秩序",
		cover: "/assets/anime/ttdzx.webp",
		link: "https://www.bilibili.com/bangumi/play/ss296",
		status: "completed",
		rating: 10,
		description:
			"乃乃香回到阔别多年的湖畔小镇，头顶的圆盘依然悬着，儿时朋友之间却多了隔阂。",
		year: "2014",
		studio: "Studio 3Hz",
		genres: ["日常", "治愈", "奇幻"],
		identity: {
			provider: "bilibili",
			sourceId: "296",
			seasonId: "296",
		},
	},
	{
		title: "擅长捉弄的高木同学 第三季",
		cover: "/assets/anime/sczndgmtx3.webp",
		link: "https://www.bilibili.com/bangumi/play/ss40156",
		status: "completed",
		rating: 10,
		description:
			"从文化祭到情人节，西片终于开始琢磨，高木那些半开玩笑的话里藏着几分认真。",
		year: "2022",
		studio: "新锐动画",
		genres: ["校园", "恋爱", "漫画改"],
		identity: {
			provider: "bilibili",
			sourceId: "28235860",
			seasonId: "40156",
		},
	},
	{
		title: "小林家的龙女仆 第二季",
		cover: "/assets/anime/xljdlnp2.webp",
		link: "https://www.bilibili.com/bangumi/play/ss38921",
		status: "dropped",
		rating: 9,
		description:
			"托尔刚习惯小林家的生活，又一条龙找上门来。气势汹汹的伊露露也有想守护的东西。",
		year: "2021",
		studio: "京都动画",
		genres: ["日常", "搞笑", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "28234613",
			seasonId: "38921",
		},
	},
	{
		title: "不当哥哥了！",
		cover: "/assets/anime/bdggl.webp",
		link: "https://www.bilibili.com/bangumi/play/ss44493",
		status: "completed",
		rating: 9,
		description:
			"真寻一觉醒来变成了女孩子，在妹妹的改造计划下，久违地背起书包回到学校。",
		year: "2023",
		studio: "Studio Bind",
		genres: ["日常", "搞笑", "校园"],
		identity: {
			provider: "bilibili",
			sourceId: "28480920",
			seasonId: "44493",
		},
	},
	{
		title: "春原庄的管理人小姐",
		cover: "/assets/anime/cyzdglrxj.webp",
		link: "https://www.bilibili.com/bangumi/play/ss28321",
		status: "completed",
		rating: 9,
		description:
			"亚树独自来到东京求学，想在春原庄学会独立，却遇上了格外会照顾人的管理员和学姐们。",
		year: "2018",
		studio: "SILVER LINK.",
		genres: ["日常", "漫画改"],
		identity: {
			provider: "bilibili",
			sourceId: "28222067",
			seasonId: "28321",
		},
	},
	{
		title: "白圣女与黑牧师",
		cover: "/assets/anime/bsnyhms.webp",
		link: "https://www.bilibili.com/bangumi/play/ss45504",
		status: "completed",
		rating: 10,
		description:
			"在人前端庄的圣女一回家就懒洋洋地躺下。牧师能看出她哪里不舒服，唯独看不懂她的暗恋。",
		year: "2023",
		studio: "动画工房",
		genres: ["日常", "治愈", "奇幻"],
		identity: {
			provider: "bilibili",
			sourceId: "20290749",
			seasonId: "45504",
		},
	},
	{
		title: "擅长捉弄的高木同学 第一季",
		cover: "/assets/anime/sczndgmtx1.webp",
		link: "https://www.bilibili.com/bangumi/play/ss47388",
		status: "completed",
		rating: 9,
		description:
			"西片每天都在研究怎样才能让同桌高木脸红，可每次先红了脸的总是他自己。",
		year: "2018",
		studio: "新锐动画",
		genres: ["日常", "搞笑", "校园"],
		identity: {
			provider: "bilibili",
			sourceId: "21214905",
			seasonId: "47388",
		},
	},
	{
		title: "悠哉日常大王 第三季",
		cover: "/assets/anime/yzrcdw3.webp",
		link: "https://www.bilibili.com/bangumi/play/ss36204",
		status: "completed",
		rating: 10,
		description:
			"旭丘分校的五个孩子一起上课、捉虫、练乐器。沿着熟悉的乡间小路，又走过了一年四季。",
		year: "2021",
		studio: "SILVER LINK.",
		genres: ["日常", "治愈", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "28231846",
			seasonId: "36204",
		},
	},
	{
		title: "女孩的钓鱼慢活",
		cover: "/assets/anime/nhddymh.webp",
		link: "https://www.bilibili.com/bangumi/play/ss40242",
		status: "onHold",
		rating: 10,
		description:
			"日和把父亲教给她的飞蝇钓分享给海边偶遇的小春，回家才发现两人即将成为姐妹。",
		year: "2022",
		studio: "CONNECT",
		genres: ["日常", "治愈", "漫画改"],
		identity: {
			provider: "bilibili",
			sourceId: "28235946",
			seasonId: "40242",
		},
	},
	{
		title: "孤独摇滚！",
		cover: "/assets/anime/gdyg.webp",
		link: "https://www.bilibili.com/bangumi/play/ss43164",
		status: "completed",
		rating: 10,
		description:
			"后藤独平时躲在壁橱里练吉他，某天被虹夏拉去救场，第一次和乐队站上了舞台。",
		year: "2022",
		studio: "CloverWorks",
		genres: ["日常", "音乐", "漫画改"],
		identity: {
			provider: "bilibili",
			sourceId: "28339735",
			seasonId: "43164",
		},
	},
	{
		title: "这个美术社大有问题！",
		cover: "/assets/anime/zgmssdywt.webp",
		link: "https://www.bilibili.com/bangumi/play/ss5043",
		status: "completed",
		rating: 10,
		description:
			"美术部的内卷只想画出理想的二次元新娘，身旁的宇佐美却希望他偶尔也看看自己。",
		year: "2016",
		studio: "feel.",
		genres: ["日常", "校园"],
		identity: {
			provider: "bilibili",
			sourceId: "5043",
			seasonId: "5043",
		},
	},
	{
		title: "变态王子与不笑猫",
		cover: "/assets/anime/btwzybxm.webp",
		link: "https://www.bilibili.com/bangumi/play/ss413",
		status: "completed",
		rating: 9,
		description:
			"阳人和月子向不笑猫许下愿望，一个藏不住心里话，一个再也没法把心情写在脸上。",
		year: "2013",
		studio: "J.C.STAFF",
		genres: ["日常", "恋爱", "小说改"],
		identity: {
			provider: "bilibili",
			sourceId: "413",
			seasonId: "413",
		},
	},
	{
		title: "房东青春期！",
		cover: "/assets/anime/fdqcq.webp",
		link: "https://www.bilibili.com/bangumi/play/ss3116",
		status: "completed",
		rating: 9,
		description:
			"前田搬进小公寓，发现房东是个还在上初中的女孩，做饭和打理家务却比自己熟练得多。",
		year: "2016",
		studio: "Seven Arcs Pictures",
		genres: ["日常", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "3116",
			seasonId: "3116",
		},
	},
	{
		title: "小林家的龙女仆",
		cover: "/assets/anime/xljdlnp1.webp",
		link: "https://www.bilibili.com/bangumi/play/ss5800",
		status: "completed",
		rating: 9,
		description:
			"小林酒后随口发出的邀请，第二天就有了回音。一条龙穿着女仆装，站在她家门口。",
		year: "2017",
		studio: "京都动画",
		genres: ["日常", "搞笑", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "5800",
			seasonId: "5800",
		},
	},
	{
		title: "猫咪日常",
		cover: "/assets/anime/mmrc.webp",
		link: "https://www.bilibili.com/bangumi/play/ss5786",
		status: "completed",
		rating: 9,
		description:
			"怕生的友子回到家，迎接她的是三只性格迥异的猫。光是争着撒娇，就够热闹一晚上。",
		year: "2017",
		studio: "EMT Squared",
		genres: ["日常", "泡面", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "5786",
			seasonId: "5786",
		},
	},
	{
		title: "天真与闪电",
		cover: "/assets/anime/tzysd.webp",
		link: "https://www.bilibili.com/bangumi/play/ss5029",
		status: "completed",
		rating: 9,
		description:
			"独自带女儿的犬冢老师从一锅白米饭学起，和女儿、小鸟一起把晚饭做得有滋有味。",
		year: "2016",
		studio: "TMS Entertainment",
		genres: ["日常", "治愈", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "5029",
			seasonId: "5029",
		},
	},
	{
		title: "熊熊勇闯异世界",
		cover: "/assets/anime/xxycysj.webp",
		link: "https://www.bilibili.com/bangumi/play/ss34410",
		status: "completed",
		rating: 8,
		description:
			"优奈带着一套熊熊装备来到异世界。衣服虽然显眼，打怪、赶路和帮人解围却样样在行。",
		year: "2020",
		studio: "EMT Squared",
		genres: ["萌系", "小说改", "魔法"],
		identity: {
			provider: "bilibili",
			sourceId: "28229879",
			seasonId: "34410",
		},
	},
	{
		title: "剧场版 悠哉日常大王 Vacation",
		cover: "/assets/anime/jcbyzrcdwv.webp",
		link: "https://www.bilibili.com/bangumi/play/ss26632?theme=movie",
		status: "completed",
		rating: 10,
		description:
			"一张抽奖券把旭丘分校的大家带到冲绳。夏海在海边交了新朋友，也第一次盼着暑假过慢一点。",
		year: "2018",
		studio: "SILVER LINK.",
		genres: ["日常", "治愈", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "16899731",
			seasonId: "26632",
		},
	},
	{
		title: "天使降临到我身边",
		cover: "/assets/anime/tsjldwsb.webp",
		link: "https://www.bilibili.com/bangumi/play/ss26291",
		status: "completed",
		rating: 10,
		description:
			"怕生的宫子想和妹妹带回家的朋友打好关系，便拿出了做点心和缝衣服的看家本领。",
		year: "2019",
		studio: "动画工房",
		genres: ["日常", "治愈", "搞笑"],
		identity: {
			provider: "bilibili",
			sourceId: "4316442",
			seasonId: "26291",
		},
	},
	{
		title: "埃罗芒阿老师",
		cover: "/assets/anime/elmals.webp",
		link: "https://www.bilibili.com/bangumi/play/ss5997",
		status: "completed",
		rating: 9,
		description:
			"轻小说作家正宗终于见到了合作已久的插画师，原来对方就住在自家楼上那扇紧闭的门后。",
		year: "2017",
		studio: "A-1 Pictures",
		genres: ["搞笑", "恋爱", "小说改"],
		identity: {
			provider: "bilibili",
			sourceId: "5997",
			seasonId: "5997",
		},
	},
	{
		title: "笨拙之极的上野",
		cover: "/assets/anime/bzzjdsy.webp",
		link: "https://www.bilibili.com/bangumi/play/ss26298",
		status: "completed",
		rating: 10,
		description:
			"科学部部长上野想让学弟田中明白自己的心意，发明了一屋子奇怪的装置，却始终说不出那句话。",
		year: "2019",
		studio: "Lesprit",
		genres: ["搞笑", "校园", "恋爱"],
		identity: {
			provider: "bilibili",
			sourceId: "4762714",
			seasonId: "26298",
		},
	},
	{
		title: "妖精森林的小不点",
		cover: "/assets/anime/yjsldxbd.webp",
		link: "https://www.bilibili.com/bangumi/play/ss21717",
		status: "completed",
		rating: 10,
		description:
			"两个身高九厘米的小人住在树洞里，搭鸟出门，拿树叶挡雨，偶尔还要修修自家的屋顶。",
		year: "2018",
		studio: "Lerche",
		genres: ["日常", "奇幻", "萌系"],
		identity: {
			provider: "bilibili",
			sourceId: "11672",
			seasonId: "21717",
		},
	},
	{
		title: "悠哉日常大王 Repeat OAD",
		cover: "/assets/anime/yzrcdwroad.webp",
		link: "https://www.bilibili.com/bangumi/play/ss5567",
		status: "completed",
		rating: 10,
		description:
			"做点心、捡果实、去雪地里撒欢。转学到旭丘的萤，把四季都过出了新鲜感。",
		year: "2016",
		studio: "SILVER LINK.",
		genres: ["少女", "日常"],
		identity: {
			provider: "bilibili",
			sourceId: "5567",
			seasonId: "5567",
		},
	},
	{
		title: "摇曳百合 第一季",
		cover: "/assets/anime/yybh1.webp",
		link: "https://bgm.tv/subject/14588",
		status: "onHold",
		rating: 10,
		description:
			"灯里和朋友们把闲置的茶道部活动室变成了娱乐部。正愁放学后玩点什么，学生会就找上门来了。",
		year: "2011",
		studio: "动画工房",
		genres: ["校园", "日常", "搞笑"],
		identity: {
			provider: "bangumi",
			sourceId: "14588",
			subjectId: "14588",
		},
	},
];
