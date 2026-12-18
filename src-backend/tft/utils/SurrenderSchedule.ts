/** 设置页、持久化和实际触发使用同一条规则。旧配置 2-7 必须整体迁移到 3-1，而非 3-7。 */
export const EARLIEST_SURRENDER = { stage: 3, round: 1 };

export function clampSurrenderRound(stage: number, round: number) {
    if (!Number.isFinite(stage) || stage < EARLIEST_SURRENDER.stage) return { ...EARLIEST_SURRENDER };
    return {
        stage: Math.min(7, Math.floor(stage)),
        round: Math.max(1, Math.min(7, Math.floor(round) || 1)),
    };
}
