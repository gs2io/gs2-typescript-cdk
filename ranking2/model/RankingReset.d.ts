import { RankingResetOptions } from "./options/RankingResetOptions";
import { RankingResetRankingType } from "./enums/RankingResetRankingType";
export default class RankingReset {
    private readonly rankingType;
    private readonly rankingName;
    private readonly season;
    private readonly resetAt;
    private readonly generation;
    private readonly cleanedGeneration;
    constructor(rankingType: RankingResetRankingType, rankingName: string, season: number, resetAt: number, generation: number, cleanedGeneration: number, options?: RankingResetOptions | null);
    properties(): {
        [name: string]: any;
    };
}
