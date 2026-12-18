import cv from "@techstark/opencv-js";
import { HUD_TEXT_OFFSETS } from "../../TFTProtocolS18.ts";

type Templates = ReadonlyMap<string, cv.Mat>;
export type HudField = "coin" | "level";

// 与阶段识别一样用灰度归一化相关系数。底栏字距固定，按标记定位每一位，
// 不拼接零散的高分数字，避免把没匹配全的 51 金币当成 1 金币。
const MIN_SCORE = 0.86;
const DIGIT_WIDTH = 9;
const XP_WIDTH = 6;

function findMark(gray: cv.Mat, mark: cv.Mat | undefined): number | null {
    if (!mark || mark.cols > gray.cols || mark.rows > gray.rows) return null;
    const result = new cv.Mat();
    const mask = new cv.Mat();
    try {
        cv.matchTemplate(gray, mark, result, cv.TM_CCOEFF_NORMED);
        const { maxLoc, maxVal } = cv.minMaxLoc(result, mask);
        return maxVal >= MIN_SCORE ? maxLoc.x : null;
    } finally {
        result.delete();
        mask.delete();
    }
}

/** 新旧常规与发条鸟布局共用。找不到标记时仍按当前布局做 OCR。 */
export function locateHud(gray: cv.Mat, field: HudField, templates: Templates) {
    const x = findMark(gray, templates.get(field));
    const { oldClockwork, current, oldNormal } = HUD_TEXT_OFFSETS;
    const shift = x === null ? current : x >= oldNormal ? oldNormal : x >= current ? current : oldClockwork;
    const width = gray.cols - oldNormal;
    // 金币沿用原来的 31px OCR 窗口，跳过左边为定位额外截取的 16px。
    const inset = field === "coin" ? 16 : 0;
    const crop = new cv.Rect(shift + inset, 0, width - inset, gray.rows);
    if (x === null) return { crop, anchor: null };

    // "级" 在第 11 列，10 级右移一个字；金币图标在第 12 列，每多一位左移半个字。
    const localX = x - shift;
    const step = field === "coin" ? -DIGIT_WIDTH / 2 : DIGIT_WIDTH;
    const start = field === "coin" ? 12 : 11;
    const count = 1 + Math.round((localX - start) / step);
    if (count < 1 || count > (field === "coin" ? 3 : 2) || Math.abs(localX - start - (count - 1) * step) > 1.5) {
        return { crop, anchor: null };
    }
    return { crop, anchor: { x, count } };
}

/** 从原始灰度图读取一整串等宽数字。经验值十位允许空白，但有笔画却认不出时整串作废。 */
function readNumber(gray: cv.Mat, templates: Templates, x: number, y: number, count: number, xp = false): string | null {
    const width = xp ? XP_WIDTH : DIGIT_WIDTH;
    const height = xp ? 10 : 13;
    if (x < 0 || x + count * width > gray.cols || y + height > gray.rows) return null;

    let text = "";
    const result = new cv.Mat();
    try {
        for (let i = 0; i < count; i++) {
            const cell = gray.roi(new cv.Rect(x + i * width, y, width, height));
            try {
                let best = MIN_SCORE;
                let digit = "";
                for (let d = 0; d <= 9; d++) {
                    const template = templates.get((xp ? "xp" : "") + d);
                    if (!template || template.cols !== width || template.rows !== height) continue;
                    cv.matchTemplate(cell, template, result, cv.TM_CCOEFF_NORMED);
                    const score = result.data32F[0];
                    if (score > best) {
                        best = score;
                        digit = String(d);
                    }
                }
                if (!digit) return null;
                text += digit;
            } finally {
                cell.delete();
            }
        }
        return text.length > 1 && text.startsWith("0") ? null : text;
    } finally {
        result.delete();
    }
}

type Anchor = NonNullable<ReturnType<typeof locateHud>["anchor"]>;

export function matchCoinCount(gray: cv.Mat, templates: Templates, { x, count }: Anchor): number | null {
    const digits = readNumber(gray, templates, x + 15, 2, count);
    return digits === null ? null : Number(digits);
}

export function matchLevelInfo(gray: cv.Mat, templates: Templates, { x, count }: Anchor) {
    const level = readNumber(gray, templates, x - 1 - count * DIGIT_WIDTH, 2, count);
    if (!level || Number(level) < 1 || Number(level) > 10) return null;

    // 经验右对齐，末位固定；斜杠的位置区分一位和两位分母。只在经验区域找，避开“级”的斜笔画。
    const end = x - (count - 1) * DIGIT_WIDTH + 96;
    if (end > gray.cols) return null;
    const area = gray.roi(new cv.Rect(end - 27, 3, 27, 10));
    try {
        const slash = findMark(area, templates.get("slash"));
        if (slash !== 13 && slash !== 19) return null;
        const total = readNumber(area, templates, slash + 2, 0, slash === 13 ? 2 : 1, true);
        const tens = area.roi(new cv.Rect(slash - 13, 0, XP_WIDTH, 10));
        const mask = new cv.Mat();
        let hasTens: boolean;
        try {
            hasTens = cv.minMaxLoc(tens, mask).maxVal > 75;
        } finally {
            mask.delete();
            tens.delete();
        }
        const n = hasTens ? 2 : 1;
        const current = readNumber(area, templates, slash - 1 - n * XP_WIDTH, 0, n, true);
        if (current === null || total === null || Number(current) >= Number(total)) return null;
        return { level: Number(level), currentXp: Number(current), totalXp: Number(total) };
    } finally {
        area.delete();
    }
}
