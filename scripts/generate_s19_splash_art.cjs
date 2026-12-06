/**
 * 生成 S19（棱彩音乐盛典）英雄原画（阵容页 hover 头像时展示）
 *
 * S19 只在虚幻客户端里，CommunityDragon 上没有它的解包原画（S18 用的 generate_s18_splash_art.cjs 走不通），
 * 腾讯的 tftstore 路径也没有。改用 Riot 官方的 Data Dragon：
 *   - 列表：https://ddragon.leagueoflegends.com/cdn/{版本}/data/zh_CN/tft-champion.json
 *     里面的 id 和腾讯棋子数据的 hero_EN_name 是同一套资源名（如 DA_19_Ahri）
 *   - 原画：https://ddragon.leagueoflegends.com/cdn/{版本}/img/tft-champion/{id}_Splash.png
 *     只有 256x152，比老赛季的 624x318 小，但比把 128x128 的头像放大清楚
 *
 * 产出：src/assets/splash/s19/{chessId}.webp（1~5 费和 7 费的英雄，保持原尺寸）
 *
 * 用法（在项目根目录）：node scripts/generate_s19_splash_art.cjs
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const https = require('https');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const CHESS_DATA_FILE = path.join(ROOT, 'public/TFTInfo/S19/chess.ts');
const OUTPUT_DIR = path.join(ROOT, 'src/assets/splash/s19');
const DDRAGON = 'https://ddragon.leagueoflegends.com';

function download(url) {
    return new Promise((resolve, reject) => {
        const req = https.get(url, res => {
            if (res.statusCode !== 200) {
                res.resume();
                reject(new Error(`HTTP ${res.statusCode}: ${url}`));
                return;
            }
            const chunks = [];
            res.on('data', c => chunks.push(c));
            res.on('end', () => resolve(Buffer.concat(chunks)));
        });
        req.on('error', reject);
        req.setTimeout(60000, () => req.destroy(new Error(`timeout: ${url}`)));
    });
}

function loadChessData() {
    const code = fs.readFileSync(CHESS_DATA_FILE, 'utf8').replace(/export const\s+\w+\s*=\s*/, 'module.exports = ');
    const context = { module: { exports: {} } };
    new vm.Script(code, { filename: CHESS_DATA_FILE }).runInNewContext(context);
    return context.module.exports;
}

async function main() {
    // 从新到旧找第一个带 S19 棋子的版本
    const versions = JSON.parse((await download(`${DDRAGON}/api/versions.json`)).toString('utf8'));
    const champions = loadChessData().filter(c => [1, 2, 3, 4, 5, 7].includes(Number(c.price)));
    let version = null;
    let splashById = null;
    for (const candidate of versions.slice(0, 5)) {
        const list = Object.values(JSON.parse((await download(`${DDRAGON}/cdn/${candidate}/data/zh_CN/tft-champion.json`)).toString('utf8')).data);
        const byId = new Map(list.map(c => [c.id, c.image.full]));
        if (champions.some(c => byId.has(c.hero_EN_name))) {
            version = candidate;
            splashById = byId;
            break;
        }
    }
    if (!version) throw new Error('Data Dragon 最近的版本里没有 S19 的棋子');
    console.log(`Data Dragon 版本: ${version}`);

    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    const failed = [];
    let saved = 0;
    for (const champion of champions) {
        try {
            const file = splashById.get(champion.hero_EN_name);
            if (!file) throw new Error(`Data Dragon 里没有 ${champion.hero_EN_name}`);
            const image = await download(`${DDRAGON}/cdn/${version}/img/tft-champion/${file}`);
            await sharp(image).webp({ quality: 90 }).toFile(path.join(OUTPUT_DIR, `${champion.chessId}.webp`));
            saved++;
        } catch (error) {
            failed.push(`${champion.displayName}(${champion.chessId}): ${error.message}`);
        }
    }

    console.log(`原画: ${saved}/${champions.length} 张 → ${path.relative(ROOT, OUTPUT_DIR)}`);
    failed.forEach(f => console.log(`  ✘ ${f}`));
}

main().catch(error => {
    console.error(error);
    process.exit(1);
});
