/** Node 24: node scripts/verify_hud_digits.mjs。用本地 F3 截图强制走模板，不启动游戏或 OCR。 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import cv from '@techstark/opencv-js';
import { coinRegion, levelRegion } from '../src-backend/TFTProtocolS18.ts';
import { locateHud, matchCoinCount, matchLevelInfo } from '../src-backend/tft/recognition/HudDigits.ts';

const root = fileURLToPath(new URL('../public/resources/', import.meta.url));
const dir = root + 'assets/images/hudDigit/';
const templates = new Map();
const cases = [
    ['tft_20261125_070807_111', '3级0/6', 0],
    ['tft_20261206_212342_106', null, null],
    ['tft_20261206_212346_156', '3级2/6', 3],
    ['tft_20261206_213106_296', '4级8/10', 55],
    ['tft_20261206_213229_056', null, null],
    ['tft_20261206_213235_488', null, null],
    ['基础战利品', '3级2/6', 3],
    ['连败', '5级2/18', 61],
    ['tft_20261218_105736_508', '5级2/20', null],
    ['tft_20261218_105740_912', '5级2/20', null],
    ['三星棋子', '4级0/10', 13],
    ['不同星级棋子', '4级2/10', 0],
    ['二星棋子', '3级0/6', 1],
    ['拿着成装锻造器', '5级4/20', 26],
    ['经典棋盘', '1级0/2', 4],
    ['经典结算界面', null, null],
    ...[1, 2, 9].map(n => ['装备锻造器格子' + n, '3级0/6', 5]),
    ['装备锻造器选择', null, null],
    ...[
        ['103349_967', '2级0/2', 3], ['103403_875', '2级0/2', 5],
        ['103408_569', '2级0/2', 4], ['103414_511', '2级0/2', 2],
        ['103416_981', '2级0/2', 1], ['103523_599', '3级0/6', 6],
        ['103557_810', '3级2/6', 11], ['103638_307', '3级4/6', 12],
        ['103644_023', '3级4/6', 17], ['103703_369', '4级2/10', 13],
        ['103749_278', '4级4/10', 24], ['103816_407', '4级6/10', 33],
        ['103956_217', '5级4/20', 48], ['104037_344', '5级6/20', 59],
        ['104040_296', '5级10/20', 55], ['104043_008', '5级14/20', 51],
        ['104044_928', '5级18/20', 47], ['104047_196', '6级2/36', 43],
    ].map(([time, ...expected]) => ['tft_20261218_' + time, ...expected]),
];

async function read(image, field) {
    const coin = field === 'coin';
    const { leftTop, rightBottom } = coin ? coinRegion : levelRegion;
    const width = rightBottom.x - leftTop.x, height = rightBottom.y - leftTop.y;
    const data = await sharp(image).extract({ left: leftTop.x, top: leftTop.y, width, height })
        .removeAlpha().raw().toBuffer();
    const gray = cv.matFromArray(height, width, cv.CV_8UC3, data);
    try {
        cv.cvtColor(gray, gray, cv.COLOR_RGB2GRAY);
        const { anchor } = locateHud(gray, field, templates);
        if (!anchor) return null;
        if (coin) return matchCoinCount(gray, templates, anchor);
        const info = matchLevelInfo(gray, templates, anchor);
        return info && `${info.level}级${info.currentXp}/${info.totalXp}`;
    } finally {
        gray.delete();
    }
}

if (!cv.Mat) await new Promise(resolve => cv.then(() => resolve()));
try {
    for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.png'))) {
        const { data, info } = await sharp(dir + file).grayscale().raw().toBuffer({ resolveWithObject: true });
        templates.set(file.slice(0, -4), cv.matFromArray(info.height, info.width, cv.CV_8UC1, data));
    }
    for (const [name, level, gold] of cases) {
        const image = root + 'debug/tft_window_snapshots/' + name + '.png';
        const actual = await Promise.all(['level', 'coin'].map(field => read(image, field)));
        assert.deepEqual(actual, [level, gold], name + ': ' + actual);
    }
    console.log(`模板验证通过：${cases.length} 张截图，包含遮挡、结算和 0 金币。`);
} finally {
    for (const mat of templates.values()) mat.delete();
}
