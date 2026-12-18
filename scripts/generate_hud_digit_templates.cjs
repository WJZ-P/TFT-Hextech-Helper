/**
 * node scripts/generate_hud_digit_templates.cjs
 * 从本地 F3 截图提取 1280x720 原始像素。截图目录不入库，生成的模板随项目分发。
 * 等级、金币使用同一套 9px 字距的数字；经验使用 6px 小字，5、7 取自同字号的商店概率。
 */
const path = require('node:path');
const fs = require('node:fs');
const sharp = require('sharp');

const root = path.resolve(__dirname, '../public/resources');
const source = path.join(root, 'debug/tft_window_snapshots');
const output = path.join(root, 'assets/images/hudDigit');

// [文件名, 左边界]。数字的上下各保留一行背景，横向按字距切，避免相邻笔画混进模板。
const digits = [
    ['tft_20261125_070807_111', 681], // 0
    ['tft_20261218_103557_810', 633], // 11
    ['tft_20261218_103638_307', 642], // 12
    ['tft_20261218_103816_407', 633], // 33
    ['tft_20261218_103956_217', 633], // 48
    ['tft_20261218_104040_296', 633], // 55
    ['tft_20261218_103523_599', 637], // 6
    ['tft_20261218_103644_023', 642], // 17
    ['tft_20261218_103956_217', 642], // 48
    ['tft_20261218_104037_344', 642], // 59
];

async function main() {
    fs.mkdirSync(output, { recursive: true });
    const cut = async (name, file, left, top, width, height) => {
        const image = sharp(path.join(source, file + '.png'));
        const meta = await image.metadata();
        if (meta.width !== 1280 || meta.height !== 720) throw new Error(file + ': 需要 1280x720 截图');
        await image.extract({ left, top, width, height }).removeAlpha().grayscale().png()
            .toFile(path.join(output, name + '.png'));
    };
    for (const [digit, [file, x]] of digits.entries()) await cut(String(digit), file, x, 593, 9, 13);

    // 定位标记：发条鸟两版 HUD 水平差 24px，金币图标还会随位数一起移动。
    await cut('level', digits[1][0], 195, 590, 14, 16);
    await cut('coin', digits[1][0], 618, 593, 12, 11);

    const xp = (digit, file, x) => cut('xp' + digit, file, x, 592, 6, 10);
    await xp(0, digits[4][0], 285); // 4/20
    await xp(1, 'tft_20261218_104044_928', 264); // 18/20
    await xp(2, digits[1][0], 276); // 2/6
    await xp(3, 'tft_20261218_104047_196', 279); // 2/36
    await xp(4, digits[4][0], 270);
    await xp(5, digits[1][0], 379); // 25%
    await xp(6, digits[1][0], 285);
    await xp(7, digits[1][0], 333); // 75%
    await xp(8, 'tft_20261218_104044_928', 270);
    await cut('slash', digits[4][0], 277, 592, 3, 10);
    console.log('等级、经验、金币模板已生成：' + output);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
