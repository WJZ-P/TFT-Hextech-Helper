import {UnitClass_S16, UnitOrigin_S16, UnitClass_S4_5, UnitOrigin_S4_5, UnitClass_S17, UnitOrigin_S17, UnitClass_S18, UnitOrigin_S18, UnitClass_S19, UnitOrigin_S19} from "./trait.ts";
import {TFTUnit} from "../TFTProtocol.ts";

export const TFT_SPECIAL_CHESS = {
    //  特殊的棋子，比如基础装备锻造器，这种不属于英雄
    "基础装备锻造器": {
        displayName: "基础装备锻造器",
        englishId: "TFT16_ItemForge",
        price: 8,   // what the fuck? 但数据是这么写的
        traits: [],
        origins: [],
        classes: [],
        attackRange: 0
    },
    "成装锻造器": {
        displayName: "成装锻造器",
        englishId: "TFT_ArmoryKeyCompleted",
        price: 0,   // what the fuck? 但数据是这么写的
        traits: [],
        origins: [],
        classes: [],
        attackRange: 0
    },
    "神器装备锻造器": {
        displayName: "神器装备锻造器",
        englishId: "TFT_ArmoryKeyOrnn",
        price: 8,   // what the fuck? 但数据是这么写的
        traits: [],
        origins: [],
        classes: [],
        attackRange: 0
    },
    "辅助装锻造器": {
        displayName: "辅助装锻造器",
        englishId: "TFT_ArmoryKeySupport",
        price: 8,   // what the fuck? 但数据是这么写的
        traits: [],
        origins: [],
        classes: [],
        attackRange: 0  
    },
    "训练假人": {
        displayName: "训练假人",
        englishId: "TFT16_TrainingDummy",
        price: 1,   // what the fuck? 但数据是这么写的
        traits: [],
        origins: [],
        classes: [],
        attackRange: 0
    },
    "魔像": {
        displayName: "魔像",
        englishId: "TFT16_Golem",
        price: 0,
        traits: [],
        origins: [],
        classes: [],
        attackRange: 1
    },
    // 【S17】未来战士核心（备战席内显示名为"时空核心"）
    // - 由 S17 未来战士羁绊攒经验后在备战席自动生成
    // - 不可购买、不可用作上场战斗的英雄棋子
    // - 唯一可执行的操作就是"出售"，出售后返还 2 经验值
    // - 与锻造器一样：右键时不显示英雄详情面板，而是在鼠标点击位置弹出浮窗
    //   所以归类到"右键弹浮窗"的特殊棋子分组里
    "未来战士核心": {
        displayName: "未来战士核心",
        englishId: "TFT17_Timebreaker_Core",
        price: 0,
        traits: [],
        origins: [],
        classes: [],
        attackRange: 0
    },
    // "提伯斯": {
    //     displayName: "提伯斯",
    //     englishId: "TFT16_AnnieTibbers",
    //     price: 0,
    //     traits: [UnitClass_S16.Sorcerer],
    //     origins: [],
    //     classes: [UnitClass_S16.Sorcerer],
    //     attackRange: 1
    // },
} satisfies Record<string, TFTUnit>;

/**
 * 不可售卖但能上场的棋子名称集合
 * @description 这些棋子会出现在备战席或场上，但无法通过卖出操作移除。
 *              如果尝试对它们执行 sellUnit，不会有任何效果，反而浪费操作时间并干扰后续逻辑。
 *              - 训练假人：系统赠送的 1 费假人，不可售卖
 *              - 魔像：某些海克斯科技效果生成的单位，不可售卖
 *              - 迷你黑洞：S17 暗星羁绊场上生成的召唤物，不可售卖
 *              - 未来战士核心：S17 未来战士羁绊攒经验后在备战席生成的道具单位，
 *                             虽能上场但不可售卖（出售有专属逻辑：右键点击后会转为经验值）
 */
export const UNSELLABLE_BOARD_UNITS: ReadonlySet<string> = new Set([
    "训练假人",
    "魔像",
    "迷你黑洞",
    "未来战士核心",
]);

/**
 * 不可购买的棋子名称集合
 * @description 这些棋子无法在商店中购买，它们是由海克斯科技、技能召唤、羁绊效果等系统机制生成的单位。
 *              前端在展示棋子池（如自定义阵容的拖拽选择器）时，应过滤掉这些棋子。
 *
 *              按来源分类：
 *              - 【锻造器类】基础/成装/神器/辅助装锻造器：海克斯科技奖励的装备选择器，不是真正的棋子
 *              - 【系统赠送】训练假人：系统赠送的假人单位
 *              - 【海克斯召唤】魔像："魔像化"海克斯生成的单位
 *              - 【技能召唤】提伯斯：安妮技能召唤的熊
 *              - 【羁绊召唤 S17】迷你黑洞：暗星羁绊场上生成的召唤物
 *              - 【羁绊产物 S17】未来战士核心：未来战士攒经验生成的道具单位，备战席显示为"时空核心"
 */
export const UNPURCHASABLE_CHESS: ReadonlySet<string> = new Set([
    "基础装备锻造器",
    "成装锻造器",
    "神器装备锻造器",
    "辅助装锻造器",
    "训练假人",
    "魔像",
    "提伯斯",
    "迷你黑洞",         // S17 暗星羁绊召唤物
    "未来战士核心",     // S17 未来战士羁绊产物（备战席显示为"时空核心"）
]);

/**
 * 云顶十六赛季(英雄联盟传奇)的棋子数据
 */
export const _TFT_16_CHESS_DATA = {
    //  特殊棋子
    ...TFT_SPECIAL_CHESS,

    // 1 费棋子
    "泰达米尔": {
        displayName: "泰达米尔",
        englishId: "TFT16_Tryndamere",
        price: 2,
        traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Slayer],
        origins: [UnitOrigin_S16.Freljord],
        classes: [UnitClass_S16.Slayer],
        attackRange: 1
    },
    "俄洛伊": {
        displayName: "俄洛伊",
        englishId: "TFT16_Illaoi",
        price: 1,
        traits: [UnitOrigin_S16.Bilgewater, UnitClass_S16.Bruiser],
        origins: [UnitOrigin_S16.Bilgewater],
        classes: [UnitClass_S16.Bruiser],
        attackRange: 1
    },
    "贝蕾亚": {
        displayName: "贝蕾亚",
        englishId: "TFT16_Briar",
        price: 1,
        traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Slayer, UnitClass_S16.Juggernaut],
        origins: [UnitOrigin_S16.Noxus],
        classes: [UnitClass_S16.Slayer, UnitClass_S16.Juggernaut],
        attackRange: 1
    },
    "艾尼维亚": {
        displayName: "艾尼维亚",
        englishId: "TFT16_Anivia",
        price: 1,
        traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Invoker],
        origins: [UnitOrigin_S16.Freljord],
        classes: [UnitClass_S16.Invoker],
        attackRange: 4
    },
    "嘉文四世": {
        displayName: "嘉文四世",
        englishId: "TFT16_JarvanIV",
        price: 1,
        traits: [UnitOrigin_S16.Demacia, UnitClass_S16.Defender],
        origins: [UnitOrigin_S16.Demacia],
        classes: [UnitClass_S16.Defender],
        attackRange: 1
    },
    "烬": {
        displayName: "烬",
        englishId: "TFT16_Jhin",
        price: 1,
        traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Gunslinger],
        origins: [UnitOrigin_S16.Ionia],
        classes: [UnitClass_S16.Gunslinger],
        attackRange: 4
    },
    "凯特琳": {
        displayName: "凯特琳",
        englishId: "TFT16_Caitlyn",
        price: 1,
        traits: [UnitOrigin_S16.Piltover, UnitClass_S16.Longshot],
        origins: [UnitOrigin_S16.Piltover],
        classes: [UnitClass_S16.Longshot],
        attackRange: 6
    },
    "克格莫": {
        displayName: "克格莫",
        englishId: "TFT16_KogMaw",
        price: 1,
        traits: [UnitOrigin_S16.Void, UnitClass_S16.Sorcerer, UnitClass_S16.Longshot],
        origins: [UnitOrigin_S16.Void],
        classes: [UnitClass_S16.Sorcerer, UnitClass_S16.Longshot],
        attackRange: 6
    },
    "璐璐": {
        displayName: "璐璐",
        englishId: "TFT16_Lulu",
        price: 1,
        traits: [UnitOrigin_S16.Yordle, UnitClass_S16.Sorcerer],
        origins: [UnitOrigin_S16.Yordle],
        classes: [UnitClass_S16.Sorcerer],
        attackRange: 4
    },
    "奇亚娜": {
        displayName: "奇亚娜",
        englishId: "TFT16_Qiyana",
        price: 1,
        traits: [UnitOrigin_S16.Ixtal, UnitClass_S16.Slayer],
        origins: [UnitOrigin_S16.Ixtal],
        classes: [UnitClass_S16.Slayer],
        attackRange: 1
    },
    "兰博": {
        displayName: "兰博",
        englishId: "TFT16_Rumble",
        price: 1,
        traits: [UnitOrigin_S16.Yordle, UnitClass_S16.Defender],
        origins: [UnitOrigin_S16.Yordle],
        classes: [UnitClass_S16.Defender],
        attackRange: 1
    },
    "慎": {
        displayName: "慎",
        englishId: "TFT16_Shen",
        price: 1,
        traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Bruiser],
        origins: [UnitOrigin_S16.Ionia],
        classes: [UnitClass_S16.Bruiser],
        attackRange: 1
    },
    "娑娜": {
        displayName: "娑娜",
        englishId: "TFT16_Sona",
        price: 1,
        traits: [UnitOrigin_S16.Demacia, UnitClass_S16.Invoker],
        origins: [UnitOrigin_S16.Demacia],
        classes: [UnitClass_S16.Invoker],
        attackRange: 4
    },
    "佛耶戈": {
        displayName: "佛耶戈",
        englishId: "TFT16_Viego",
        price: 1,
        traits: [UnitOrigin_S16.ShadowIsles, UnitClass_S16.Rapidfire],
        origins: [UnitOrigin_S16.ShadowIsles],
        classes: [UnitClass_S16.Rapidfire],
        attackRange: 1
    },
    "布里茨": {
        displayName: "布里茨",
        englishId: "TFT16_Blitzcrank",
        price: 1,
        traits: [UnitOrigin_S16.Zaun, UnitClass_S16.Juggernaut],
        origins: [UnitOrigin_S16.Zaun],
        classes: [UnitClass_S16.Juggernaut],
        attackRange: 1
    },

    // 2 费棋子
    "厄斐琉斯": {
        displayName: "厄斐琉斯",
        englishId: "TFT16_Aphelios",
        price: 2,
        traits: [UnitOrigin_S16.Targon],
        origins: [UnitOrigin_S16.Targon],
        classes: [],
        attackRange: 4
    },
    "艾希": {
        displayName: "艾希",
        englishId: "TFT16_Ashe",
        price: 2,
        traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Rapidfire],
        origins: [UnitOrigin_S16.Freljord],
        classes: [UnitClass_S16.Rapidfire],
        attackRange: 4
    },
    "科加斯": {
        displayName: "科加斯",
        englishId: "TFT16_ChoGath",
        price: 2,
        traits: [UnitOrigin_S16.Void, UnitClass_S16.Juggernaut],
        origins: [UnitOrigin_S16.Void],
        classes: [UnitClass_S16.Juggernaut],
        attackRange: 1
    },
    "崔斯特": {
        displayName: "崔斯特",
        englishId: "TFT16_TwistedFate",
        price: 2,
        traits: [UnitOrigin_S16.Bilgewater, UnitClass_S16.Rapidfire],
        origins: [UnitOrigin_S16.Bilgewater],
        classes: [UnitClass_S16.Rapidfire],
        attackRange: 4
    },
    "艾克": {
        displayName: "艾克",
        englishId: "TFT16_Ekko",
        price: 2,
        traits: [UnitOrigin_S16.Zaun, UnitClass_S16.Magus],
        origins: [UnitOrigin_S16.Zaun],
        classes: [UnitClass_S16.Magus],
        attackRange: 1
    },
    "格雷福斯": {
        displayName: "格雷福斯",
        englishId: "TFT16_Graves",
        price: 2,
        traits: [UnitOrigin_S16.Bilgewater, UnitClass_S16.Gunslinger],
        origins: [UnitOrigin_S16.Bilgewater],
        classes: [UnitClass_S16.Gunslinger],
        attackRange: 2
    },
    "妮蔻": {
        displayName: "妮蔻",
        englishId: "TFT16_Neeko",
        price: 2,
        traits: [UnitOrigin_S16.Ixtal, UnitClass_S16.Sorcerer, UnitClass_S16.Defender],
        origins: [UnitOrigin_S16.Ixtal],
        classes: [UnitClass_S16.Sorcerer, UnitClass_S16.Defender],
        attackRange: 1
    },
    "奥莉安娜": {
        displayName: "奥莉安娜",
        englishId: "TFT16_Orianna",
        price: 2,
        traits: [UnitOrigin_S16.Piltover, UnitClass_S16.Invoker],
        origins: [UnitOrigin_S16.Piltover],
        classes: [UnitClass_S16.Invoker],
        attackRange: 4
    },
    "波比": {
        displayName: "波比",
        englishId: "TFT16_Poppy",
        price: 2,
        traits: [UnitOrigin_S16.Demacia, UnitOrigin_S16.Yordle, UnitClass_S16.Juggernaut],
        origins: [UnitOrigin_S16.Demacia, UnitOrigin_S16.Yordle],
        classes: [UnitClass_S16.Juggernaut],
        attackRange: 1
    },
    "雷克塞": {
        displayName: "雷克塞",
        englishId: "TFT16_RekSai",
        price: 2,
        traits: [UnitOrigin_S16.Void, UnitClass_S16.Vanquisher],
        origins: [UnitOrigin_S16.Void],
        classes: [UnitClass_S16.Vanquisher],
        attackRange: 1
    },
    "赛恩": {
        displayName: "赛恩",
        englishId: "TFT16_Sion",
        price: 2,
        traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Bruiser],
        origins: [UnitOrigin_S16.Noxus],
        classes: [UnitClass_S16.Bruiser],
        attackRange: 1
    },
    "提莫": {
        displayName: "提莫",
        englishId: "TFT16_Teemo",
        price: 2,
        traits: [UnitOrigin_S16.Yordle, UnitClass_S16.Longshot],
        origins: [UnitOrigin_S16.Yordle],
        classes: [UnitClass_S16.Longshot],
        attackRange: 6
    },
    "崔丝塔娜": {
        displayName: "崔丝塔娜",
        englishId: "TFT16_Tristana",
        price: 2,
        traits: [UnitOrigin_S16.Yordle, UnitClass_S16.Gunslinger],
        origins: [UnitOrigin_S16.Yordle],
        classes: [UnitClass_S16.Gunslinger],
        attackRange: 4
    },
    "蔚": {
        displayName: "蔚",
        englishId: "TFT16_Vi",
        price: 2,
        traits: [UnitOrigin_S16.Piltover, UnitOrigin_S16.Zaun, UnitClass_S16.Defender],
        origins: [UnitOrigin_S16.Piltover, UnitOrigin_S16.Zaun],
        classes: [UnitClass_S16.Defender],
        attackRange: 1
    },
    "亚索": {
        displayName: "亚索",
        englishId: "TFT16_Yasuo",
        price: 2,
        traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Slayer],
        origins: [UnitOrigin_S16.Ionia],
        classes: [UnitClass_S16.Slayer],
        attackRange: 1
    },
    "约里克": {
        displayName: "约里克",
        englishId: "TFT16_Yorick",
        price: 2,
        traits: [UnitOrigin_S16.ShadowIsles, UnitClass_S16.Warden],
        origins: [UnitOrigin_S16.ShadowIsles],
        classes: [UnitClass_S16.Warden],
        attackRange: 1
    },
    "赵信": {
        displayName: "赵信",
        englishId: "TFT16_XinZhao",
        price: 2,
        traits: [UnitOrigin_S16.Demacia, UnitOrigin_S16.Ionia, UnitClass_S16.Warden],
        origins: [UnitOrigin_S16.Demacia, UnitOrigin_S16.Ionia],
        classes: [UnitClass_S16.Warden],
        attackRange: 1
    },

    // 3 费棋子
    "阿狸": {
        displayName: "阿狸",
        englishId: "TFT16_Ahri",
        price: 3,
        traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Sorcerer],
        origins: [UnitOrigin_S16.Ionia],
        classes: [UnitClass_S16.Sorcerer],
        attackRange: 4
    },
    "巴德": {
        displayName: "巴德",
        englishId: "TFT16_Bard",
        price: 3,
        traits: [UnitOrigin_S16.Caretaker],
        origins: [UnitOrigin_S16.Caretaker],
        classes: [],
        attackRange: 4
    },
    "德莱文": {
        displayName: "德莱文",
        englishId: "TFT16_Draven",
        price: 3,
        traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Rapidfire],
        origins: [UnitOrigin_S16.Noxus],
        classes: [UnitClass_S16.Rapidfire],
        attackRange: 4
    },
    "德莱厄斯": {
        displayName: "德莱厄斯",
        englishId: "TFT16_Darius",
        price: 3,
        traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Defender],
        origins: [UnitOrigin_S16.Noxus],
        classes: [UnitClass_S16.Defender],
        attackRange: 1
    },
    "格温": {
        displayName: "格温",
        englishId: "TFT16_Gwen",
        price: 3,
        traits: [UnitOrigin_S16.ShadowIsles, UnitClass_S16.Magus],
        origins: [UnitOrigin_S16.ShadowIsles],
        classes: [UnitClass_S16.Magus],
        attackRange: 1
    },
    "金克丝": {
        displayName: "金克丝",
        englishId: "TFT16_Jinx",
        price: 3,
        traits: [UnitOrigin_S16.Zaun, UnitClass_S16.Gunslinger],
        origins: [UnitOrigin_S16.Zaun],
        classes: [UnitClass_S16.Gunslinger],
        attackRange: 4
    },
    "凯南": {
        displayName: "凯南",
        englishId: "TFT16_Kennen",
        price: 3,
        traits: [UnitOrigin_S16.Ionia, UnitOrigin_S16.Yordle, UnitClass_S16.Defender],
        origins: [UnitOrigin_S16.Ionia, UnitOrigin_S16.Yordle],
        classes: [UnitClass_S16.Defender],
        attackRange: 1
    },
    "可酷伯与悠米": {
        displayName: "可酷伯与悠米",
        englishId: "TFT16_Kobuko",
        price: 3,
        traits: [UnitOrigin_S16.Yordle, UnitClass_S16.Bruiser, UnitClass_S16.Invoker],
        origins: [UnitOrigin_S16.Yordle],
        classes: [UnitClass_S16.Bruiser, UnitClass_S16.Invoker],
        attackRange: 1
    },
    "乐芙兰": {
        displayName: "乐芙兰",
        englishId: "TFT16_Leblanc",
        price: 3,
        traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Invoker],
        origins: [UnitOrigin_S16.Noxus],
        classes: [UnitClass_S16.Invoker],
        attackRange: 4
    },
    "洛里斯": {
        displayName: "洛里斯",
        englishId: "TFT16_Loris",
        price: 3,
        traits: [UnitOrigin_S16.Piltover, UnitClass_S16.Warden],
        origins: [UnitOrigin_S16.Piltover],
        classes: [UnitClass_S16.Warden],
        attackRange: 1
    },
    "玛尔扎哈": {
        displayName: "玛尔扎哈",
        englishId: "TFT16_Malzahar",
        price: 3,
        traits: [UnitOrigin_S16.Void, UnitClass_S16.Magus],
        origins: [UnitOrigin_S16.Void],
        classes: [UnitClass_S16.Magus],
        attackRange: 4
    },
    "米利欧": {
        displayName: "米利欧",
        englishId: "TFT16_Milio",
        price: 3,
        traits: [UnitOrigin_S16.Ixtal, UnitClass_S16.Invoker],
        origins: [UnitOrigin_S16.Ixtal],
        classes: [UnitClass_S16.Invoker],
        attackRange: 4
    },
    "诺提勒斯": {
        displayName: "诺提勒斯",
        englishId: "TFT16_Nautilus",
        price: 3,
        traits: [UnitOrigin_S16.Bilgewater, UnitClass_S16.Juggernaut, UnitClass_S16.Warden],
        origins: [UnitOrigin_S16.Bilgewater],
        classes: [UnitClass_S16.Juggernaut, UnitClass_S16.Warden],
        attackRange: 1
    },
    "普朗克": {
        displayName: "普朗克",
        englishId: "TFT16_Gangplank",
        price: 3,
        traits: [UnitOrigin_S16.Bilgewater, UnitClass_S16.Slayer, UnitClass_S16.Vanquisher],
        origins: [UnitOrigin_S16.Bilgewater],
        classes: [UnitClass_S16.Slayer, UnitClass_S16.Vanquisher],
        attackRange: 1
    },
    "瑟庄妮": {
        displayName: "瑟庄妮",
        englishId: "TFT16_Sejuani",
        price: 3,
        traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Defender],
        origins: [UnitOrigin_S16.Freljord],
        classes: [UnitClass_S16.Defender],
        attackRange: 1
    },
    "薇恩": {
        displayName: "薇恩",
        englishId: "TFT16_Vayne",
        price: 3,
        traits: [UnitOrigin_S16.Demacia, UnitClass_S16.Longshot],
        origins: [UnitOrigin_S16.Demacia],
        classes: [UnitClass_S16.Longshot],
        attackRange: 4
    },
    "蒙多医生": {
        displayName: "蒙多医生",
        englishId: "TFT16_DrMundo",
        price: 3,
        traits: [UnitOrigin_S16.Zaun, UnitClass_S16.Bruiser],
        origins: [UnitOrigin_S16.Zaun],
        classes: [UnitClass_S16.Bruiser],
        attackRange: 1
    },

    // 4 费棋子
    "安蓓萨": {
        displayName: "安蓓萨",
        englishId: "TFT16_Ambessa",
        price: 4,
        traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Vanquisher],
        origins: [UnitOrigin_S16.Noxus],
        classes: [UnitClass_S16.Vanquisher],
        attackRange: 1
    },
    "卑尔维斯": {
        displayName: "卑尔维斯",
        englishId: "TFT16_BelVeth",
        price: 4,
        traits: [UnitOrigin_S16.Void, UnitClass_S16.Slayer],
        origins: [UnitOrigin_S16.Void],
        classes: [UnitClass_S16.Slayer],
        attackRange: 2
    },
    "布隆": {
        displayName: "布隆",
        englishId: "TFT16_Braum",
        price: 4,
        traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Warden],
        origins: [UnitOrigin_S16.Freljord],
        classes: [UnitClass_S16.Warden],
        attackRange: 1
    },
    "黛安娜": {
        displayName: "黛安娜",
        englishId: "TFT16_Diana",
        price: 4,
        traits: [UnitOrigin_S16.Targon],
        origins: [UnitOrigin_S16.Targon],
        classes: [],
        attackRange: 1
    },
    "盖伦": {
        displayName: "盖伦",
        englishId: "TFT16_Garen",
        price: 4,
        traits: [UnitOrigin_S16.Demacia, UnitClass_S16.Defender],
        origins: [UnitOrigin_S16.Demacia],
        classes: [UnitClass_S16.Defender],
        attackRange: 1
    },
    "卡莉丝塔": {
        displayName: "卡莉丝塔",
        englishId: "TFT16_Kalista",
        price: 4,
        traits: [UnitOrigin_S16.ShadowIsles, UnitClass_S16.Vanquisher],
        origins: [UnitOrigin_S16.ShadowIsles],
        classes: [UnitClass_S16.Vanquisher],
        attackRange: 4
    },
    "卡莎": {
        displayName: "卡莎",
        englishId: "TFT16_Kaisa",
        price: 4,
        traits: [UnitOrigin_S16.Assimilator, UnitOrigin_S16.Void, UnitClass_S16.Longshot],
        origins: [UnitOrigin_S16.Assimilator, UnitOrigin_S16.Void],
        classes: [UnitClass_S16.Longshot],
        attackRange: 6
    },
    "蕾欧娜": {
        displayName: "蕾欧娜",
        englishId: "TFT16_Leona",
        price: 4,
        traits: [UnitOrigin_S16.Targon],
        origins: [UnitOrigin_S16.Targon],
        classes: [],
        attackRange: 1
    },
    "丽桑卓": {
        displayName: "丽桑卓",
        englishId: "TFT16_Lissandra",
        price: 4,
        traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Invoker],
        origins: [UnitOrigin_S16.Freljord],
        classes: [UnitClass_S16.Invoker],
        attackRange: 4
    },
    "拉克丝": {
        displayName: "拉克丝",
        englishId: "TFT16_Lux",
        price: 4,
        traits: [UnitOrigin_S16.Demacia, UnitClass_S16.Sorcerer],
        origins: [UnitOrigin_S16.Demacia],
        classes: [UnitClass_S16.Sorcerer],
        attackRange: 4
    },
    "厄运小姐": {
        displayName: "厄运小姐",
        englishId: "TFT16_MissFortune",
        price: 4,
        traits: [UnitOrigin_S16.Bilgewater, UnitClass_S16.Gunslinger],
        origins: [UnitOrigin_S16.Bilgewater],
        classes: [UnitClass_S16.Gunslinger],
        attackRange: 4
    },
    "内瑟斯": {
        displayName: "内瑟斯",
        englishId: "TFT16_Nasus",
        price: 4,
        traits: [UnitOrigin_S16.Shurima],
        origins: [UnitOrigin_S16.Shurima],
        classes: [],
        attackRange: 1
    },
    "奈德丽": {
        displayName: "奈德丽",
        englishId: "TFT16_Nidalee",
        price: 4,
        traits: [UnitOrigin_S16.Ixtal, UnitOrigin_S16.Huntress],
        origins: [UnitOrigin_S16.Ixtal, UnitOrigin_S16.Huntress],
        classes: [],
        attackRange: 1
    },
    "雷克顿": {
        displayName: "雷克顿",
        englishId: "TFT16_Renekton",
        price: 4,
        traits: [UnitOrigin_S16.Shurima],
        origins: [UnitOrigin_S16.Shurima],
        classes: [],
        attackRange: 1
    },
    "萨勒芬妮": {
        displayName: "萨勒芬妮",
        englishId: "TFT16_Seraphine",
        price: 4,
        traits: [UnitOrigin_S16.Piltover, UnitClass_S16.Magus],
        origins: [UnitOrigin_S16.Piltover],
        classes: [UnitClass_S16.Magus],
        attackRange: 4
    },
    "辛吉德": {
        displayName: "辛吉德",
        englishId: "TFT16_Singed",
        price: 4,
        traits: [UnitOrigin_S16.Zaun, UnitClass_S16.Juggernaut],
        origins: [UnitOrigin_S16.Zaun],
        classes: [UnitClass_S16.Juggernaut],
        attackRange: 1
    },
    "斯卡纳": {
        displayName: "斯卡纳",
        englishId: "TFT16_Skarner",
        price: 4,
        traits: [UnitOrigin_S16.Ixtal],
        origins: [UnitOrigin_S16.Ixtal],
        classes: [],
        attackRange: 1
    },
    "斯维因": {
        displayName: "斯维因",
        englishId: "TFT16_Swain",
        price: 4,
        traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Sorcerer, UnitClass_S16.Juggernaut],
        origins: [UnitOrigin_S16.Noxus],
        classes: [UnitClass_S16.Sorcerer, UnitClass_S16.Juggernaut],
        attackRange: 2
    },
    "孙悟空": {
        displayName: "孙悟空",
        englishId: "TFT16_Wukong",
        price: 4,
        traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Bruiser],
        origins: [UnitOrigin_S16.Ionia],
        classes: [UnitClass_S16.Bruiser],
        attackRange: 1
    },
    "塔里克": {
        displayName: "塔里克",
        englishId: "TFT16_Taric",
        price: 4,
        traits: [UnitOrigin_S16.Targon],
        origins: [UnitOrigin_S16.Targon],
        classes: [],
        attackRange: 1
    },
    "维迦": {
        displayName: "维迦",
        englishId: "TFT16_Veigar",
        price: 4,
        traits: [UnitOrigin_S16.Yordle, UnitClass_S16.Sorcerer],
        origins: [UnitOrigin_S16.Yordle],
        classes: [UnitClass_S16.Sorcerer],
        attackRange: 4
    },
    "沃里克": {
        displayName: "沃里克",
        englishId: "TFT16_Warwick",
        price: 4,
        traits: [UnitOrigin_S16.Zaun, UnitClass_S16.Rapidfire],
        origins: [UnitOrigin_S16.Zaun],
        classes: [UnitClass_S16.Rapidfire],
        attackRange: 1
    },
    "永恩": {
        displayName: "永恩",
        englishId: "TFT16_Yone",
        price: 4,
        traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Slayer],
        origins: [UnitOrigin_S16.Ionia],
        classes: [UnitClass_S16.Slayer],
        attackRange: 1
    },
    "芸阿娜": {
        displayName: "芸阿娜",
        englishId: "TFT16_Yunara",
        price: 4,
        traits: [UnitOrigin_S16.Ionia, UnitClass_S16.Rapidfire],
        origins: [UnitOrigin_S16.Ionia],
        classes: [UnitClass_S16.Rapidfire],
        attackRange: 4
    },

    // 5 费棋子
    "亚托克斯": {
        displayName: "亚托克斯",
        englishId: "TFT16_Aatrox",
        price: 5,
        traits: [UnitOrigin_S16.Darkin, UnitClass_S16.Slayer],
        origins: [UnitOrigin_S16.Darkin],
        classes: [UnitClass_S16.Slayer],
        attackRange: 1
    },
    "安妮": {
        displayName: "安妮",
        englishId: "TFT16_Annie",
        price: 5,
        traits: [UnitOrigin_S16.DarkChild, UnitClass_S16.Sorcerer],
        origins: [UnitOrigin_S16.DarkChild],
        classes: [UnitClass_S16.Sorcerer],
        attackRange: 4
    },
    "阿兹尔": {
        displayName: "阿兹尔",
        englishId: "TFT16_Azir",
        price: 5,
        traits: [UnitOrigin_S16.Shurima, UnitOrigin_S16.Emperor, UnitClass_S16.Magus],
        origins: [UnitOrigin_S16.Shurima, UnitOrigin_S16.Emperor],
        classes: [UnitClass_S16.Magus],
        attackRange: 4
    },
    "费德提克": {
        displayName: "费德提克",
        englishId: "TFT16_Fiddlesticks",
        price: 5,
        traits: [UnitOrigin_S16.Harvester, UnitClass_S16.Vanquisher],
        origins: [UnitOrigin_S16.Harvester],
        classes: [UnitClass_S16.Vanquisher],
        attackRange: 2
    },
    "吉格斯": {
        displayName: "吉格斯",
        englishId: "TFT16_Ziggs",
        price: 5,
        traits: [UnitOrigin_S16.Zaun, UnitOrigin_S16.Yordle, UnitClass_S16.Longshot],
        origins: [UnitOrigin_S16.Zaun, UnitOrigin_S16.Yordle],
        classes: [UnitClass_S16.Longshot],
        attackRange: 6
    },
    "加里奥": {
        displayName: "加里奥",
        englishId: "TFT16_Galio",
        price: 5,
        traits: [UnitOrigin_S16.Demacia, UnitOrigin_S16.Heroic],
        origins: [UnitOrigin_S16.Demacia, UnitOrigin_S16.Heroic],
        classes: [],
        attackRange: 1
    },
    "基兰": {
        displayName: "基兰",
        englishId: "TFT16_Zilean",
        price: 5,
        traits: [UnitOrigin_S16.Chronokeeper, UnitClass_S16.Invoker],
        origins: [UnitOrigin_S16.Chronokeeper],
        classes: [UnitClass_S16.Invoker],
        attackRange: 4
    },
    "千珏": {
        displayName: "千珏",
        englishId: "TFT16_Kindred",
        price: 5,
        traits: [UnitOrigin_S16.Kindred, UnitClass_S16.Rapidfire],
        origins: [UnitOrigin_S16.Kindred],
        classes: [UnitClass_S16.Rapidfire],
        attackRange: 4
    },
    "卢锡安与赛娜": {
        displayName: "卢锡安与赛娜",
        englishId: "TFT16_Lucian",
        price: 5,
        traits: [UnitOrigin_S16.Soulbound, UnitClass_S16.Gunslinger],
        origins: [UnitOrigin_S16.Soulbound],
        classes: [UnitClass_S16.Gunslinger],
        attackRange: 4
    },
    "梅尔": {
        displayName: "梅尔",
        englishId: "TFT16_Mel",
        price: 5,
        traits: [UnitOrigin_S16.Noxus, UnitClass_S16.Magus],
        origins: [UnitOrigin_S16.Noxus],
        classes: [UnitClass_S16.Magus],
        attackRange: 4
    },
    "奥恩": {
        displayName: "奥恩",
        englishId: "TFT16_Ornn",
        price: 5,
        traits: [UnitOrigin_S16.Blacksmith, UnitClass_S16.Warden],
        origins: [UnitOrigin_S16.Blacksmith],
        classes: [UnitClass_S16.Warden],
        attackRange: 1
    },
    "瑟提": {
        displayName: "瑟提",
        englishId: "TFT16_Sett",
        price: 5,
        traits: [UnitOrigin_S16.Ionia, UnitOrigin_S16.TheBoss],
        origins: [UnitOrigin_S16.Ionia, UnitOrigin_S16.TheBoss],
        classes: [],
        attackRange: 1
    },
    "希瓦娜": {
        displayName: "希瓦娜",
        englishId: "TFT16_Shyvana",
        price: 5,
        traits: [UnitOrigin_S16.Dragonborn, UnitClass_S16.Juggernaut],
        origins: [UnitOrigin_S16.Dragonborn],
        classes: [UnitClass_S16.Juggernaut],
        attackRange: 1
    },
    "塔姆": {
        displayName: "塔姆",
        englishId: "TFT16_TahmKench",
        price: 5,
        traits: [UnitOrigin_S16.Bilgewater, UnitOrigin_S16.Glutton, UnitClass_S16.Bruiser],
        origins: [UnitOrigin_S16.Bilgewater, UnitOrigin_S16.Glutton],
        classes: [UnitClass_S16.Bruiser],
        attackRange: 1
    },
    "锤石": {
        displayName: "锤石",
        englishId: "TFT16_Thresh",
        price: 5,
        traits: [UnitOrigin_S16.ShadowIsles, UnitClass_S16.Warden],
        origins: [UnitOrigin_S16.ShadowIsles],
        classes: [UnitClass_S16.Warden],
        attackRange: 1
    },
    "沃利贝尔": {
        displayName: "沃利贝尔",
        englishId: "TFT16_Volibear",
        price: 5,
        traits: [UnitOrigin_S16.Freljord, UnitClass_S16.Bruiser],
        origins: [UnitOrigin_S16.Freljord],
        classes: [UnitClass_S16.Bruiser],
        attackRange: 1
    },

    // 特殊/高费羁绊单位（价格 7）
    "奥瑞利安·索尔": {
        displayName: "奥瑞利安·索尔",
        englishId: "TFT16_AurelionSol",
        price: 7,
        traits: [UnitOrigin_S16.Starforger, UnitOrigin_S16.Targon],
        origins: [UnitOrigin_S16.Starforger, UnitOrigin_S16.Targon],
        classes: [],
        attackRange: 4
    },
    "纳什男爵": {
        displayName: "纳什男爵",
        englishId: "TFT16_BaronNashor",
        price: 7,
        traits: [UnitOrigin_S16.Void, UnitOrigin_S16.Baron],
        origins: [UnitOrigin_S16.Void, UnitOrigin_S16.Baron],
        classes: [],
        attackRange: 2
    },
    "瑞兹": {
        displayName: "瑞兹",
        englishId: "TFT16_Ryze",
        price: 7,
        traits: [UnitOrigin_S16.RuneMage],
        origins: [UnitOrigin_S16.RuneMage],
        classes: [],
        attackRange: 4
    },
    "亚恒": {
        displayName: "亚恒",
        englishId: "tft16_Zaahen",
        price: 7,
        traits: [UnitOrigin_S16.Darkin, UnitOrigin_S16.Immortal],
        origins: [UnitOrigin_S16.Darkin, UnitOrigin_S16.Immortal],
        classes: [],
        attackRange: 2
    },

    // 特殊召唤物/机甲/其他
    "海克斯霸龙": {
        displayName: "海克斯霸龙",
        englishId: "TFT16_THex",
        price: 5, // 官方数据是5费
        traits: [UnitOrigin_S16.HexMech, UnitOrigin_S16.Piltover, UnitClass_S16.Gunslinger],
        origins: [UnitOrigin_S16.HexMech, UnitOrigin_S16.Piltover],
        classes: [UnitClass_S16.Gunslinger],
        attackRange: 2
    },
    "佐伊": {
        displayName: "佐伊",
        englishId: "TFT16_Zoe",
        price: 3, // 官方数据是3费
        traits: [UnitOrigin_S16.Targon],
        origins: [UnitOrigin_S16.Targon],
        classes: [],
        attackRange: 4
    },
    "菲兹": {
        displayName: "菲兹",
        englishId: "TFT16_Fizz",
        price: 4, // 官方数据是4费
        traits: [UnitOrigin_S16.Bilgewater, UnitOrigin_S16.Yordle],
        origins: [UnitOrigin_S16.Bilgewater, UnitOrigin_S16.Yordle],
        classes: [], // 官方数据 jobs 为空
        attackRange: 1
    },
} satisfies Record<string, TFTUnit>;

export const _TFT_4_CHESS_DATA = {
        //  特殊棋子
    ...TFT_SPECIAL_CHESS,
    
    // 1 费棋子
    "内瑟斯": {
        displayName: "内瑟斯",
        englishId: "TFT4_Nasus",
        price: 1,
        traits: [UnitOrigin_S4_5.Divine, UnitClass_S4_5.Syphoner],
        origins: [UnitOrigin_S4_5.Divine],
        classes: [UnitClass_S4_5.Syphoner],
        attackRange: 1
    },
    "崔丝塔娜": {
        displayName: "崔丝塔娜",
        englishId: "TFT4_Tristana",
        price: 1,
        traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Sharpshooter],
        origins: [UnitOrigin_S4_5.Dragonsoul],
        classes: [UnitClass_S4_5.Sharpshooter],
        attackRange: 5
    },
    "黛安娜": {
        displayName: "黛安娜",
        englishId: "TFT4b_Diana",
        price: 1,
        traits: [UnitOrigin_S4_5.Spirit, UnitClass_S4_5.Assassin],
        origins: [UnitOrigin_S4_5.Spirit],
        classes: [UnitClass_S4_5.Assassin],
        attackRange: 1
    },
    "伊莉丝": {
        displayName: "伊莉丝",
        englishId: "TFT4_Elise",
        price: 1,
        traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Keeper],
        origins: [UnitOrigin_S4_5.Cultist],
        classes: [UnitClass_S4_5.Keeper],
        attackRange: 2
    },
    "盖伦": {
        displayName: "盖伦",
        englishId: "TFT4_Garen",
        price: 1,
        traits: [UnitOrigin_S4_5.Warlord, UnitClass_S4_5.Vanguard],
        origins: [UnitOrigin_S4_5.Warlord],
        classes: [UnitClass_S4_5.Vanguard],
        attackRange: 1
    },
    "茂凯": {
        displayName: "茂凯",
        englishId: "TFT4_Maokai",
        price: 1,
        traits: [UnitOrigin_S4_5.Elderwood, UnitClass_S4_5.Brawler],
        origins: [UnitOrigin_S4_5.Elderwood],
        classes: [UnitClass_S4_5.Brawler],
        attackRange: 1
    },
    "奈德丽": {
        displayName: "奈德丽",
        englishId: "TFT4_Nidalee",
        price: 1,
        traits: [UnitOrigin_S4_5.Warlord, UnitClass_S4_5.Sharpshooter],
        origins: [UnitOrigin_S4_5.Warlord],
        classes: [UnitClass_S4_5.Sharpshooter],
        attackRange: 5
    },
    "崔斯特": {
        displayName: "崔斯特",
        englishId: "TFT4_TwistedFate",
        price: 1,
        traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Mage],
        origins: [UnitOrigin_S4_5.Cultist],
        classes: [UnitClass_S4_5.Mage],
        attackRange: 5
    },
    "孙悟空": {
        displayName: "孙悟空",
        englishId: "TFT4_Wukong",
        price: 1,
        traits: [UnitOrigin_S4_5.Divine, UnitClass_S4_5.Vanguard],
        origins: [UnitOrigin_S4_5.Divine],
        classes: [UnitClass_S4_5.Vanguard],
        attackRange: 1
    },
    "亚索": {
        displayName: "亚索",
        englishId: "TFT4_Yasuo",
        price: 1,
        traits: [UnitOrigin_S4_5.Exile, UnitClass_S4_5.Duelist],
        origins: [UnitOrigin_S4_5.Exile],
        classes: [UnitClass_S4_5.Duelist],
        attackRange: 1
    },
    "布兰德": {
        displayName: "布兰德",
        englishId: "TFT4_Brand",
        price: 1,
        traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Mage],
        origins: [UnitOrigin_S4_5.Dragonsoul],
        classes: [UnitClass_S4_5.Mage],
        attackRange: 5
    },
    "菲奥娜": {
        displayName: "菲奥娜",
        englishId: "TFT4_Fiora",
        price: 1,
        traits: [UnitOrigin_S4_5.Enlightened, UnitClass_S4_5.Duelist],
        origins: [UnitOrigin_S4_5.Enlightened],
        classes: [UnitClass_S4_5.Duelist],
        attackRange: 1
    },
    "塔姆": {
        displayName: "塔姆",
        englishId: "TFT4_TahmKench",
        price: 1,
        traits: [UnitOrigin_S4_5.Fortune, UnitClass_S4_5.Brawler],
        origins: [UnitOrigin_S4_5.Fortune],
        classes: [UnitClass_S4_5.Brawler],
        attackRange: 1
    },

    // 2 费棋子
    "安妮": {
        displayName: "安妮",
        englishId: "TFT4_Annie",
        price: 2,
        traits: [UnitOrigin_S4_5.Fortune, UnitClass_S4_5.Mage],
        origins: [UnitOrigin_S4_5.Fortune],
        classes: [UnitClass_S4_5.Mage],
        attackRange: 2
    },
    "劫": {
        displayName: "劫",
        englishId: "TFT4b_Zed",
        price: 2,
        traits: [UnitOrigin_S4_5.Ninja, UnitClass_S4_5.Slayer],
        origins: [UnitOrigin_S4_5.Ninja],
        classes: [UnitClass_S4_5.Slayer],
        attackRange: 1
    },
    "迦娜": {
        displayName: "迦娜",
        englishId: "TFT4_Janna",
        price: 2,
        traits: [UnitOrigin_S4_5.Enlightened, UnitClass_S4_5.Mystic],
        origins: [UnitOrigin_S4_5.Enlightened],
        classes: [UnitClass_S4_5.Mystic],
        attackRange: 5
    },
    "弗拉基米尔": {
        displayName: "弗拉基米尔",
        englishId: "TFT4_Vladimir",
        price: 2,
        traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Syphoner],
        origins: [UnitOrigin_S4_5.Cultist],
        classes: [UnitClass_S4_5.Syphoner],
        attackRange: 2
    },
    "派克": {
        displayName: "派克",
        englishId: "TFT4_Pyke",
        price: 2,
        traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Assassin, UnitClass_S4_5.Slayer],
        origins: [UnitOrigin_S4_5.Cultist],
        classes: [UnitClass_S4_5.Assassin, UnitClass_S4_5.Slayer],
        attackRange: 1
    },
    "蔚": {
        displayName: "蔚",
        englishId: "TFT4_Vi",
        price: 2,
        traits: [UnitOrigin_S4_5.Warlord, UnitClass_S4_5.Brawler],
        origins: [UnitOrigin_S4_5.Warlord],
        classes: [UnitClass_S4_5.Brawler],
        attackRange: 1
    },
    "提莫": {
        displayName: "提莫",
        englishId: "TFT4_Teemo",
        price: 2,
        traits: [UnitOrigin_S4_5.Spirit, UnitClass_S4_5.Sharpshooter],
        origins: [UnitOrigin_S4_5.Spirit],
        classes: [UnitClass_S4_5.Sharpshooter],
        attackRange: 5
    },
    "诺提勒斯": {
        displayName: "诺提勒斯",
        englishId: "TFT4_Nautilus",
        price: 2,
        traits: [UnitOrigin_S4_5.Fabled, UnitClass_S4_5.Vanguard],
        origins: [UnitOrigin_S4_5.Fabled],
        classes: [UnitClass_S4_5.Vanguard],
        attackRange: 1
    },
    "璐璐": {
        displayName: "璐璐",
        englishId: "TFT4_Lulu",
        price: 2,
        traits: [UnitOrigin_S4_5.Elderwood, UnitClass_S4_5.Mage],
        origins: [UnitOrigin_S4_5.Elderwood],
        classes: [UnitClass_S4_5.Mage],
        attackRange: 5
    },
    "嘉文四世": {
        displayName: "嘉文四世",
        englishId: "TFT4_JarvanIV",
        price: 2,
        traits: [UnitOrigin_S4_5.Warlord, UnitClass_S4_5.Keeper],
        origins: [UnitOrigin_S4_5.Warlord],
        classes: [UnitClass_S4_5.Keeper],
        attackRange: 1
    },
    "贾克斯": {
        displayName: "贾克斯",
        englishId: "TFT4_Jax",
        price: 2,
        traits: [UnitOrigin_S4_5.Divine, UnitClass_S4_5.Duelist],
        origins: [UnitOrigin_S4_5.Divine],
        classes: [UnitClass_S4_5.Duelist],
        attackRange: 1
    },
    "洛": {
        displayName: "洛",
        englishId: "TFT4_Rakan",
        price: 2,
        traits: [UnitOrigin_S4_5.Elderwood, UnitClass_S4_5.Keeper],
        origins: [UnitOrigin_S4_5.Elderwood],
        classes: [UnitClass_S4_5.Keeper],
        attackRange: 2
    },
    "布隆": {
        displayName: "布隆",
        englishId: "TFT4_Braum",
        price: 2,
        traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Vanguard],
        origins: [UnitOrigin_S4_5.Dragonsoul],
        classes: [UnitClass_S4_5.Vanguard],
        attackRange: 1
    },

    // 3 费棋子
    "阿卡丽": {
        displayName: "阿卡丽",
        englishId: "TFT4_Akali",
        price: 3,
        traits: [UnitOrigin_S4_5.Ninja, UnitClass_S4_5.Assassin],
        origins: [UnitOrigin_S4_5.Ninja],
        classes: [UnitClass_S4_5.Assassin],
        attackRange: 1
    },
    "千珏": {
        displayName: "千珏",
        englishId: "TFT4b_Kindred",
        price: 3,
        traits: [UnitOrigin_S4_5.Spirit, UnitClass_S4_5.Executioner],
        origins: [UnitOrigin_S4_5.Spirit],
        classes: [UnitClass_S4_5.Executioner],
        attackRange: 3
    },
    "艾瑞莉娅": {
        displayName: "艾瑞莉娅",
        englishId: "TFT4_Irelia",
        price: 3,
        traits: [UnitOrigin_S4_5.Enlightened, UnitOrigin_S4_5.Divine, UnitClass_S4_5.Adept],
        origins: [UnitOrigin_S4_5.Enlightened, UnitOrigin_S4_5.Divine],
        classes: [UnitClass_S4_5.Adept],
        attackRange: 1
    },
    "希瓦娜": {
        displayName: "希瓦娜",
        englishId: "TFT4_Shyvana",
        price: 3,
        traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Brawler],
        origins: [UnitOrigin_S4_5.Dragonsoul],
        classes: [UnitClass_S4_5.Brawler],
        attackRange: 1
    },
    "卡莉丝塔": {
        displayName: "卡莉丝塔",
        englishId: "TFT4_Kalista",
        price: 3,
        traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Duelist],
        origins: [UnitOrigin_S4_5.Cultist],
        classes: [UnitClass_S4_5.Duelist],
        attackRange: 5
    },
    "凯南": {
        displayName: "凯南",
        englishId: "TFT4_Kennen",
        price: 3,
        traits: [UnitOrigin_S4_5.Ninja, UnitClass_S4_5.Keeper],
        origins: [UnitOrigin_S4_5.Ninja],
        classes: [UnitClass_S4_5.Keeper],
        attackRange: 2
    },
    "努努和威朗普": {
        displayName: "努努和威朗普",
        englishId: "TFT4_Nunu",
        price: 3,
        traits: [UnitOrigin_S4_5.Elderwood, UnitClass_S4_5.Brawler],
        origins: [UnitOrigin_S4_5.Elderwood],
        classes: [UnitClass_S4_5.Brawler],
        attackRange: 1
    },
    "希维尔": {
        displayName: "希维尔",
        englishId: "TFT4_Sivir",
        price: 3,
        traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Sharpshooter],
        origins: [UnitOrigin_S4_5.Cultist],
        classes: [UnitClass_S4_5.Sharpshooter],
        attackRange: 5
    },
    "妮蔻": {
        displayName: "妮蔻",
        englishId: "TFT4_Neeko",
        price: 3,
        traits: [UnitOrigin_S4_5.Fabled, UnitClass_S4_5.Mystic],
        origins: [UnitOrigin_S4_5.Fabled],
        classes: [UnitClass_S4_5.Mystic],
        attackRange: 5
    },
    "德莱厄斯": {
        displayName: "德莱厄斯",
        englishId: "TFT4_Darius",
        price: 3,
        traits: [UnitOrigin_S4_5.Fortune, UnitClass_S4_5.Slayer],
        origins: [UnitOrigin_S4_5.Fortune],
        classes: [UnitClass_S4_5.Slayer],
        attackRange: 1
    },
    "维迦": {
        displayName: "维迦",
        englishId: "TFT4_Veigar",
        price: 3,
        traits: [UnitOrigin_S4_5.Elderwood, UnitClass_S4_5.Mage],
        origins: [UnitOrigin_S4_5.Elderwood],
        classes: [UnitClass_S4_5.Mage],
        attackRange: 5
    },
    "悠米": {
        displayName: "悠米",
        englishId: "TFT4_Yuumi",
        price: 3,
        traits: [UnitOrigin_S4_5.Spirit, UnitClass_S4_5.Mystic],
        origins: [UnitOrigin_S4_5.Spirit],
        classes: [UnitClass_S4_5.Mystic],
        attackRange: 3
    },
    "卡特琳娜": {
        displayName: "卡特琳娜",
        englishId: "TFT4_Katarina",
        price: 3,
        traits: [UnitOrigin_S4_5.Warlord, UnitOrigin_S4_5.Fortune, UnitClass_S4_5.Assassin],
        origins: [UnitOrigin_S4_5.Warlord, UnitOrigin_S4_5.Fortune],
        classes: [UnitClass_S4_5.Assassin],
        attackRange: 1
    },

    // 4 费棋子
    "亚托克斯": {
        displayName: "亚托克斯",
        englishId: "TFT4_Aatrox",
        price: 4,
        traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Vanguard],
        origins: [UnitOrigin_S4_5.Cultist],
        classes: [UnitClass_S4_5.Vanguard],
        attackRange: 1
    },
    "莫甘娜": {
        displayName: "莫甘娜",
        englishId: "TFT4b_Morgana",
        price: 4,
        traits: [UnitOrigin_S4_5.Enlightened, UnitClass_S4_5.Syphoner],
        origins: [UnitOrigin_S4_5.Enlightened],
        classes: [UnitClass_S4_5.Syphoner],
        attackRange: 2
    },
    "奥瑞利安 · 索尔": {
        displayName: "奥瑞利安 · 索尔",
        englishId: "TFT4_AurelionSol",
        price: 4,
        traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Mage],
        origins: [UnitOrigin_S4_5.Dragonsoul],
        classes: [UnitClass_S4_5.Mage],
        attackRange: 5
    },
    "科加斯": {
        displayName: "科加斯",
        englishId: "TFT4_ChoGath",
        price: 4,
        traits: [UnitOrigin_S4_5.Fabled, UnitClass_S4_5.Brawler],
        origins: [UnitOrigin_S4_5.Fabled],
        classes: [UnitClass_S4_5.Brawler],
        attackRange: 1
    },
    "霞": {
        displayName: "霞",
        englishId: "TFT4_Xayah",
        price: 4,
        traits: [UnitOrigin_S4_5.Elderwood, UnitClass_S4_5.Executioner, UnitClass_S4_5.Keeper],
        origins: [UnitOrigin_S4_5.Elderwood],
        classes: [UnitClass_S4_5.Executioner, UnitClass_S4_5.Keeper],
        attackRange: 5
    },
    "奥拉夫": {
        displayName: "奥拉夫",
        englishId: "TFT4_Olaf",
        price: 4,
        traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Slayer],
        origins: [UnitOrigin_S4_5.Dragonsoul],
        classes: [UnitClass_S4_5.Slayer],
        attackRange: 1
    },
    "凯尔": {
        displayName: "凯尔",
        englishId: "TFT4_Kayle",
        price: 4,
        traits: [UnitOrigin_S4_5.Divine, UnitClass_S4_5.Executioner],
        origins: [UnitOrigin_S4_5.Divine],
        classes: [UnitClass_S4_5.Executioner],
        attackRange: 5
    },
    "瑟庄妮": {
        displayName: "瑟庄妮",
        englishId: "TFT4_Sejuani",
        price: 4,
        traits: [UnitOrigin_S4_5.Fortune, UnitClass_S4_5.Vanguard],
        origins: [UnitOrigin_S4_5.Fortune],
        classes: [UnitClass_S4_5.Vanguard],
        attackRange: 1
    },
    "慎": {
        displayName: "慎",
        englishId: "TFT4_Shen",
        price: 4,
        traits: [UnitOrigin_S4_5.Ninja, UnitClass_S4_5.Adept, UnitClass_S4_5.Mystic],
        origins: [UnitOrigin_S4_5.Ninja],
        classes: [UnitClass_S4_5.Adept, UnitClass_S4_5.Mystic],
        attackRange: 1
    },
    "泰隆": {
        displayName: "泰隆",
        englishId: "TFT4_Talon",
        price: 4,
        traits: [UnitOrigin_S4_5.Enlightened, UnitClass_S4_5.Assassin],
        origins: [UnitOrigin_S4_5.Enlightened],
        classes: [UnitClass_S4_5.Assassin],
        attackRange: 1
    },
    "泰达米尔": {
        displayName: "泰达米尔",
        englishId: "TFT4_Tryndamere",
        price: 4,
        traits: [UnitOrigin_S4_5.Warlord, UnitClass_S4_5.Slayer, UnitClass_S4_5.Duelist],
        origins: [UnitOrigin_S4_5.Warlord],
        classes: [UnitClass_S4_5.Slayer, UnitClass_S4_5.Duelist],
        attackRange: 1
    },

    // 5 费棋子
    "阿兹尔": {
        displayName: "阿兹尔",
        englishId: "TFT4_Azir",
        price: 5,
        traits: [UnitOrigin_S4_5.Warlord, UnitOrigin_S4_5.Emperor, UnitClass_S4_5.Keeper],
        origins: [UnitOrigin_S4_5.Warlord, UnitOrigin_S4_5.Emperor],
        classes: [UnitClass_S4_5.Keeper],
        attackRange: 5
    },
    "奥恩": {
        displayName: "奥恩",
        englishId: "TFT4_Ornn",
        price: 5,
        traits: [UnitOrigin_S4_5.Elderwood, UnitOrigin_S4_5.Blacksmith, UnitClass_S4_5.Vanguard],
        origins: [UnitOrigin_S4_5.Elderwood, UnitOrigin_S4_5.Blacksmith],
        classes: [UnitClass_S4_5.Vanguard],
        attackRange: 1
    },
    "斯维因": {
        displayName: "斯维因",
        englishId: "TFT4_Swain",
        price: 5,
        traits: [UnitOrigin_S4_5.Dragonsoul, UnitClass_S4_5.Syphoner],
        origins: [UnitOrigin_S4_5.Dragonsoul],
        classes: [UnitClass_S4_5.Syphoner],
        attackRange: 2
    },
    "莎弥拉": {
        displayName: "莎弥拉",
        englishId: "TFT4_Samira",
        price: 5,
        traits: [UnitOrigin_S4_5.Daredevil, UnitClass_S4_5.Sharpshooter, UnitClass_S4_5.Slayer],
        origins: [UnitOrigin_S4_5.Daredevil],
        classes: [UnitClass_S4_5.Sharpshooter, UnitClass_S4_5.Slayer],
        attackRange: 2
    },
    "李青": {
        displayName: "李青",
        englishId: "TFT4_LeeSin",
        price: 5,
        traits: [UnitOrigin_S4_5.Divine, UnitClass_S4_5.Duelist],
        origins: [UnitOrigin_S4_5.Divine],
        classes: [UnitClass_S4_5.Duelist],
        attackRange: 1
    },
    "瑟提": {
        displayName: "瑟提",
        englishId: "TFT4_Sett",
        price: 5,
        traits: [UnitOrigin_S4_5.Boss, UnitClass_S4_5.Brawler],
        origins: [UnitOrigin_S4_5.Boss],
        classes: [UnitClass_S4_5.Brawler],
        attackRange: 1
    },
    "永恩": {
        displayName: "永恩",
        englishId: "TFT4_Yone",
        price: 5,
        traits: [UnitOrigin_S4_5.Exile, UnitClass_S4_5.Adept],
        origins: [UnitOrigin_S4_5.Exile],
        classes: [UnitClass_S4_5.Adept],
        attackRange: 1
    },
    "基兰": {
        displayName: "基兰",
        englishId: "TFT4_Zilean",
        price: 5,
        traits: [UnitOrigin_S4_5.Cultist, UnitClass_S4_5.Mystic],
        origins: [UnitOrigin_S4_5.Cultist],
        classes: [UnitClass_S4_5.Mystic],
        attackRange: 5
    },
} satisfies Record<string, TFTUnit>;

/**
 * 云顶十七赛季(科幻主题：观星者/幻灵战队/太空律动)的棋子数据
 * @description
 * - 包含 1-5 费共 64 个正式英雄 + 8 个 PVE 专属单位（野怪/召唤物/核心）
 * - 特殊棋子（魔像、训练假人、锻造器等）复用顶部 TFT_SPECIAL_CHESS，这里不再重复定义
 * - "观星者" 羁绊采用"主羁绊 + 星座分支"设计，但棋子只挂主羁绊 Stargazer，分支由赛季机制切换
 */
export const _TFT_17_CHESS_DATA = {
    //  特殊棋子（魔像、锻造器、训练假人等）跨赛季共用
    ...TFT_SPECIAL_CHESS,

    // ====================================================================
    // 1 费棋子 (共 15 个)
    // ====================================================================
    "贝蕾亚": {
        displayName: "贝蕾亚",
        englishId: "TFT17_Briar",
        price: 1,
        traits: [UnitOrigin_S17.AnimaSquad, UnitOrigin_S17.Primordian, UnitClass_S17.Assassin],
        origins: [UnitOrigin_S17.AnimaSquad, UnitOrigin_S17.Primordian],
        classes: [UnitClass_S17.Assassin],
        attackRange: 1
    },
    "波比": {
        displayName: "波比",
        englishId: "TFT17_Poppy",
        price: 1,
        traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.ResistTank],
        origins: [UnitOrigin_S17.Astronaut],
        classes: [UnitClass_S17.ResistTank],
        attackRange: 1
    },
    "维迦": {
        displayName: "维迦",
        englishId: "TFT17_Veigar",
        price: 1,
        traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.APTrait],
        origins: [UnitOrigin_S17.Astronaut],
        classes: [UnitClass_S17.APTrait],
        attackRange: 4
    },
    "亚托克斯": {
        displayName: "亚托克斯",
        englishId: "TFT17_Aatrox",
        price: 1,
        traits: [UnitOrigin_S17.DRX, UnitClass_S17.ResistTank],
        origins: [UnitOrigin_S17.DRX],
        classes: [UnitClass_S17.ResistTank],
        attackRange: 1
    },
    "凯特琳": {
        displayName: "凯特琳",
        englishId: "TFT17_Caitlyn",
        price: 1,
        traits: [UnitOrigin_S17.DRX, UnitClass_S17.Fateweaver],
        origins: [UnitOrigin_S17.DRX],
        classes: [UnitClass_S17.Fateweaver],
        attackRange: 4
    },
    "提莫": {
        displayName: "提莫",
        englishId: "TFT17_Teemo",
        price: 1,
        traits: [UnitOrigin_S17.SpaceGroove, UnitClass_S17.Summon],
        origins: [UnitOrigin_S17.SpaceGroove],
        classes: [UnitClass_S17.Summon],
        attackRange: 4
    },
    "内瑟斯": {
        displayName: "内瑟斯",
        englishId: "TFT17_Nasus",
        price: 1,
        traits: [UnitOrigin_S17.SpaceGroove, UnitClass_S17.ShieldTank],
        origins: [UnitOrigin_S17.SpaceGroove],
        classes: [UnitClass_S17.ShieldTank],
        attackRange: 1
    },
    "崔斯特": {
        displayName: "崔斯特",
        englishId: "TFT17_TwistedFate",
        price: 1,
        traits: [UnitOrigin_S17.Stargazer, UnitClass_S17.Fateweaver],
        origins: [UnitOrigin_S17.Stargazer],
        classes: [UnitClass_S17.Fateweaver],
        attackRange: 4
    },
    "泰隆": {
        displayName: "泰隆",
        englishId: "TFT17_Talon",
        price: 1,
        traits: [UnitOrigin_S17.Stargazer, UnitClass_S17.Assassin],
        origins: [UnitOrigin_S17.Stargazer],
        classes: [UnitClass_S17.Assassin],
        attackRange: 1
    },
    "伊泽瑞尔": {
        displayName: "伊泽瑞尔",
        englishId: "TFT17_Ezreal",
        price: 1,
        traits: [UnitOrigin_S17.Timebreaker, UnitClass_S17.Ranged],
        origins: [UnitOrigin_S17.Timebreaker],
        classes: [UnitClass_S17.Ranged],
        attackRange: 6
    },
    "蕾欧娜": {
        displayName: "蕾欧娜",
        englishId: "TFT17_Leona",
        price: 1,
        traits: [UnitOrigin_S17.Admin, UnitClass_S17.ShieldTank],
        origins: [UnitOrigin_S17.Admin],
        classes: [UnitClass_S17.ShieldTank],
        attackRange: 1
    },
    "科加斯": {
        displayName: "科加斯",
        englishId: "TFT17_Chogath",
        price: 1,
        traits: [UnitOrigin_S17.DarkStar, UnitClass_S17.HPTank],
        origins: [UnitOrigin_S17.DarkStar],
        classes: [UnitClass_S17.HPTank],
        attackRange: 1
    },
    "丽桑卓": {
        displayName: "丽桑卓",
        englishId: "TFT17_Lissandra",
        price: 1,
        traits: [UnitOrigin_S17.DarkStar, UnitClass_S17.Summon, UnitClass_S17.APTrait],
        origins: [UnitOrigin_S17.DarkStar],
        classes: [UnitClass_S17.Summon, UnitClass_S17.APTrait],
        attackRange: 4
    },
    "雷克塞": {
        displayName: "雷克塞",
        englishId: "TFT17_Reksai",
        price: 1,
        traits: [UnitOrigin_S17.Primordian, UnitClass_S17.HPTank],
        origins: [UnitOrigin_S17.Primordian],
        classes: [UnitClass_S17.HPTank],
        attackRange: 1
    },
    // 迷你黑洞：暗星羁绊场上生成的召唤物，不可购买
    "迷你黑洞": {
        displayName: "迷你黑洞",
        englishId: "TFT17_DarkStar_FakeUnit",
        price: 1,
        traits: [],
        origins: [],
        classes: [],
        attackRange: 0
    },

    // ====================================================================
    // 2 费棋子 (共 13 个)
    // ====================================================================
    "卑尔维斯": {
        displayName: "卑尔维斯",
        englishId: "TFT17_Belveth",
        price: 2,
        traits: [UnitOrigin_S17.Primordian, UnitClass_S17.ASTrait, UnitClass_S17.Melee],
        origins: [UnitOrigin_S17.Primordian],
        classes: [UnitClass_S17.ASTrait, UnitClass_S17.Melee],
        attackRange: 2
    },
    "阿卡丽": {
        displayName: "阿卡丽",
        englishId: "TFT17_Akali",
        price: 2,
        traits: [UnitOrigin_S17.DRX, UnitClass_S17.Melee],
        origins: [UnitOrigin_S17.DRX],
        classes: [UnitClass_S17.Melee],
        attackRange: 1
    },
    "金克丝": {
        displayName: "金克丝",
        englishId: "TFT17_Jinx",
        price: 2,
        traits: [UnitOrigin_S17.AnimaSquad, UnitClass_S17.ASTrait],
        origins: [UnitOrigin_S17.AnimaSquad],
        classes: [UnitClass_S17.ASTrait],
        attackRange: 4
    },
    "纳尔": {
        displayName: "纳尔",
        englishId: "TFT17_Gnar",
        price: 2,
        traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.Ranged],
        origins: [UnitOrigin_S17.Astronaut],
        classes: [UnitClass_S17.Ranged],
        attackRange: 6
    },
    "派克": {
        displayName: "派克",
        englishId: "TFT17_Pyke",
        price: 2,
        traits: [UnitOrigin_S17.PsyOps, UnitClass_S17.Flex],
        origins: [UnitOrigin_S17.PsyOps],
        classes: [UnitClass_S17.Flex],
        attackRange: 1
    },
    "古拉加斯": {
        displayName: "古拉加斯",
        englishId: "TFT17_Gragas",
        price: 2,
        traits: [UnitOrigin_S17.PsyOps, UnitClass_S17.HPTank],
        origins: [UnitOrigin_S17.PsyOps],
        classes: [UnitClass_S17.HPTank],
        attackRange: 1
    },
    "格温": {
        displayName: "格温",
        englishId: "TFT17_Gwen",
        price: 2,
        traits: [UnitOrigin_S17.SpaceGroove, UnitClass_S17.Assassin],
        origins: [UnitOrigin_S17.SpaceGroove],
        classes: [UnitClass_S17.Assassin],
        attackRange: 2
    },
    "贾克斯": {
        displayName: "贾克斯",
        englishId: "TFT17_Jax",
        price: 2,
        traits: [UnitOrigin_S17.Stargazer, UnitClass_S17.ResistTank],
        origins: [UnitOrigin_S17.Stargazer],
        classes: [UnitClass_S17.ResistTank],
        attackRange: 1
    },
    "米利欧": {
        displayName: "米利欧",
        englishId: "TFT17_Milio",
        price: 2,
        traits: [UnitOrigin_S17.Timebreaker, UnitClass_S17.Fateweaver],
        origins: [UnitOrigin_S17.Timebreaker],
        classes: [UnitClass_S17.Fateweaver],
        attackRange: 4
    },
    "佐伊": {
        displayName: "佐伊",
        englishId: "TFT17_Zoe",
        price: 2,
        traits: [UnitOrigin_S17.Admin, UnitClass_S17.Mana],
        origins: [UnitOrigin_S17.Admin],
        classes: [UnitClass_S17.Mana],
        attackRange: 4
    },
    "小木灵": {
        displayName: "小木灵",
        englishId: "TFT17_IvernMinion",
        price: 2,
        traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.Summon, UnitClass_S17.Flex],
        origins: [UnitOrigin_S17.Astronaut],
        classes: [UnitClass_S17.Summon, UnitClass_S17.Flex],
        attackRange: 1
    },
    "莫德凯撒": {
        displayName: "莫德凯撒",
        englishId: "TFT17_Mordekaiser",
        price: 2,
        traits: [UnitOrigin_S17.DarkStar, UnitClass_S17.Mana, UnitClass_S17.ShieldTank],
        origins: [UnitOrigin_S17.DarkStar],
        classes: [UnitClass_S17.Mana, UnitClass_S17.ShieldTank],
        attackRange: 1
    },
    "潘森": {
        displayName: "潘森",
        englishId: "TFT17_Pantheon",
        price: 2,
        traits: [UnitOrigin_S17.Timebreaker, UnitClass_S17.HPTank, UnitClass_S17.APTrait],
        origins: [UnitOrigin_S17.Timebreaker],
        classes: [UnitClass_S17.HPTank, UnitClass_S17.APTrait],
        attackRange: 1
    },

    // ====================================================================
    // 3 费棋子 (共 13 个)
    // ====================================================================
    "厄运小姐": {
        displayName: "厄运小姐",
        englishId: "TFT17_MissFortune",
        price: 3,
        traits: [UnitOrigin_S17.MissFortune],
        origins: [UnitOrigin_S17.MissFortune],
        classes: [],
        attackRange: 6
    },
    "俄洛伊": {
        displayName: "俄洛伊",
        englishId: "TFT17_Illaoi",
        price: 3,
        traits: [UnitOrigin_S17.AnimaSquad, UnitClass_S17.ShieldTank, UnitClass_S17.Summon],
        origins: [UnitOrigin_S17.AnimaSquad],
        classes: [UnitClass_S17.ShieldTank, UnitClass_S17.Summon],
        attackRange: 1
    },
    "阿萝拉": {
        displayName: "阿萝拉",
        englishId: "TFT17_Aurora",
        price: 3,
        traits: [UnitOrigin_S17.AnimaSquad, UnitClass_S17.Flex],
        origins: [UnitOrigin_S17.AnimaSquad],
        classes: [UnitClass_S17.Flex],
        attackRange: 4
    },
    "菲兹": {
        displayName: "菲兹",
        englishId: "TFT17_Fizz",
        price: 3,
        traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.Assassin],
        origins: [UnitOrigin_S17.Astronaut],
        classes: [UnitClass_S17.Assassin],
        attackRange: 1
    },
    "茂凯": {
        displayName: "茂凯",
        englishId: "TFT17_Maokai",
        price: 3,
        traits: [UnitOrigin_S17.DRX, UnitClass_S17.HPTank],
        origins: [UnitOrigin_S17.DRX],
        classes: [UnitClass_S17.HPTank],
        attackRange: 1
    },
    "卡莎": {
        displayName: "卡莎",
        englishId: "TFT17_Kaisa",
        price: 3,
        traits: [UnitOrigin_S17.DarkStar, UnitClass_S17.Assassin],
        origins: [UnitOrigin_S17.DarkStar],
        classes: [UnitClass_S17.Assassin],
        attackRange: 4
    },
    "厄加特": {
        displayName: "厄加特",
        englishId: "TFT17_Urgot",
        price: 3,
        traits: [UnitOrigin_S17.Mecha, UnitClass_S17.HPTank, UnitClass_S17.Melee],
        origins: [UnitOrigin_S17.Mecha],
        classes: [UnitClass_S17.HPTank, UnitClass_S17.Melee],
        attackRange: 2
    },
    "维克托": {
        displayName: "维克托",
        englishId: "TFT17_Viktor",
        price: 3,
        traits: [UnitOrigin_S17.PsyOps, UnitClass_S17.Mana],
        origins: [UnitOrigin_S17.PsyOps],
        classes: [UnitClass_S17.Mana],
        attackRange: 4
    },
    "莎弥拉": {
        displayName: "莎弥拉",
        englishId: "TFT17_Samira",
        price: 3,
        traits: [UnitOrigin_S17.SpaceGroove, UnitClass_S17.Ranged],
        origins: [UnitOrigin_S17.SpaceGroove],
        classes: [UnitClass_S17.Ranged],
        attackRange: 6
    },
    "奥恩": {
        displayName: "奥恩",
        englishId: "TFT17_Ornn",
        price: 3,
        traits: [UnitOrigin_S17.SpaceGroove, UnitClass_S17.ResistTank],
        origins: [UnitOrigin_S17.SpaceGroove],
        classes: [UnitClass_S17.ResistTank],
        attackRange: 1
    },
    "璐璐": {
        displayName: "璐璐",
        englishId: "TFT17_Lulu",
        price: 3,
        traits: [UnitOrigin_S17.Stargazer, UnitClass_S17.APTrait],
        origins: [UnitOrigin_S17.Stargazer],
        classes: [UnitClass_S17.APTrait],
        attackRange: 4
    },
    "黛安娜": {
        displayName: "黛安娜",
        englishId: "TFT17_Diana",
        price: 3,
        traits: [UnitOrigin_S17.Admin, UnitClass_S17.ASTrait],
        origins: [UnitOrigin_S17.Admin],
        classes: [UnitClass_S17.ASTrait],
        attackRange: 1
    },
    "拉亚斯特": {
        displayName: "拉亚斯特",
        englishId: "TFT17_Rhaast",
        price: 3,
        traits: [UnitOrigin_S17.Rhaast],
        origins: [UnitOrigin_S17.Rhaast],
        classes: [],
        attackRange: 1
    },

    // ====================================================================
    // 4 费棋子 (共 13 个)
    // ====================================================================
    "拉莫斯": {
        displayName: "拉莫斯",
        englishId: "TFT17_Rammus",
        price: 4,
        traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.ResistTank],
        origins: [UnitOrigin_S17.Astronaut],
        classes: [UnitClass_S17.ResistTank],
        attackRange: 1
    },
    "库奇": {
        displayName: "库奇",
        englishId: "TFT17_Corki",
        price: 4,
        traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.Fateweaver],
        origins: [UnitOrigin_S17.Astronaut],
        classes: [UnitClass_S17.Fateweaver],
        attackRange: 4
    },
    "千珏": {
        displayName: "千珏",
        englishId: "TFT17_Kindred",
        price: 4,
        traits: [UnitOrigin_S17.DRX, UnitClass_S17.ASTrait],
        origins: [UnitOrigin_S17.DRX],
        classes: [UnitClass_S17.ASTrait],
        attackRange: 6
    },
    "卡尔玛": {
        displayName: "卡尔玛",
        englishId: "TFT17_Karma",
        price: 4,
        traits: [UnitOrigin_S17.DarkStar, UnitClass_S17.Flex],
        origins: [UnitOrigin_S17.DarkStar],
        classes: [UnitClass_S17.Flex],
        attackRange: 4
    },
    "奥瑞利安·索尔": {
        displayName: "奥瑞利安·索尔",
        englishId: "TFT17_AurelionSol",
        price: 4,
        traits: [UnitOrigin_S17.Mecha, UnitClass_S17.Mana],
        origins: [UnitOrigin_S17.Mecha],
        classes: [UnitClass_S17.Mana],
        attackRange: 6
    },
    "超级机甲": {
        displayName: "超级机甲",
        englishId: "TFT17_Galio",
        price: 4,
        traits: [UnitOrigin_S17.Mecha, UnitClass_S17.Flex],
        origins: [UnitOrigin_S17.Mecha],
        classes: [UnitClass_S17.Flex],
        attackRange: 1
    },
    "易": {
        displayName: "易",
        englishId: "TFT17_MasterYi",
        price: 4,
        traits: [UnitOrigin_S17.PsyOps, UnitClass_S17.Melee],
        origins: [UnitOrigin_S17.PsyOps],
        classes: [UnitClass_S17.Melee],
        attackRange: 1
    },
    "娜美": {
        displayName: "娜美",
        englishId: "TFT17_Nami",
        price: 4,
        traits: [UnitOrigin_S17.SpaceGroove, UnitClass_S17.APTrait],
        origins: [UnitOrigin_S17.SpaceGroove],
        classes: [UnitClass_S17.APTrait],
        attackRange: 4
    },
    "努努和威朗普": {
        displayName: "努努和威朗普",
        englishId: "TFT17_Nunu",
        price: 4,
        traits: [UnitOrigin_S17.Stargazer, UnitClass_S17.ShieldTank],
        origins: [UnitOrigin_S17.Stargazer],
        classes: [UnitClass_S17.ShieldTank],
        attackRange: 1
    },
    "锐雯": {
        displayName: "锐雯",
        englishId: "TFT17_Riven",
        price: 4,
        traits: [UnitOrigin_S17.Timebreaker, UnitClass_S17.Assassin],
        origins: [UnitOrigin_S17.Timebreaker],
        classes: [UnitClass_S17.Assassin],
        attackRange: 1
    },
    "乐芙兰": {
        displayName: "乐芙兰",
        englishId: "TFT17_Leblanc",
        price: 4,
        traits: [UnitOrigin_S17.Admin, UnitClass_S17.Summon],
        origins: [UnitOrigin_S17.Admin],
        classes: [UnitClass_S17.Summon],
        attackRange: 4
    },
    "霞": {
        displayName: "霞",
        englishId: "TFT17_Xayah",
        price: 4,
        traits: [UnitOrigin_S17.Stargazer, UnitClass_S17.Ranged],
        origins: [UnitOrigin_S17.Stargazer],
        classes: [UnitClass_S17.Ranged],
        attackRange: 6
    },
    "塔姆": {
        displayName: "塔姆",
        englishId: "TFT17_TahmKench",
        price: 4,
        traits: [UnitOrigin_S17.TahmKench, UnitClass_S17.HPTank],
        origins: [UnitOrigin_S17.TahmKench],
        classes: [UnitClass_S17.HPTank],
        attackRange: 1
    },

    // ====================================================================
    // 5 费棋子 (共 10 个)
    // ====================================================================
    "巴德": {
        displayName: "巴德",
        englishId: "TFT17_Bard",
        price: 5,
        traits: [UnitOrigin_S17.Astronaut, UnitClass_S17.Mana],
        origins: [UnitOrigin_S17.Astronaut],
        classes: [UnitClass_S17.Mana],
        attackRange: 4
    },
    "菲奥娜": {
        displayName: "菲奥娜",
        englishId: "TFT17_Fiora",
        price: 5,
        traits: [UnitOrigin_S17.Fiora, UnitOrigin_S17.AnimaSquad, UnitClass_S17.Melee],
        origins: [UnitOrigin_S17.Fiora, UnitOrigin_S17.AnimaSquad],
        classes: [UnitClass_S17.Melee],
        attackRange: 1
    },
    "烬": {
        displayName: "烬",
        englishId: "TFT17_Jhin",
        price: 5,
        traits: [UnitOrigin_S17.DarkStar, UnitOrigin_S17.Jhin, UnitClass_S17.Ranged],
        origins: [UnitOrigin_S17.DarkStar, UnitOrigin_S17.Jhin],
        classes: [UnitClass_S17.Ranged],
        attackRange: 6
    },
    "布里茨": {
        displayName: "布里茨",
        englishId: "TFT17_Blitzcrank",
        price: 5,
        traits: [UnitOrigin_S17.Blitzcrank, UnitOrigin_S17.SpaceGroove, UnitClass_S17.ShieldTank],
        origins: [UnitOrigin_S17.Blitzcrank, UnitOrigin_S17.SpaceGroove],
        classes: [UnitClass_S17.ShieldTank],
        attackRange: 1
    },
    "娑娜": {
        displayName: "娑娜",
        englishId: "TFT17_Sona",
        price: 5,
        traits: [UnitOrigin_S17.Sona, UnitOrigin_S17.PsyOps, UnitClass_S17.Summon],
        origins: [UnitOrigin_S17.Sona, UnitOrigin_S17.PsyOps],
        classes: [UnitClass_S17.Summon],
        attackRange: 4
    },
    "薇古丝": {
        displayName: "薇古丝",
        englishId: "TFT17_Vex",
        price: 5,
        traits: [UnitOrigin_S17.Vex],
        origins: [UnitOrigin_S17.Vex],
        classes: [],
        attackRange: 10
    },
    "慎": {
        displayName: "慎",
        englishId: "TFT17_Shen",
        price: 5,
        traits: [UnitOrigin_S17.Shen, UnitClass_S17.ResistTank],
        origins: [UnitOrigin_S17.Shen],
        classes: [UnitClass_S17.ResistTank],
        attackRange: 1
    },
    "劫": {
        displayName: "劫",
        englishId: "TFT17_Zed",
        price: 5,
        traits: [UnitOrigin_S17.Zed],
        origins: [UnitOrigin_S17.Zed],
        classes: [],
        attackRange: 1
    },
    "格雷福斯": {
        displayName: "格雷福斯",
        englishId: "TFT17_Graves",
        price: 5,
        traits: [UnitOrigin_S17.Graves],
        origins: [UnitOrigin_S17.Graves],
        classes: [],
        attackRange: 4
    },
    "莫甘娜": {
        displayName: "莫甘娜",
        englishId: "TFT17_Morgana",
        price: 5,
        traits: [UnitOrigin_S17.Morgana],
        origins: [UnitOrigin_S17.Morgana],
        classes: [],
        attackRange: 2
    },

    // ====================================================================
    // PVE 专属单位 (野怪/召唤物/核心，原始数据 price=11，不进商店)
    // 这些单位在战斗中作为敌人或召唤物出现，无法被玩家购买/售卖
    // ====================================================================
    // "羊咩咩 & 咩咩羊": {
    //     displayName: "羊咩咩 & 咩咩羊",
    //     englishId: "TFT17_Bard_Meep",
    //     price: 0,
    //     traits: [],
    //     origins: [],
    //     classes: [],
    //     attackRange: 1
    // },
    // 【已迁移】"未来战士核心" 已移至 TFT_SPECIAL_CHESS（特殊棋子分组），
    // 通过 _TFT_17_CHESS_DATA 顶部的 ...TFT_SPECIAL_CHESS 自动包含进来
    // "星界鱿鱼": {
    //     displayName: "星界鱿鱼",
    //     englishId: "TFT17_PVE_Minion",
    //     price: 0,
    //     traits: [],
    //     origins: [],
    //     classes: [],
    //     attackRange: 1
    // },
    // "星界拆拆怪": {
    //     displayName: "星界拆拆怪",
    //     englishId: "TFT17_PVE_Raptor",
    //     price: 0,
    //     traits: [],
    //     origins: [],
    //     classes: [],
    //     attackRange: 1
    // },
    // "星界格斗怪": {
    //     displayName: "星界格斗怪",
    //     englishId: "TFT17_PVE_Krug",
    //     price: 0,
    //     traits: [],
    //     origins: [],
    //     classes: [],
    //     attackRange: 1
    // },
    // "星界蝶灵": {
    //     displayName: "星界蝶灵",
    //     englishId: "TFT17_PVE_Pix",
    //     price: 0,
    //     traits: [],
    //     origins: [],
    //     classes: [],
    //     attackRange: 1
    // },
    // "星界魔沼蛙": {
    //     displayName: "星界魔沼蛙",
    //     englishId: "TFT17_PVE_Gromp",
    //     price: 0,
    //     traits: [],
    //     origins: [],
    //     classes: [],
    //     attackRange: 1
    // },
    // "星界远古巨龙": {
    //     displayName: "星界远古巨龙",
    //     englishId: "TFT17_PVE_ElderDragon",
    //     price: 0,
    //     traits: [],
    //     origins: [],
    //     classes: [],
    //     attackRange: 1
    // },
} satisfies Record<string, TFTUnit>;

// <generated:S18-chess>
/**
 * 云顶十八赛季（自然之力，虚幻客户端）的棋子数据
 * @description 由 scripts/generate_s18_chess_data.cjs 生成，请勿手改（重跑会整段替换）。
 *              来源：https://game.gtimg.cn/images/lol/act/img/tft/js/chess.js（season=2026.S18 version=16.22）
 *              englishId 为 S18 资源名；拉克丝只收基础形态（羁绊形态在商店里同样显示为"拉克丝"）。
 */
export const _TFT_18_CHESS_DATA = {
    //  特殊棋子（魔像、锻造器、训练假人等）跨赛季共用
    ...TFT_SPECIAL_CHESS,

    // ====================================================================
    // 1 费棋子 (共 14 个)
    // ====================================================================
    "阿卡丽": {
        displayName: "阿卡丽",
        englishId: "DA_18_Akali_AD",
        price: 1,
        traits: [UnitOrigin_S18.Inferno, UnitClass_S18.Adaptor, UnitClass_S18.Slayer],
        origins: [UnitOrigin_S18.Inferno],
        classes: [UnitClass_S18.Adaptor, UnitClass_S18.Slayer],
        attackRange: 1
    },
    "卡蜜尔": {
        displayName: "卡蜜尔",
        englishId: "DA_18_Camille",
        price: 1,
        traits: [UnitOrigin_S18.Coven, UnitClass_S18.Slayer],
        origins: [UnitOrigin_S18.Coven],
        classes: [UnitClass_S18.Slayer],
        attackRange: 1
    },
    "可酷伯": {
        displayName: "可酷伯",
        englishId: "DA_18_Kobuko",
        price: 1,
        traits: [UnitOrigin_S18.Sprykin, UnitClass_S18.Brawler],
        origins: [UnitOrigin_S18.Sprykin],
        classes: [UnitClass_S18.Brawler],
        attackRange: 1
    },
    "蕾欧娜": {
        displayName: "蕾欧娜",
        englishId: "DA_18_Leona",
        price: 1,
        traits: [UnitOrigin_S18.Solar, UnitClass_S18.Defender],
        origins: [UnitOrigin_S18.Solar],
        classes: [UnitClass_S18.Defender],
        attackRange: 1
    },
    "奥恩": {
        displayName: "奥恩",
        englishId: "DA_18_Ornn",
        price: 1,
        traits: [UnitOrigin_S18.Elderwood, UnitClass_S18.Defender],
        origins: [UnitOrigin_S18.Elderwood],
        classes: [UnitClass_S18.Defender],
        attackRange: 1
    },
    "洛": {
        displayName: "洛",
        englishId: "DA_18_Rakan",
        price: 1,
        traits: [UnitOrigin_S18.Fae, UnitClass_S18.Juggernaut, UnitClass_S18.Vanguard],
        origins: [UnitOrigin_S18.Fae],
        classes: [UnitClass_S18.Juggernaut, UnitClass_S18.Vanguard],
        attackRange: 1
    },
    "雷克塞": {
        displayName: "雷克塞",
        englishId: "DA_18_RekSai",
        price: 1,
        traits: [UnitOrigin_S18.Blackthorn, UnitClass_S18.Brawler],
        origins: [UnitOrigin_S18.Blackthorn],
        classes: [UnitClass_S18.Brawler],
        attackRange: 1
    },
    "苍蓝哨戒": {
        displayName: "苍蓝哨戒",
        englishId: "DA_18_Sentry",
        price: 1,
        traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Invoker],
        origins: [UnitOrigin_S18.Riftbeast],
        classes: [UnitClass_S18.Invoker],
        attackRange: 4
    },
    "韦鲁斯": {
        displayName: "韦鲁斯",
        englishId: "DA_18_Varus",
        price: 1,
        traits: [UnitOrigin_S18.Inferno, UnitClass_S18.Rapidfire],
        origins: [UnitOrigin_S18.Inferno],
        classes: [UnitClass_S18.Rapidfire],
        attackRange: 4
    },
    "维迦": {
        displayName: "维迦",
        englishId: "DA_18_Veigar",
        price: 1,
        traits: [UnitOrigin_S18.Blackthorn, UnitOrigin_S18.Sprykin, UnitClass_S18.Spellweaver],
        origins: [UnitOrigin_S18.Blackthorn, UnitOrigin_S18.Sprykin],
        classes: [UnitClass_S18.Spellweaver],
        attackRange: 4
    },
    "霞": {
        displayName: "霞",
        englishId: "DA_18_Xayah",
        price: 1,
        traits: [UnitOrigin_S18.Elderwood, UnitOrigin_S18.Fae, UnitClass_S18.Rapidfire],
        origins: [UnitOrigin_S18.Elderwood, UnitOrigin_S18.Fae],
        classes: [UnitClass_S18.Rapidfire],
        attackRange: 4
    },
    "约里克": {
        displayName: "约里克",
        englishId: "DA_18_Yorick",
        price: 1,
        traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Juggernaut, UnitClass_S18.Summoner],
        origins: [UnitOrigin_S18.Blossom],
        classes: [UnitClass_S18.Juggernaut, UnitClass_S18.Summoner],
        attackRange: 1
    },
    "绯红树怪": {
        displayName: "绯红树怪",
        englishId: "DA_Cinderling18",
        price: 1,
        traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Hunter],
        origins: [UnitOrigin_S18.Riftbeast],
        classes: [UnitClass_S18.Hunter],
        attackRange: 4
    },
    "卡尔玛": {
        displayName: "卡尔玛",
        englishId: "DA_Karma18",
        price: 1,
        traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Spellweaver],
        origins: [UnitOrigin_S18.Blossom],
        classes: [UnitClass_S18.Spellweaver],
        attackRange: 4
    },

    // ====================================================================
    // 2 费棋子 (共 13 个)
    // ====================================================================
    "阿利斯塔": {
        displayName: "阿利斯塔",
        englishId: "DA_18_Alistar",
        price: 2,
        traits: [UnitOrigin_S18.Elderwood, UnitClass_S18.Brawler],
        origins: [UnitOrigin_S18.Elderwood],
        classes: [UnitClass_S18.Brawler],
        attackRange: 1
    },
    "凯特琳": {
        displayName: "凯特琳",
        englishId: "DA_18_Caitlyn",
        price: 2,
        traits: [UnitOrigin_S18.Coven, UnitClass_S18.Hunter],
        origins: [UnitOrigin_S18.Coven],
        classes: [UnitClass_S18.Hunter],
        attackRange: 4
    },
    "伊莉丝": {
        displayName: "伊莉丝",
        englishId: "DA_18_Elise",
        price: 2,
        traits: [UnitOrigin_S18.Coven, UnitClass_S18.Vanguard],
        origins: [UnitOrigin_S18.Coven],
        classes: [UnitClass_S18.Vanguard],
        attackRange: 1
    },
    "凯尔": {
        displayName: "凯尔",
        englishId: "DA_18_Kayle",
        price: 2,
        traits: [UnitOrigin_S18.Solar, UnitClass_S18.Rapidfire],
        origins: [UnitOrigin_S18.Solar],
        classes: [UnitClass_S18.Rapidfire],
        attackRange: 4
    },
    "乐芙兰": {
        displayName: "乐芙兰",
        englishId: "DA_18_LeBlanc",
        price: 2,
        traits: [UnitOrigin_S18.Elderwood, UnitClass_S18.Spellweaver],
        origins: [UnitOrigin_S18.Elderwood],
        classes: [UnitClass_S18.Spellweaver],
        attackRange: 4
    },
    "瑟庄妮": {
        displayName: "瑟庄妮",
        englishId: "DA_18_Sejuani",
        price: 2,
        traits: [UnitOrigin_S18.Solar, UnitClass_S18.Juggernaut],
        origins: [UnitOrigin_S18.Solar],
        classes: [UnitClass_S18.Juggernaut],
        attackRange: 1
    },
    "慎": {
        displayName: "慎",
        englishId: "DA_18_Shen",
        price: 2,
        traits: [UnitOrigin_S18.Inferno, UnitClass_S18.Defender],
        origins: [UnitOrigin_S18.Inferno],
        classes: [UnitClass_S18.Defender],
        attackRange: 1
    },
    "提莫": {
        displayName: "提莫",
        englishId: "DA_18_Teemo",
        price: 2,
        traits: [UnitOrigin_S18.Sprykin, UnitClass_S18.Invoker],
        origins: [UnitOrigin_S18.Sprykin],
        classes: [UnitClass_S18.Invoker],
        attackRange: 4
    },
    "沃里克": {
        displayName: "沃里克",
        englishId: "DA_18_Warwick",
        price: 2,
        traits: [UnitOrigin_S18.Blackthorn, UnitClass_S18.Slayer],
        origins: [UnitOrigin_S18.Blackthorn],
        classes: [UnitClass_S18.Slayer],
        attackRange: 1
    },
    "芸阿娜": {
        displayName: "芸阿娜",
        englishId: "DA_18_Yunara",
        price: 2,
        traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Executioner],
        origins: [UnitOrigin_S18.Blossom],
        classes: [UnitClass_S18.Executioner],
        attackRange: 4
    },
    "魔沼蛙": {
        displayName: "魔沼蛙",
        englishId: "DA_Gromp18_AP",
        price: 2,
        traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Adaptor],
        origins: [UnitOrigin_S18.Riftbeast],
        classes: [UnitClass_S18.Adaptor],
        attackRange: 4
    },
    "暗影狼": {
        displayName: "暗影狼",
        englishId: "DA_Murkwolf18",
        price: 2,
        traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Slayer],
        origins: [UnitOrigin_S18.Riftbeast],
        classes: [UnitClass_S18.Slayer],
        attackRange: 1
    },
    "峡谷迅捷蟹": {
        displayName: "峡谷迅捷蟹",
        englishId: "DA_Scuttlecrab18",
        price: 2,
        traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Juggernaut],
        origins: [UnitOrigin_S18.Riftbeast],
        classes: [UnitClass_S18.Juggernaut],
        attackRange: 1
    },

    // ====================================================================
    // 3 费棋子 (共 14 个)
    // ====================================================================
    "阿兹尔": {
        displayName: "阿兹尔",
        englishId: "DA_18_Azir",
        price: 3,
        traits: [UnitOrigin_S18.Blackthorn, UnitClass_S18.Executioner, UnitClass_S18.Summoner],
        origins: [UnitOrigin_S18.Blackthorn],
        classes: [UnitClass_S18.Executioner, UnitClass_S18.Summoner],
        attackRange: 4
    },
    "卡西奥佩娅": {
        displayName: "卡西奥佩娅",
        englishId: "DA_18_Cassiopeia",
        price: 3,
        traits: [UnitOrigin_S18.Coven, UnitClass_S18.Spellweaver],
        origins: [UnitOrigin_S18.Coven],
        classes: [UnitClass_S18.Spellweaver],
        attackRange: 4
    },
    "黛安娜": {
        displayName: "黛安娜",
        englishId: "DA_18_Diana",
        price: 3,
        traits: [UnitOrigin_S18.Lunar, UnitClass_S18.Slayer, UnitClass_S18.Vanguard],
        origins: [UnitOrigin_S18.Lunar],
        classes: [UnitClass_S18.Slayer, UnitClass_S18.Vanguard],
        attackRange: 1
    },
    "赫卡里姆": {
        displayName: "赫卡里姆",
        englishId: "DA_18_Hecarim",
        price: 3,
        traits: [UnitOrigin_S18.Elderwood, UnitClass_S18.Vanguard],
        origins: [UnitOrigin_S18.Elderwood],
        classes: [UnitClass_S18.Vanguard],
        attackRange: 1
    },
    "卡兹克": {
        displayName: "卡兹克",
        englishId: "DA_18_KhaZix",
        price: 3,
        traits: [UnitOrigin_S18.Rival],
        origins: [UnitOrigin_S18.Rival],
        classes: [],
        attackRange: 1
    },
    "易": {
        displayName: "易",
        englishId: "DA_18_MasterYi_AD",
        price: 3,
        traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Adaptor],
        origins: [UnitOrigin_S18.Blossom],
        classes: [UnitClass_S18.Adaptor],
        attackRange: 1
    },
    "拉莫斯": {
        displayName: "拉莫斯",
        englishId: "DA_18_Rammus",
        price: 3,
        traits: [UnitOrigin_S18.Sprykin, UnitClass_S18.Defender],
        origins: [UnitOrigin_S18.Sprykin],
        classes: [UnitClass_S18.Defender],
        attackRange: 1
    },
    "雷恩加尔": {
        displayName: "雷恩加尔",
        englishId: "DA_18_Rengar",
        price: 3,
        traits: [UnitOrigin_S18.Rival],
        origins: [UnitOrigin_S18.Rival],
        classes: [],
        attackRange: 1
    },
    "崔丝塔娜": {
        displayName: "崔丝塔娜",
        englishId: "DA_18_Tristana",
        price: 3,
        traits: [UnitOrigin_S18.Fae, UnitOrigin_S18.Sprykin, UnitClass_S18.Hunter],
        origins: [UnitOrigin_S18.Fae, UnitOrigin_S18.Sprykin],
        classes: [UnitClass_S18.Hunter],
        attackRange: 4
    },
    "深红锋喙鸟": {
        displayName: "深红锋喙鸟",
        englishId: "DA_CrimsonRaptor18",
        price: 3,
        traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Summoner, UnitClass_S18.Rapidfire],
        origins: [UnitOrigin_S18.Riftbeast],
        classes: [UnitClass_S18.Summoner, UnitClass_S18.Rapidfire],
        attackRange: 4
    },
    "费德提克": {
        displayName: "费德提克",
        englishId: "DA_Fiddlesticks18",
        price: 3,
        traits: [UnitOrigin_S18.FloraFatalis, UnitClass_S18.Defender, UnitClass_S18.Spellweaver],
        origins: [UnitOrigin_S18.FloraFatalis],
        classes: [UnitClass_S18.Defender, UnitClass_S18.Spellweaver],
        attackRange: 1
    },
    "克格莫": {
        displayName: "克格莫",
        englishId: "DA_KogMaw18_AD",
        price: 3,
        traits: [UnitOrigin_S18.Caustic, UnitClass_S18.Adaptor, UnitClass_S18.Invoker],
        origins: [UnitOrigin_S18.Caustic],
        classes: [UnitClass_S18.Adaptor, UnitClass_S18.Invoker],
        attackRange: 4
    },
    "远古石甲虫": {
        displayName: "远古石甲虫",
        englishId: "DA_Krug18",
        price: 3,
        traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Brawler],
        origins: [UnitOrigin_S18.Riftbeast],
        classes: [UnitClass_S18.Brawler],
        attackRange: 1
    },
    "蔚": {
        displayName: "蔚",
        englishId: "DA_Vi18",
        price: 3,
        traits: [UnitOrigin_S18.Primal, UnitClass_S18.Juggernaut],
        origins: [UnitOrigin_S18.Primal],
        classes: [UnitClass_S18.Juggernaut],
        attackRange: 1
    },

    // ====================================================================
    // 4 费棋子 (共 14 个)
    // ====================================================================
    "阿狸": {
        displayName: "阿狸",
        englishId: "DA_18_Ahri",
        price: 4,
        traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Spellweaver],
        origins: [UnitOrigin_S18.Blossom],
        classes: [UnitClass_S18.Spellweaver],
        attackRange: 4
    },
    "厄斐琉斯": {
        displayName: "厄斐琉斯",
        englishId: "DA_18_Aphelios",
        price: 4,
        traits: [UnitOrigin_S18.Lunar, UnitClass_S18.Rapidfire],
        origins: [UnitOrigin_S18.Lunar],
        classes: [UnitClass_S18.Rapidfire],
        attackRange: 4
    },
    "伊泽瑞尔": {
        displayName: "伊泽瑞尔",
        englishId: "DA_18_Ezreal",
        price: 4,
        traits: [UnitOrigin_S18.Elderwood, UnitClass_S18.Executioner],
        origins: [UnitOrigin_S18.Elderwood],
        classes: [UnitClass_S18.Executioner],
        attackRange: 4
    },
    "莉莉娅": {
        displayName: "莉莉娅",
        englishId: "DA_18_Lillia",
        price: 4,
        traits: [UnitOrigin_S18.Fae, UnitClass_S18.Defender],
        origins: [UnitOrigin_S18.Fae],
        classes: [UnitClass_S18.Defender],
        attackRange: 1
    },
    "墨菲特": {
        displayName: "墨菲特",
        englishId: "DA_18_Malphite",
        price: 4,
        traits: [UnitOrigin_S18.Blackthorn, UnitOrigin_S18.Battlemage],
        origins: [UnitOrigin_S18.Blackthorn, UnitOrigin_S18.Battlemage],
        classes: [],
        attackRange: 1
    },
    "莫甘娜": {
        displayName: "莫甘娜",
        englishId: "DA_18_Morgana",
        price: 4,
        traits: [UnitOrigin_S18.Coven, UnitClass_S18.Invoker],
        origins: [UnitOrigin_S18.Coven],
        classes: [UnitClass_S18.Invoker],
        attackRange: 2
    },
    "瑟提": {
        displayName: "瑟提",
        englishId: "DA_18_Sett",
        price: 4,
        traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Brawler],
        origins: [UnitOrigin_S18.Blossom],
        classes: [UnitClass_S18.Brawler],
        attackRange: 1
    },
    "希维尔": {
        displayName: "希维尔",
        englishId: "DA_18_Sivir",
        price: 4,
        traits: [UnitOrigin_S18.Primal, UnitClass_S18.Hunter],
        origins: [UnitOrigin_S18.Primal],
        classes: [UnitClass_S18.Hunter],
        attackRange: 4
    },
    "索拉卡": {
        displayName: "索拉卡",
        englishId: "DA_18_Soraka",
        price: 4,
        traits: [UnitOrigin_S18.FloraFatalis, UnitClass_S18.Executioner],
        origins: [UnitOrigin_S18.FloraFatalis],
        classes: [UnitClass_S18.Executioner],
        attackRange: 4
    },
    "婕拉": {
        displayName: "婕拉",
        englishId: "DA_18_Zyra",
        price: 4,
        traits: [UnitOrigin_S18.ZyraUniqueTrait, UnitClass_S18.Summoner],
        origins: [UnitOrigin_S18.ZyraUniqueTrait],
        classes: [UnitClass_S18.Summoner],
        attackRange: 4
    },
    "阿木木": {
        displayName: "阿木木",
        englishId: "DA_Amumu18",
        price: 4,
        traits: [UnitOrigin_S18.Inferno, UnitClass_S18.Juggernaut],
        origins: [UnitOrigin_S18.Inferno],
        classes: [UnitClass_S18.Juggernaut],
        attackRange: 1
    },
    "绯红印记树怪": {
        displayName: "绯红印记树怪",
        englishId: "DA_Brambleback18",
        price: 4,
        traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Slayer],
        origins: [UnitOrigin_S18.Riftbeast],
        classes: [UnitClass_S18.Slayer],
        attackRange: 1
    },
    "奈德丽": {
        displayName: "奈德丽",
        englishId: "DA_Nidalee18_AP",
        price: 4,
        traits: [UnitOrigin_S18.Primal, UnitClass_S18.Adaptor],
        origins: [UnitOrigin_S18.Primal],
        classes: [UnitClass_S18.Adaptor],
        attackRange: 1
    },
    "苍蓝雕纹魔像": {
        displayName: "苍蓝雕纹魔像",
        englishId: "DA_Sentinel18",
        price: 4,
        traits: [UnitOrigin_S18.Riftbeast, UnitClass_S18.Vanguard, UnitClass_S18.Invoker],
        origins: [UnitOrigin_S18.Riftbeast],
        classes: [UnitClass_S18.Vanguard, UnitClass_S18.Invoker],
        attackRange: 1
    },

    // ====================================================================
    // 5 费棋子 (共 10 个)
    // ====================================================================
    "拉露恩": {
        displayName: "拉露恩",
        englishId: "DA_18_Alune",
        price: 5,
        traits: [UnitOrigin_S18.AluneUniqueTrait, UnitOrigin_S18.Lunar, UnitClass_S18.Spellweaver],
        origins: [UnitOrigin_S18.AluneUniqueTrait, UnitOrigin_S18.Lunar],
        classes: [UnitClass_S18.Spellweaver],
        attackRange: 4
    },
    "艾希": {
        displayName: "艾希",
        englishId: "DA_18_Ashe",
        price: 5,
        traits: [UnitOrigin_S18.Blossom, UnitClass_S18.Hunter],
        origins: [UnitOrigin_S18.Blossom],
        classes: [UnitClass_S18.Hunter],
        attackRange: 6
    },
    "远古巨龙": {
        displayName: "远古巨龙",
        englishId: "DA_18_ElderDragon",
        price: 5,
        traits: [UnitOrigin_S18.ApexPredator, UnitOrigin_S18.Riftbeast],
        origins: [UnitOrigin_S18.ApexPredator, UnitOrigin_S18.Riftbeast],
        classes: [],
        attackRange: 2
    },
    "纳尔": {
        displayName: "纳尔",
        englishId: "DA_18_GnarSmall",
        price: 5,
        traits: [UnitOrigin_S18.Elderwood, UnitOrigin_S18.Sprykin, UnitClass_S18.Brawler],
        origins: [UnitOrigin_S18.Elderwood, UnitOrigin_S18.Sprykin],
        classes: [UnitClass_S18.Brawler],
        attackRange: 2
    },
    "艾翁": {
        displayName: "艾翁",
        englishId: "DA_18_Ivern",
        price: 5,
        traits: [UnitOrigin_S18.Greenfather],
        origins: [UnitOrigin_S18.Greenfather],
        classes: [],
        attackRange: 3
    },
    "凯南": {
        displayName: "凯南",
        englishId: "DA_18_Kennen",
        price: 5,
        traits: [UnitOrigin_S18.Inferno, UnitClass_S18.Executioner],
        origins: [UnitOrigin_S18.Inferno],
        classes: [UnitClass_S18.Executioner],
        attackRange: 2
    },
    "茂凯": {
        displayName: "茂凯",
        englishId: "DA_18_Maokai",
        price: 5,
        traits: [UnitOrigin_S18.MaokaiUniqueTrait, UnitClass_S18.Juggernaut],
        origins: [UnitOrigin_S18.MaokaiUniqueTrait],
        classes: [UnitClass_S18.Juggernaut],
        attackRange: 1
    },
    "德莱文": {
        displayName: "德莱文",
        englishId: "DA_Draven18",
        price: 5,
        traits: [UnitOrigin_S18.DravenUniqueTrait],
        origins: [UnitOrigin_S18.DravenUniqueTrait],
        classes: [],
        attackRange: 6
    },
    "拉克丝": {
        displayName: "拉克丝",
        englishId: "DA_Lux18_Base",
        price: 5,
        traits: [UnitOrigin_S18.LuxUniqueTrait],
        origins: [UnitOrigin_S18.LuxUniqueTrait],
        classes: [],
        attackRange: 6
    },
    "塔里克": {
        displayName: "塔里克",
        englishId: "DA_Taric18",
        price: 5,
        traits: [UnitOrigin_S18.Emerald, UnitClass_S18.Vanguard],
        origins: [UnitOrigin_S18.Emerald],
        classes: [UnitClass_S18.Vanguard],
        attackRange: 1
    },
} satisfies Record<string, TFTUnit>;
// </generated:S18-chess>

// <generated:S19-chess>
/**
 * 云顶十九赛季（棱彩音乐盛典）的棋子数据
 * @description 由 scripts/generate_s19_chess_data.cjs 生成，请勿手改（重跑会整段替换）。
 *              来源：https://game.gtimg.cn/images/lol/act/img/tft/js/chess.js（season=2026.S19 version=16.23）
 *              englishId 为 S19 资源名。两个"阿卡丽"里真实伤害的那个记为"真实伤害阿卡丽"，商店里两个都显示"阿卡丽"，
 *              目前识别到的"阿卡丽"一律当作 K/DA 的。
 */
export const _TFT_19_CHESS_DATA = {
    //  特殊棋子（魔像、锻造器、训练假人等）跨赛季共用
    ...TFT_SPECIAL_CHESS,

    // ====================================================================
    // 1 费棋子 (共 15 个)
    // ====================================================================
    "伊莉丝": {
        displayName: "伊莉丝",
        englishId: "DA_Elise19",
        price: 1,
        traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Frontman],
        origins: [UnitOrigin_S19.IonicSpark],
        classes: [UnitClass_S19.Frontman],
        attackRange: 1
    },
    "纳尔": {
        displayName: "纳尔",
        englishId: "DA_Gnar19",
        price: 1,
        traits: [UnitOrigin_S19.Pentakill, UnitClass_S19.Trickshot],
        origins: [UnitOrigin_S19.Pentakill],
        classes: [UnitClass_S19.Trickshot],
        attackRange: 4
    },
    "卡特琳娜": {
        displayName: "卡特琳娜",
        englishId: "DA_Katarina19",
        price: 1,
        traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Mosher],
        origins: [UnitOrigin_S19.Virtuosos],
        classes: [UnitClass_S19.Mosher],
        attackRange: 1
    },
    "凯隐": {
        displayName: "凯隐",
        englishId: "DA_Kayn19",
        price: 1,
        traits: [UnitOrigin_S19.Heartsteel, UnitClass_S19.Mosher],
        origins: [UnitOrigin_S19.Heartsteel],
        classes: [UnitClass_S19.Mosher],
        attackRange: 1
    },
    "凯南": {
        displayName: "凯南",
        englishId: "DA_Kennen19",
        price: 1,
        traits: [UnitOrigin_S19.TrueDamage, UnitClass_S19.Bodyguard],
        origins: [UnitOrigin_S19.TrueDamage],
        classes: [UnitClass_S19.Bodyguard],
        attackRange: 1
    },
    "可酷伯": {
        displayName: "可酷伯",
        englishId: "DA_Kobuko19",
        price: 1,
        traits: [UnitOrigin_S19.GlitterBomb, UnitClass_S19.Frontman],
        origins: [UnitOrigin_S19.GlitterBomb],
        classes: [UnitClass_S19.Frontman],
        attackRange: 1
    },
    "莉莉娅": {
        displayName: "莉莉娅",
        englishId: "DA_Lillia19",
        price: 1,
        traits: [UnitOrigin_S19.KDA, UnitClass_S19.Bodyguard],
        origins: [UnitOrigin_S19.KDA],
        classes: [UnitClass_S19.Bodyguard],
        attackRange: 1
    },
    "妮蔻": {
        displayName: "妮蔻",
        englishId: "DA_Neeko19",
        price: 1,
        traits: [UnitOrigin_S19.KDA, UnitClass_S19.Encore, UnitClass_S19.Prodigy],
        origins: [UnitOrigin_S19.KDA],
        classes: [UnitClass_S19.Encore, UnitClass_S19.Prodigy],
        attackRange: 4
    },
    "奥拉夫": {
        displayName: "奥拉夫",
        englishId: "DA_Olaf19",
        price: 1,
        traits: [UnitOrigin_S19.Pentakill, UnitOrigin_S19.DemonVision, UnitClass_S19.Juggernaut],
        origins: [UnitOrigin_S19.Pentakill, UnitOrigin_S19.DemonVision],
        classes: [UnitClass_S19.Juggernaut],
        attackRange: 1
    },
    "瑟提": {
        displayName: "瑟提",
        englishId: "DA_Sett19",
        price: 1,
        traits: [UnitOrigin_S19.Heartsteel, UnitClass_S19.Frontman],
        origins: [UnitOrigin_S19.Heartsteel],
        classes: [UnitClass_S19.Frontman],
        attackRange: 1
    },
    "塔里克": {
        displayName: "塔里克",
        englishId: "DA_Taric19",
        price: 1,
        traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Juggernaut],
        origins: [UnitOrigin_S19.OceanSong],
        classes: [UnitClass_S19.Juggernaut],
        attackRange: 1
    },
    "韦鲁斯": {
        displayName: "韦鲁斯",
        englishId: "DA_Varus19",
        price: 1,
        traits: [UnitOrigin_S19.DemonVision, UnitClass_S19.Encore],
        origins: [UnitOrigin_S19.DemonVision],
        classes: [UnitClass_S19.Encore],
        attackRange: 4
    },
    "芸阿娜": {
        displayName: "芸阿娜",
        englishId: "DA_Yunara19",
        price: 1,
        traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Swiftstriker],
        origins: [UnitOrigin_S19.IonicSpark],
        classes: [UnitClass_S19.Swiftstriker],
        attackRange: 4
    },
    "吉格斯": {
        displayName: "吉格斯",
        englishId: "DA_Ziggs19",
        price: 1,
        traits: [UnitOrigin_S19.GlitterBomb, UnitClass_S19.Arcanist, UnitClass_S19.Swiftstriker],
        origins: [UnitOrigin_S19.GlitterBomb],
        classes: [UnitClass_S19.Arcanist, UnitClass_S19.Swiftstriker],
        attackRange: 4
    },
    "佐伊": {
        displayName: "佐伊",
        englishId: "DA_Zoe19",
        price: 1,
        traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Arcanist],
        origins: [UnitOrigin_S19.OceanSong],
        classes: [UnitClass_S19.Arcanist],
        attackRange: 4
    },

    // ====================================================================
    // 2 费棋子 (共 18 个)
    // ====================================================================
    "安妮": {
        displayName: "安妮",
        englishId: "DA_Annie19",
        price: 2,
        traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Arcanist, UnitClass_S19.Juggernaut],
        origins: [UnitOrigin_S19.IonicSpark],
        classes: [UnitClass_S19.Arcanist, UnitClass_S19.Juggernaut],
        attackRange: 1
    },
    "艾希": {
        displayName: "艾希",
        englishId: "DA_Ashe19",
        price: 2,
        traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Swiftstriker],
        origins: [UnitOrigin_S19.OceanSong],
        classes: [UnitClass_S19.Swiftstriker],
        attackRange: 5
    },
    "卡蜜尔": {
        displayName: "卡蜜尔",
        englishId: "DA_Camille19",
        price: 2,
        traits: [UnitOrigin_S19.DemonVision, UnitClass_S19.Mosher],
        origins: [UnitOrigin_S19.DemonVision],
        classes: [UnitClass_S19.Mosher],
        attackRange: 1
    },
    "伊泽瑞尔": {
        displayName: "伊泽瑞尔",
        englishId: "DA_Ezreal19",
        price: 2,
        traits: [UnitOrigin_S19.Heartsteel, UnitClass_S19.Encore],
        origins: [UnitOrigin_S19.Heartsteel],
        classes: [UnitClass_S19.Encore],
        attackRange: 4
    },
    "古拉加斯": {
        displayName: "古拉加斯",
        englishId: "DA_Gragas19",
        price: 2,
        traits: [UnitOrigin_S19.KDA, UnitClass_S19.Juggernaut],
        origins: [UnitOrigin_S19.KDA],
        classes: [UnitClass_S19.Juggernaut],
        attackRange: 1
    },
    "俄洛伊": {
        displayName: "俄洛伊",
        englishId: "DA_Illaoi19",
        price: 2,
        traits: [UnitOrigin_S19.Illbeats, UnitClass_S19.Frontman],
        origins: [UnitOrigin_S19.Illbeats],
        classes: [UnitClass_S19.Frontman],
        attackRange: 1
    },
    "贾克斯": {
        displayName: "贾克斯",
        englishId: "DA_Jax19",
        price: 2,
        traits: [UnitOrigin_S19.EDM, UnitClass_S19.Bodyguard, UnitClass_S19.Swiftstriker],
        origins: [UnitOrigin_S19.EDM],
        classes: [UnitClass_S19.Bodyguard, UnitClass_S19.Swiftstriker],
        attackRange: 1
    },
    "卡尔萨斯": {
        displayName: "卡尔萨斯",
        englishId: "DA_Karthus19",
        price: 2,
        traits: [UnitOrigin_S19.Pentakill, UnitClass_S19.Arcanist],
        origins: [UnitOrigin_S19.Pentakill],
        classes: [UnitClass_S19.Arcanist],
        attackRange: 4
    },
    "卢锡安": {
        displayName: "卢锡安",
        englishId: "DA_Lucian19",
        price: 2,
        traits: [UnitOrigin_S19.Jazz, UnitClass_S19.Hitmaker, UnitClass_S19.Encore],
        origins: [UnitOrigin_S19.Jazz],
        classes: [UnitClass_S19.Hitmaker, UnitClass_S19.Encore],
        attackRange: 4
    },
    "璐璐": {
        displayName: "璐璐",
        englishId: "DA_Lulu19",
        price: 2,
        traits: [UnitOrigin_S19.GlitterBomb, UnitClass_S19.Choreographer],
        origins: [UnitOrigin_S19.GlitterBomb],
        classes: [UnitClass_S19.Choreographer],
        attackRange: 4
    },
    "拉克丝": {
        displayName: "拉克丝",
        englishId: "DA_Lux19",
        price: 2,
        traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Prodigy],
        origins: [UnitOrigin_S19.IonicSpark],
        classes: [UnitClass_S19.Prodigy],
        attackRange: 4
    },
    "内瑟斯": {
        displayName: "内瑟斯",
        englishId: "DA_Nasus19",
        price: 2,
        traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Bodyguard],
        origins: [UnitOrigin_S19.Virtuosos],
        classes: [UnitClass_S19.Bodyguard],
        attackRange: 1
    },
    "奇亚娜": {
        displayName: "奇亚娜",
        englishId: "DA_Qiyana19",
        price: 2,
        traits: [UnitOrigin_S19.TrueDamage, UnitClass_S19.Renegade],
        origins: [UnitOrigin_S19.TrueDamage],
        classes: [UnitClass_S19.Renegade],
        attackRange: 1
    },
    "烈娜塔·戈拉斯克": {
        displayName: "烈娜塔·戈拉斯克",
        englishId: "DA_RenataGlasc19",
        price: 2,
        traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Choreographer],
        origins: [UnitOrigin_S19.Virtuosos],
        classes: [UnitClass_S19.Choreographer],
        attackRange: 4
    },
    "雷克顿": {
        displayName: "雷克顿",
        englishId: "DA_Renekton19",
        price: 2,
        traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Frontman],
        origins: [UnitOrigin_S19.OceanSong],
        classes: [UnitClass_S19.Frontman],
        attackRange: 1
    },
    "莎弥拉": {
        displayName: "莎弥拉",
        englishId: "DA_Samira19",
        price: 2,
        traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Renegade, UnitClass_S19.Trickshot],
        origins: [UnitOrigin_S19.Virtuosos],
        classes: [UnitClass_S19.Renegade, UnitClass_S19.Trickshot],
        attackRange: 4
    },
    "萨勒芬妮": {
        displayName: "萨勒芬妮",
        englishId: "DA_Seraphine19_Indie",
        price: 2,
        traits: [UnitOrigin_S19.SeraphineIndieTrait],
        origins: [UnitOrigin_S19.SeraphineIndieTrait],
        classes: [],
        attackRange: 4
    },
    "崔丝塔娜": {
        displayName: "崔丝塔娜",
        englishId: "DA_Tristana19",
        price: 2,
        traits: [UnitOrigin_S19.GlitterBomb, UnitClass_S19.Hitmaker],
        origins: [UnitOrigin_S19.GlitterBomb],
        classes: [UnitClass_S19.Hitmaker],
        attackRange: 4
    },

    // ====================================================================
    // 3 费棋子 (共 16 个)
    // ====================================================================
    "阿木木": {
        displayName: "阿木木",
        englishId: "DA_Amumu19",
        price: 3,
        traits: [UnitOrigin_S19.AmumuUniqueTrait],
        origins: [UnitOrigin_S19.AmumuUniqueTrait],
        classes: [],
        attackRange: 1
    },
    "巴德": {
        displayName: "巴德",
        englishId: "DA_Bard19",
        price: 3,
        traits: [UnitOrigin_S19.Jazz, UnitClass_S19.Swiftstriker],
        origins: [UnitOrigin_S19.Jazz],
        classes: [UnitClass_S19.Swiftstriker],
        attackRange: 4
    },
    "布隆": {
        displayName: "布隆",
        englishId: "DA_Braum19",
        price: 3,
        traits: [UnitOrigin_S19.Illbeats, UnitClass_S19.Juggernaut],
        origins: [UnitOrigin_S19.Illbeats],
        classes: [UnitClass_S19.Juggernaut],
        attackRange: 1
    },
    "贝蕾亚": {
        displayName: "贝蕾亚",
        englishId: "DA_Briar19",
        price: 3,
        traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Mosher],
        origins: [UnitOrigin_S19.IonicSpark],
        classes: [UnitClass_S19.Mosher],
        attackRange: 1
    },
    "德莱文": {
        displayName: "德莱文",
        englishId: "DA_Draven19",
        price: 3,
        traits: [UnitOrigin_S19.Illbeats, UnitClass_S19.Trickshot],
        origins: [UnitOrigin_S19.Illbeats],
        classes: [UnitClass_S19.Trickshot],
        attackRange: 4
    },
    "艾克": {
        displayName: "艾克",
        englishId: "DA_Ekko19",
        price: 3,
        traits: [UnitOrigin_S19.TrueDamage, UnitClass_S19.Juggernaut, UnitClass_S19.Prodigy],
        origins: [UnitOrigin_S19.TrueDamage],
        classes: [UnitClass_S19.Juggernaut, UnitClass_S19.Prodigy],
        attackRange: 1
    },
    "伊芙琳": {
        displayName: "伊芙琳",
        englishId: "DA_Evelynn19",
        price: 3,
        traits: [UnitOrigin_S19.KDA, UnitClass_S19.Renegade],
        origins: [UnitOrigin_S19.KDA],
        classes: [UnitClass_S19.Renegade],
        attackRange: 1
    },
    "加里奥": {
        displayName: "加里奥",
        englishId: "DA_Galio19",
        price: 3,
        traits: [UnitOrigin_S19.Jazz, UnitClass_S19.Frontman],
        origins: [UnitOrigin_S19.Jazz],
        classes: [UnitClass_S19.Frontman],
        attackRange: 1
    },
    "卡莎": {
        displayName: "卡莎",
        englishId: "DA_Kaisa19",
        price: 3,
        traits: [UnitOrigin_S19.KDA, UnitClass_S19.Trickshot],
        origins: [UnitOrigin_S19.KDA],
        classes: [UnitClass_S19.Trickshot],
        attackRange: 5
    },
    "奎桑提": {
        displayName: "奎桑提",
        englishId: "DA_KSante19",
        price: 3,
        traits: [UnitOrigin_S19.Heartsteel, UnitClass_S19.Bodyguard],
        origins: [UnitOrigin_S19.Heartsteel],
        classes: [UnitClass_S19.Bodyguard],
        attackRange: 1
    },
    "玛尔扎哈": {
        displayName: "玛尔扎哈",
        englishId: "DA_Malzahar19",
        price: 3,
        traits: [UnitOrigin_S19.MalzaharUniqueTrait, UnitClass_S19.Prodigy],
        origins: [UnitOrigin_S19.MalzaharUniqueTrait],
        classes: [UnitClass_S19.Prodigy],
        attackRange: 4
    },
    "赛娜": {
        displayName: "赛娜",
        englishId: "DA_Senna19",
        price: 3,
        traits: [UnitOrigin_S19.TrueDamage, UnitClass_S19.Hitmaker],
        origins: [UnitOrigin_S19.TrueDamage],
        classes: [UnitClass_S19.Hitmaker],
        attackRange: 4
    },
    "斯维因": {
        displayName: "斯维因",
        englishId: "DA_Swain19",
        price: 3,
        traits: [UnitOrigin_S19.DemonVision, UnitClass_S19.Arcanist, UnitClass_S19.Frontman],
        origins: [UnitOrigin_S19.DemonVision],
        classes: [UnitClass_S19.Arcanist, UnitClass_S19.Frontman],
        attackRange: 1
    },
    "辛德拉": {
        displayName: "辛德拉",
        englishId: "DA_Syndra19",
        price: 3,
        traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Choreographer],
        origins: [UnitOrigin_S19.OceanSong],
        classes: [UnitClass_S19.Choreographer],
        attackRange: 4
    },
    "提伯斯": {
        displayName: "提伯斯",
        englishId: "DA_Tibbers19",
        price: 3,
        traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Bodyguard],
        origins: [UnitOrigin_S19.IonicSpark],
        classes: [UnitClass_S19.Bodyguard],
        attackRange: 1
    },
    "佛耶戈": {
        displayName: "佛耶戈",
        englishId: "DA_Viego19",
        price: 3,
        traits: [UnitOrigin_S19.Pentakill, UnitClass_S19.Choreographer, UnitClass_S19.Mosher],
        origins: [UnitOrigin_S19.Pentakill],
        classes: [UnitClass_S19.Choreographer, UnitClass_S19.Mosher],
        attackRange: 1
    },

    // ====================================================================
    // 4 费棋子 (共 22 个)
    // ====================================================================
    "阿狸": {
        displayName: "阿狸",
        englishId: "DA_19_Ahri",
        price: 4,
        traits: [UnitOrigin_S19.KDA, UnitClass_S19.Choreographer],
        origins: [UnitOrigin_S19.KDA],
        classes: [UnitClass_S19.Choreographer],
        attackRange: 4
    },
    "阿利斯塔": {
        displayName: "阿利斯塔",
        englishId: "DA_Alistar19",
        price: 4,
        traits: [UnitOrigin_S19.AlistarUniqueTrait],
        origins: [UnitOrigin_S19.AlistarUniqueTrait],
        classes: [],
        attackRange: 1
    },
    "拉露恩": {
        displayName: "拉露恩",
        englishId: "DA_Alune19",
        price: 4,
        traits: [UnitOrigin_S19.Heartsteel, UnitClass_S19.Manager, UnitClass_S19.Prodigy],
        origins: [UnitOrigin_S19.Heartsteel],
        classes: [UnitClass_S19.Manager, UnitClass_S19.Prodigy],
        attackRange: 4
    },
    "阿萝拉": {
        displayName: "阿萝拉",
        englishId: "DA_Aurora19",
        price: 4,
        traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Renegade],
        origins: [UnitOrigin_S19.IonicSpark],
        classes: [UnitClass_S19.Renegade],
        attackRange: 4
    },
    "盖伦": {
        displayName: "盖伦",
        englishId: "DA_Garen19",
        price: 4,
        traits: [UnitOrigin_S19.GarenUniqueTrait, UnitClass_S19.Choreographer],
        origins: [UnitOrigin_S19.GarenUniqueTrait],
        classes: [UnitClass_S19.Choreographer],
        attackRange: 1
    },
    "格雷福斯": {
        displayName: "格雷福斯",
        englishId: "DA_Graves19",
        price: 4,
        traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Renegade],
        origins: [UnitOrigin_S19.OceanSong],
        classes: [UnitClass_S19.Renegade],
        attackRange: 2
    },
    "烬": {
        displayName: "烬",
        englishId: "DA_Jhin19",
        price: 4,
        traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Encore],
        origins: [UnitOrigin_S19.Virtuosos],
        classes: [UnitClass_S19.Encore],
        attackRange: 5
    },
    "金克丝": {
        displayName: "金克丝",
        englishId: "DA_Jinx19",
        price: 4,
        traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Hitmaker],
        origins: [UnitOrigin_S19.IonicSpark],
        classes: [UnitClass_S19.Hitmaker],
        attackRange: 4
    },
    "凯尔": {
        displayName: "凯尔",
        englishId: "DA_Kayle19",
        price: 4,
        traits: [UnitOrigin_S19.Pentakill, UnitClass_S19.Swiftstriker],
        origins: [UnitOrigin_S19.Pentakill],
        classes: [UnitClass_S19.Swiftstriker],
        attackRange: 4
    },
    "蕾欧娜": {
        displayName: "蕾欧娜",
        englishId: "DA_Leona19",
        price: 4,
        traits: [UnitOrigin_S19.KDA, UnitClass_S19.Bodyguard, UnitClass_S19.Manager],
        origins: [UnitOrigin_S19.KDA],
        classes: [UnitClass_S19.Bodyguard, UnitClass_S19.Manager],
        attackRange: 1
    },
    "洛克": {
        displayName: "洛克",
        englishId: "DA_Locke19",
        price: 4,
        traits: [UnitOrigin_S19.DemonVision, UnitClass_S19.Swiftstriker],
        origins: [UnitOrigin_S19.DemonVision],
        classes: [UnitClass_S19.Swiftstriker],
        attackRange: 1
    },
    "梅尔": {
        displayName: "梅尔",
        englishId: "DA_Mel19",
        price: 4,
        traits: [UnitOrigin_S19.RnB, UnitClass_S19.Arcanist],
        origins: [UnitOrigin_S19.RnB],
        classes: [UnitClass_S19.Arcanist],
        attackRange: 4
    },
    "希瓦娜": {
        displayName: "希瓦娜",
        englishId: "DA_Shyvana19",
        price: 4,
        traits: [UnitOrigin_S19.IonicSpark, UnitClass_S19.Frontman],
        origins: [UnitOrigin_S19.IonicSpark],
        classes: [UnitClass_S19.Frontman],
        attackRange: 1
    },
    "锤石": {
        displayName: "锤石",
        englishId: "DA_Thresh19",
        price: 4,
        traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Frontman],
        origins: [UnitOrigin_S19.Virtuosos],
        classes: [UnitClass_S19.Frontman],
        attackRange: 1
    },
    "薇恩": {
        displayName: "薇恩",
        englishId: "DA_Vayne19",
        price: 4,
        traits: [UnitOrigin_S19.DemonVision, UnitClass_S19.Trickshot],
        origins: [UnitOrigin_S19.DemonVision],
        classes: [UnitClass_S19.Trickshot],
        attackRange: 5
    },
    "孙悟空": {
        displayName: "孙悟空",
        englishId: "DA_Wukong19",
        price: 4,
        traits: [UnitOrigin_S19.Heavenscale],
        origins: [UnitOrigin_S19.Heavenscale],
        classes: [],
        attackRange: 1
    },
    "霞": {
        displayName: "霞",
        englishId: "DA_Xayah19",
        price: 4,
        traits: [UnitOrigin_S19.Heavenscale, UnitClass_S19.Hitmaker],
        origins: [UnitOrigin_S19.Heavenscale],
        classes: [UnitClass_S19.Hitmaker],
        attackRange: 4
    },
    "亚索": {
        displayName: "亚索",
        englishId: "DA_Yasuo19",
        price: 4,
        traits: [UnitOrigin_S19.TrueDamage, UnitClass_S19.Mosher],
        origins: [UnitOrigin_S19.TrueDamage],
        classes: [UnitClass_S19.Mosher],
        attackRange: 1
    },
    "永恩": {
        displayName: "永恩",
        englishId: "DA_Yone19",
        price: 4,
        traits: [UnitOrigin_S19.Heartsteel, UnitClass_S19.Mosher],
        origins: [UnitOrigin_S19.Heartsteel],
        classes: [UnitClass_S19.Mosher],
        attackRange: 1
    },
    "约里克": {
        displayName: "约里克",
        englishId: "DA_Yorick19",
        price: 4,
        traits: [UnitOrigin_S19.Pentakill, UnitClass_S19.Juggernaut],
        origins: [UnitOrigin_S19.Pentakill],
        classes: [UnitClass_S19.Juggernaut],
        attackRange: 1
    },
    "悠米": {
        displayName: "悠米",
        englishId: "DA_Yuumi19",
        price: 4,
        traits: [UnitOrigin_S19.Illbeats, UnitClass_S19.Encore],
        origins: [UnitOrigin_S19.Illbeats],
        classes: [UnitClass_S19.Encore],
        attackRange: 4
    },
    "扎克": {
        displayName: "扎克",
        englishId: "DA_Zac19",
        price: 4,
        traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Juggernaut],
        origins: [UnitOrigin_S19.OceanSong],
        classes: [UnitClass_S19.Juggernaut],
        attackRange: 1
    },

    // ====================================================================
    // 5 费棋子 (共 19 个)
    // ====================================================================
    "阿卡丽": {
        displayName: "阿卡丽",
        englishId: "DA_AkaliKDA19",
        price: 5,
        traits: [UnitOrigin_S19.KDA],
        origins: [UnitOrigin_S19.KDA],
        classes: [],
        attackRange: 1
    },
    "真实伤害阿卡丽": {
        displayName: "真实伤害阿卡丽",
        englishId: "DA_Akali_TrueDamage19",
        price: 5,
        traits: [UnitOrigin_S19.TrueDamage, UnitOrigin_S19.AkaliTrueDamageUniqueTrait],
        origins: [UnitOrigin_S19.TrueDamage, UnitOrigin_S19.AkaliTrueDamageUniqueTrait],
        classes: [],
        attackRange: 1
    },
    "厄斐琉斯": {
        displayName: "厄斐琉斯",
        englishId: "DA_Aphelios19",
        price: 5,
        traits: [UnitOrigin_S19.Heartsteel],
        origins: [UnitOrigin_S19.Heartsteel],
        classes: [],
        attackRange: 5
    },
    "蒙多医生": {
        displayName: "蒙多医生",
        englishId: "DA_DrMundo19",
        price: 5,
        traits: [UnitOrigin_S19.DrMundoUniqueTrait, UnitClass_S19.Manager],
        origins: [UnitOrigin_S19.DrMundoUniqueTrait],
        classes: [UnitClass_S19.Manager],
        attackRange: 1
    },
    "格温": {
        displayName: "格温",
        englishId: "DA_Gwen19",
        price: 5,
        traits: [UnitOrigin_S19.IonicSpark, UnitOrigin_S19.GwenUniqueTrait],
        origins: [UnitOrigin_S19.IonicSpark, UnitOrigin_S19.GwenUniqueTrait],
        classes: [],
        attackRange: 2
    },
    "迦娜": {
        displayName: "迦娜",
        englishId: "DA_Janna19",
        price: 5,
        traits: [UnitOrigin_S19.JannaUniqueTrait, UnitOrigin_S19.Heavenscale, UnitClass_S19.Prodigy],
        origins: [UnitOrigin_S19.JannaUniqueTrait, UnitOrigin_S19.Heavenscale],
        classes: [UnitClass_S19.Prodigy],
        attackRange: 4
    },
    "李青": {
        displayName: "李青",
        englishId: "DA_LeeSin19",
        price: 5,
        traits: [UnitOrigin_S19.Heavenscale],
        origins: [UnitOrigin_S19.Heavenscale],
        classes: [],
        attackRange: 1
    },
    "厄运小姐": {
        displayName: "厄运小姐",
        englishId: "DA_MissFortune19",
        price: 5,
        traits: [UnitOrigin_S19.MissFortuneUniqueTrait, UnitClass_S19.Hitmaker],
        origins: [UnitOrigin_S19.MissFortuneUniqueTrait],
        classes: [UnitClass_S19.Hitmaker],
        attackRange: 4
    },
    "莫德凯撒": {
        displayName: "莫德凯撒",
        englishId: "DA_Mordekaiser19",
        price: 5,
        traits: [UnitOrigin_S19.Pentakill],
        origins: [UnitOrigin_S19.Pentakill],
        classes: [],
        attackRange: 1
    },
    "奈德丽": {
        displayName: "奈德丽",
        englishId: "DA_Nidalee19",
        price: 5,
        traits: [UnitOrigin_S19.NidaleeUniqueTrait, UnitClass_S19.Choreographer],
        origins: [UnitOrigin_S19.NidaleeUniqueTrait],
        classes: [UnitClass_S19.Choreographer],
        attackRange: 6
    },
    "努努和威朗普": {
        displayName: "努努和威朗普",
        englishId: "DA_Nunu19",
        price: 5,
        traits: [UnitOrigin_S19.NunuUniqueTrait, UnitClass_S19.Frontman],
        origins: [UnitOrigin_S19.NunuUniqueTrait],
        classes: [UnitClass_S19.Frontman],
        attackRange: 1
    },
    "派克": {
        displayName: "派克",
        englishId: "DA_Pyke19",
        price: 5,
        traits: [UnitOrigin_S19.DemonVision, UnitClass_S19.Renegade],
        origins: [UnitOrigin_S19.DemonVision],
        classes: [UnitClass_S19.Renegade],
        attackRange: 1
    },
    "芮尔": {
        displayName: "芮尔",
        englishId: "DA_Rell19",
        price: 5,
        traits: [UnitOrigin_S19.RnB, UnitOrigin_S19.RellUniqueTrait],
        origins: [UnitOrigin_S19.RnB, UnitOrigin_S19.RellUniqueTrait],
        classes: [],
        attackRange: 1
    },
    "塔莉垭": {
        displayName: "塔莉垭",
        englishId: "DA_Taliyah19",
        price: 5,
        traits: [UnitOrigin_S19.OceanSong, UnitClass_S19.Encore],
        origins: [UnitOrigin_S19.OceanSong],
        classes: [UnitClass_S19.Encore],
        attackRange: 4
    },
    "提莫": {
        displayName: "提莫",
        englishId: "DA_Teemo19",
        price: 5,
        traits: [UnitOrigin_S19.GlitterBomb, UnitOrigin_S19.TeemoUniqueTrait],
        origins: [UnitOrigin_S19.GlitterBomb, UnitOrigin_S19.TeemoUniqueTrait],
        classes: [],
        attackRange: 4
    },
    "崔斯特": {
        displayName: "崔斯特",
        englishId: "DA_TwistedFate19",
        price: 5,
        traits: [UnitOrigin_S19.TwistedFateUniqueTrait, UnitClass_S19.Trickshot],
        origins: [UnitOrigin_S19.TwistedFateUniqueTrait],
        classes: [UnitClass_S19.Trickshot],
        attackRange: 4
    },
    "蔚": {
        displayName: "蔚",
        englishId: "DA_Vi19",
        price: 5,
        traits: [UnitOrigin_S19.EDM, UnitClass_S19.Juggernaut],
        origins: [UnitOrigin_S19.EDM],
        classes: [UnitClass_S19.Juggernaut],
        attackRange: 1
    },
    "弗拉基米尔": {
        displayName: "弗拉基米尔",
        englishId: "DA_Vladimir19",
        price: 5,
        traits: [UnitOrigin_S19.Virtuosos, UnitClass_S19.Arcanist],
        origins: [UnitOrigin_S19.Virtuosos],
        classes: [UnitClass_S19.Arcanist],
        attackRange: 2
    },
    "泽丽": {
        displayName: "泽丽",
        englishId: "DA_Zeri19",
        price: 5,
        traits: [UnitOrigin_S19.ZeriUniqueTrait, UnitClass_S19.Swiftstriker],
        origins: [UnitOrigin_S19.ZeriUniqueTrait],
        classes: [UnitClass_S19.Swiftstriker],
        attackRange: 4
    },

    // ====================================================================
    // 7 费棋子 (共 4 个)
    // ====================================================================
    "纳什男爵": {
        displayName: "纳什男爵",
        englishId: "DA_BaronNashor19",
        price: 7,
        traits: [UnitOrigin_S19.BaronNashorUniqueTrait],
        origins: [UnitOrigin_S19.BaronNashorUniqueTrait],
        classes: [],
        attackRange: 2
    },
    "洛": {
        displayName: "洛",
        englishId: "DA_Rakan19",
        price: 7,
        traits: [UnitOrigin_S19.RakanUniqueTrait, UnitClass_S19.Choreographer],
        origins: [UnitOrigin_S19.RakanUniqueTrait],
        classes: [UnitClass_S19.Choreographer],
        attackRange: 2
    },
    "史密奇": {
        displayName: "史密奇",
        englishId: "DA_Smeech19",
        price: 7,
        traits: [UnitOrigin_S19.Jazz, UnitClass_S19.Mosher],
        origins: [UnitOrigin_S19.Jazz],
        classes: [UnitClass_S19.Mosher],
        attackRange: 1
    },
    "娑娜": {
        displayName: "娑娜",
        englishId: "DA_Sona19",
        price: 7,
        traits: [UnitOrigin_S19.SonaUniqueTrait, UnitClass_S19.Collab],
        origins: [UnitOrigin_S19.SonaUniqueTrait],
        classes: [UnitClass_S19.Collab],
        attackRange: 10
    },
} satisfies Record<string, TFTUnit>;
// </generated:S19-chess>
