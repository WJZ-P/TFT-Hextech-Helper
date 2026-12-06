/**
 * 腾讯官方资料站阵容 → 我们的阵容格式（LineupConfig），S19 起使用
 *
 * 数据来源（官方资料站"阵容推荐"，由官方合作作者维护）：
 *   https://game.gtimg.cn/images/lol/act/tftzlkauto/json/lineupJson/s19/6/lineup_detail_total.json
 *   OP.GG 对脚本请求返回 403，老的抓包转换流程（convert-opgg-rsc-lineup.cjs）需要手工抓包，所以改用官方数据。
 *
 * 每套阵容的 detail（JSON 字符串，里面可能带真实换行）里用到的字段：
 *   - line_name：如"【爵士95】3爵士乐3迅击鼓手2电子舞曲"，取【】里的部分作为阵容名
 *   - y21_early_heros / y21_metaphase_heros / hero_location：前期 / 中期 / 成型阵容，
 *     对应的人口是 needLevel_early / needLevel_middle / needLevel
 *   - 每个棋子：hero_id（资源名）、location（"行,列"，第 1 行是前排）、numStar（3 表示要追三星）、
 *     is_carry_hero（主 C）、equipment_id（装备资源名，逗号分隔）；chess_type 为 pet 的是召唤物，丢弃
 *
 * 转换规则（输出格式与 convert-opgg-rsc-lineup.cjs 一致）：
 *   - 棋子名：按资源名查 public/TFTInfo/<赛季>/chess.ts，同名棋子按 generate_s19_chess_data.cjs 的改名表处理
 *   - 站位："行,列" → R{行}_C{列}（R1 是前排）
 *   - isCore：主 C，或者带装备的棋子
 *   - starTarget：标了三星的为 3；核心棋子和 3 费及以下的为 2（7 费为 1）；其余为 1
 *   - stages：4 级到成型人口每一级都有。官方只给前期 / 中期 / 成型三档，中间的人口由相邻两档推算（见 deriveUnits）；
 *     成型人口不到 8 时，level8（必填）用成型阵容
 *   - 羁绊：按棋子表统计人数，style 为激活到第几档（0 表示没激活）
 *   - 原始数据去掉作者信息后保存到 public/resources/assets/阵容搭配/<赛季>/lineup_detail_total.json
 *
 * 用法（在项目根目录）：
 *   node scripts/convert-tencent-lineup.cjs          # 下载并转换 S19
 *   node scripts/convert-tencent-lineup.cjs --local  # 不下载，用已保存的原始数据重新转换
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const https = require('https');
const crypto = require('crypto');

const SEASON = 'S19';
const ROOT = path.resolve(__dirname, '..');
const SOURCE_URL = `https://game.gtimg.cn/images/lol/act/tftzlkauto/json/lineupJson/${SEASON.toLowerCase()}/6/lineup_detail_total.json`;
const RAW_FILE = path.join(ROOT, 'public/resources/assets/阵容搭配', SEASON, 'lineup_detail_total.json');
const OUTPUT_DIR = path.join(ROOT, 'public/lineups', SEASON);

/** 同名棋子的改名表，与 generate_s19_chess_data.cjs 的 RENAMED_UNITS 保持一致 */
const RENAMED_UNITS = {
    DA_Akali_TrueDamage19: '真实伤害阿卡丽',
};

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
            res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
        });
        req.on('error', reject);
        req.setTimeout(30000, () => req.destroy(new Error(`timeout: ${url}`)));
    });
}

/** 读取 public/TFTInfo/<season>/xxx.ts 里导出的原始数组 */
function loadRawData(name) {
    const file = path.join(ROOT, 'public/TFTInfo', SEASON, `${name}.ts`);
    const code = fs.readFileSync(file, 'utf8').replace(/export const\s+\w+\s*=\s*/, 'module.exports = ');
    const context = { module: { exports: {} } };
    new vm.Script(code, { filename: file }).runInNewContext(context);
    return context.module.exports;
}

/** 后端数据表（chess.ts / equip.ts）里某个常量的全部 key */
function loadTableKeys(file, constName) {
    const text = fs.readFileSync(path.join(ROOT, 'src-backend/TFTInfo', file), 'utf8');
    const start = text.indexOf(`export const ${constName}`);
    if (start < 0) throw new Error(`${file} 中没有 ${constName}`);
    const end = text.indexOf('satisfies', start);
    return new Set([...text.slice(start, end).matchAll(/^\s*"([^"]+)":\s*\{/gm)].map(m => m[1]));
}

/**
 * 推算官方没给的某个人口的阵容
 * @description 有更低人口的阵容时：保留它的棋子，再从更高人口的阵容里补，先补便宜的（前期更容易拿到）；
 *              没有更低人口的阵容时：从更高人口的阵容里去掉棋子，先去掉贵的，同费用先去掉非核心的。
 *              站位以更高人口的阵容为准；只在更低人口阵容里的棋子保留原站位，被占了就挪到同一排最近的空位
 * @param level 目标人口
 * @param lowerUnits 更低人口的阵容（没有时为 undefined）
 * @param higherUnits 更高人口的阵容
 */
function deriveUnits(level, lowerUnits, higherUnits, coreIds, chessByKey) {
    const price = hero => Number(chessByKey.get(hero.hero_id).price);
    const core = hero => (coreIds.has(hero.hero_id) ? 1 : 0);

    if (!lowerUnits) {
        const dropOrder = [...higherUnits].sort((a, b) => price(b) - price(a) || core(a) - core(b));
        const dropped = new Set(dropOrder.slice(0, Math.max(0, higherUnits.length - level)));
        return higherUnits.filter(hero => !dropped.has(hero));
    }

    const higherById = new Map(higherUnits.map(hero => [hero.hero_id, hero]));
    const kept = lowerUnits.slice(0, level);
    const keptIds = new Set(kept.map(hero => hero.hero_id));
    const added = higherUnits
        .filter(hero => !keptIds.has(hero.hero_id))
        .sort((a, b) => price(a) - price(b) || core(b) - core(a))
        .slice(0, Math.max(0, level - kept.length));

    // 更高人口阵容里有的棋子用那边的站位
    const result = [...kept.map(hero => higherById.get(hero.hero_id) ?? hero), ...added];
    const taken = new Set();
    const placed = [];
    for (const hero of [...result.filter(h => higherById.has(h.hero_id)), ...result.filter(h => !higherById.has(h.hero_id))]) {
        let location = hero.location;
        if (taken.has(location)) {
            const [row, column] = location.split(',').map(Number);
            const free = [1, 2, 3, 4, 5, 6, 7]
                .filter(c => !taken.has(`${row},${c}`))
                .sort((a, b) => Math.abs(a - column) - Math.abs(b - column))[0];
            if (free) location = `${row},${free}`;
        }
        taken.add(location);
        placed.push({ ...hero, location });
    }
    return placed;
}

async function main() {
    const num = SEASON.replace(/^S/, '');

    // 1. 原始数据：下载后去掉作者信息再保存
    let lineups;
    if (process.argv.includes('--local')) {
        lineups = JSON.parse(fs.readFileSync(RAW_FILE, 'utf8')).lineup_list;
    } else {
        lineups = JSON.parse(await download(SOURCE_URL)).lineup_list.map(({ lineupauthor_data, author, ...rest }) => rest);
        fs.mkdirSync(path.dirname(RAW_FILE), { recursive: true });
        fs.writeFileSync(RAW_FILE, JSON.stringify({ source: SOURCE_URL, lineup_list: lineups }, null, 1), 'utf8');
    }

    // 2. 名字表
    const chessKeys = loadTableKeys('chess.ts', `_TFT_${num}_CHESS_DATA`);
    const equipKeys = loadTableKeys('equip.ts', `_TFT_${num}_EQUIP_DATA`);
    const chessByKey = new Map(loadRawData('chess').map(c => [c.hero_EN_name, c]));
    const equipNameByKey = new Map(loadRawData('equip').map(e => [e.englishName, e.name]));
    const traits = [...loadRawData('race'), ...loadRawData('job')];
    const traitByName = new Map(traits.map(t => [t.name, {
        id: t.characterid,
        levels: Object.keys(t.level || {}).map(Number).filter(n => n > 0).sort((a, b) => a - b),
    }]));

    const warnings = new Set();
    const championName = heroId => {
        const chess = chessByKey.get(heroId);
        const name = RENAMED_UNITS[heroId] ?? chess?.displayName;
        if (name && chessKeys.has(name)) return name;
        warnings.add(`未知或不可购买的棋子（已丢弃）: ${heroId}`);
        return null;
    };
    const equipName = key => {
        const name = equipNameByKey.get(key);
        if (name && equipKeys.has(name)) return name;
        warnings.add(`未知装备（已丢弃）: ${key}`);
        return null;
    };

    const computeTraits = heroIds => {
        const counts = new Map();
        for (const heroId of new Set(heroIds)) {
            const chess = chessByKey.get(heroId);
            for (const name of `${chess.races},${chess.jobs}`.split(',').map(s => s.trim()).filter(Boolean)) {
                counts.set(name, (counts.get(name) || 0) + 1);
            }
        }
        return [...counts].map(([name, numUnits]) => {
            const trait = traitByName.get(name);
            return { key: trait.id, style: trait.levels.filter(level => numUnits >= level).length, numUnits };
        }).sort((a, b) => b.style - a.style || b.numUnits - a.numUnits);
    };

    const positionOf = location => {
        const [row, column] = String(location || '').split(',').map(Number);
        return row >= 1 && row <= 4 && column >= 1 && column <= 7 ? `R${row}_C${column}` : undefined;
    };

    /** 一个阶段里的棋子（去掉召唤物和不认识的棋子） */
    const unitsOf = list => (Array.isArray(list) ? list : [])
        .filter(h => h.chess_type === 'hero' && championName(h.hero_id));
    const isCore = hero => !!hero.is_carry_hero || !!hero.equipment_id;

    // 3. 逐套转换
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    const usedNames = new Set();
    const written = [];
    for (const lineup of lineups) {
        // detail 是 JSON 字符串，说明文字里带真实换行
        const detail = JSON.parse(lineup.detail.replace(/[\u0000-\u001f]/g, ' '));
        const finalUnits = unitsOf(detail.hero_location);
        if (finalUnits.length === 0) {
            warnings.add(`阵容 ${lineup.id} 没有成型阵容，已跳过`);
            continue;
        }

        let name = (detail.line_name.match(/【(.+?)】/)?.[1] ?? detail.line_name).trim();
        if (usedNames.has(name)) name = `${name} ${lineup.id}`;
        usedNames.add(name);

        // 核心棋子以成型阵容为准，前中期的同一个棋子沿用
        const coreIds = new Set(finalUnits.filter(isCore).map(h => h.hero_id));
        const finalChampions = finalUnits.map(hero => {
            const price = Number(chessByKey.get(hero.hero_id).price);
            const items = String(hero.equipment_id || '').split(',').filter(Boolean).map(equipName).filter(Boolean);
            const core = coreIds.has(hero.hero_id);
            return {
                name: championName(hero.hero_id),
                isCore: core,
                items: items.length > 0 ? items : undefined,
                position: positionOf(hero.location),
                starTarget: Number(hero.numStar) === 3 ? 3 : price === 7 ? 1 : (core || price <= 3) ? 2 : 1,
            };
        });

        const toStage = (units, tips) => ({
            champions: units.map(hero => ({
                name: championName(hero.hero_id),
                isCore: coreIds.has(hero.hero_id),
                position: positionOf(hero.location),
            })),
            traits: computeTraits(units.map(h => h.hero_id)),
            ...(tips ? { tips } : {}),
        });

        // 官方给的三档：人口 → 棋子。人口相同时后面的覆盖前面的（成型阵容优先）
        const anchors = new Map();
        const addAnchor = (level, units, tips) => {
            if (units.length > 0) anchors.set(Math.min(10, Math.max(1, Number(level) || 8)), { units, tips });
        };
        addAnchor(detail.needLevel_early, unitsOf(detail.y21_early_heros), '前期过渡阵容');
        addAnchor(detail.needLevel_middle, unitsOf(detail.y21_metaphase_heros), '中期过渡阵容');
        addAnchor(detail.needLevel, finalUnits);
        const anchorLevels = [...anchors.keys()].sort((a, b) => a - b);
        const topLevel = anchorLevels[anchorLevels.length - 1];

        // 4 级到成型人口之间，官方没给的每一级都推算出来
        const stages = {};
        for (let level = 4; level <= topLevel; level++) {
            if (anchors.has(level)) {
                stages[`level${level}`] = toStage(anchors.get(level).units, anchors.get(level).tips);
                continue;
            }
            const lower = anchorLevels.filter(l => l < level).pop();
            const higher = anchorLevels.find(l => l > level);
            const units = deriveUnits(level, lower && anchors.get(lower).units, anchors.get(higher).units, coreIds, chessByKey);
            stages[`level${level}`] = toStage(units, lower
                ? `官方没有 ${level} 人口的阵容，由 ${lower} 人口和 ${higher} 人口的阵容推算`
                : `官方没有 ${level} 人口的阵容，由 ${higher} 人口的阵容推算`);
        }
        if (!stages.level8) stages.level8 = toStage(finalUnits);

        const file = `${name.replace(/[\\/:*?"<>|]/g, '_')}.json`;
        fs.writeFileSync(path.join(OUTPUT_DIR, file), JSON.stringify({
            id: crypto.createHash('md5').update(`tencent-${SEASON}-${lineup.id}`).digest('hex'),
            name,
            season: SEASON,
            finalComp: { champions: finalChampions, traits: computeTraits(finalUnits.map(h => h.hero_id)) },
            stages,
        }, null, 2), 'utf8');
        written.push(`${lineup.quality.padEnd(2)} ${name}（${finalChampions.length} 个棋子，${Object.keys(stages).map(k => k.replace('level', '')).join('/')} 级）`);
    }

    console.log(`阵容: ${written.length}/${lineups.length} 套 → ${path.relative(ROOT, OUTPUT_DIR)}`);
    written.forEach(line => console.log(`  ${line}`));
    [...warnings].forEach(w => console.log(`  ⚠ ${w}`));
}

main().catch(error => {
    console.error(error);
    process.exit(1);
});
