/**
 * 生成顶栏阶段数字的模板（"2-1" 里的数字），OCR 认不出阶段时用模板匹配兜底
 *
 * 来源：public/gamePhotos/S19/阶段数字/1-1.png ~ 1-8.png
 *   游戏原始像素的顶栏局部截图，每张是"小人图标 + 1-N"。大小、裁剪位置不要求一致，脚本自己找文字。
 *
 * 做法：
 *   1. 按颜色找出米色的文字像素（图标和数字同色），取像素最多的那几行作为文字所在的行
 *   2. 按列分组：图标（最宽）、"1"、"-"、数字 N
 *   3. 最右边那一组就是数字 N，四周留 1 像素的底色，转灰度保存
 *
 * 产出：public/resources/assets/images/stageDigit/{1..8}.png（约 8x12，"1" 是 6x12）
 *   目前只有 1~8：匹配 / 排位一个阶段最多 8 个回合。发条鸟会出现 9 和 10，没有样本，兜底读不了。
 *
 * 用法（在项目根目录）：node scripts/generate_stage_digit_templates.cjs
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const SOURCE_DIR = path.join(ROOT, 'public/gamePhotos/S19/阶段数字');
const OUTPUT_DIR = path.join(ROOT, 'public/resources/assets/images/stageDigit');
const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8];

/** 顶栏文字的米色：偏亮，红 > 绿 > 蓝 */
const isTextPixel = (r, g, b) => r > 140 && g > 125 && r - b > 25 && r - b < 110 && g > b;

async function cutDigit(file) {
    const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width, height } = info;
    const on = (x, y) => {
        const i = (y * width + x) * 3;
        return isTextPixel(data[i], data[i + 1], data[i + 2]);
    };

    // 文字所在的行：从文字像素最多的一行往上下扩展
    const rowCounts = Array.from({ length: height }, (_, y) => {
        let count = 0;
        for (let x = 0; x < width; x++) if (on(x, y)) count++;
        return count;
    });
    let top = rowCounts.indexOf(Math.max(...rowCounts));
    let bottom = top;
    while (top > 0 && rowCounts[top - 1] > 0) top--;
    while (bottom < height - 1 && rowCounts[bottom + 1] > 0) bottom++;

    // 按列分组，并量出每组的高度
    const groups = [];
    for (let x = 0; x < width; x++) {
        let y0 = -1, y1 = -1;
        for (let y = top; y <= bottom; y++) {
            if (on(x, y)) { if (y0 < 0) y0 = y; y1 = y; }
        }
        if (y0 < 0) continue;
        const last = groups[groups.length - 1];
        if (last && x - last.x1 <= 1) {
            last.x1 = x; last.y0 = Math.min(last.y0, y0); last.y1 = Math.max(last.y1, y1);
        } else {
            groups.push({ x0: x, x1: x, y0, y1 });
        }
    }

    // 高的几组是图标、"1"、数字 N（"-" 只有 1 像素高）；最右边的是数字 N
    const tall = groups.filter(g => g.y1 - g.y0 + 1 >= 8);
    if (tall.length !== 3) throw new Error(`${path.basename(file)}: 应该找到图标和两个数字，实际找到 ${tall.length} 组`);
    const digit = tall[2];
    return sharp(file)
        .extract({ left: digit.x0 - 1, top: digit.y0 - 1, width: digit.x1 - digit.x0 + 3, height: digit.y1 - digit.y0 + 3 })
        .grayscale()
        .png()
        .toBuffer();
}

async function main() {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    for (const digit of DIGITS) {
        const buffer = await cutDigit(path.join(SOURCE_DIR, `1-${digit}.png`));
        fs.writeFileSync(path.join(OUTPUT_DIR, `${digit}.png`), buffer);
        const meta = await sharp(buffer).metadata();
        console.log(`${digit}: ${meta.width}x${meta.height}`);
    }
    console.log(`${DIGITS.length} 个 → ${path.relative(ROOT, OUTPUT_DIR)}`);

    // 3-1 是最早可投降的回合。取设置页下方变暗的顶栏，只保留文字，排除两侧图标。
    // 本地 F3 截图不入库；缺少源图时仍可单独重新生成 1~8。
    const source = path.join(ROOT, 'public/resources/debug/tft_window_snapshots/tft_20261218_105736_508.png');
    if (fs.existsSync(source)) {
        const dir = path.join(OUTPUT_DIR, '../stageText');
        fs.mkdirSync(dir, { recursive: true });
        await sharp(source).extract({ left: 511, top: 5, width: 23, height: 14 })
            .removeAlpha().grayscale().png().toFile(path.join(dir, '3-1.png'));
        console.log('3-1 → ' + path.relative(ROOT, dir));
    }
}

main().catch(error => {
    console.error(error);
    process.exit(1);
});
