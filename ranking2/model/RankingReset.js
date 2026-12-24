"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class RankingReset {
    constructor(rankingType, rankingName, season, resetAt, generation, cleanedGeneration, options = null) {
        this.rankingType = rankingType;
        this.rankingName = rankingName;
        this.season = season;
        this.resetAt = resetAt;
        this.generation = generation;
        this.cleanedGeneration = cleanedGeneration;
    }
    properties() {
        let properties = {};
        if (this.rankingType != null) {
            properties["rankingType"] = this.rankingType;
        }
        if (this.rankingName != null) {
            properties["rankingName"] = this.rankingName;
        }
        if (this.season != null) {
            properties["season"] = this.season;
        }
        if (this.resetAt != null) {
            properties["resetAt"] = this.resetAt;
        }
        if (this.generation != null) {
            properties["generation"] = this.generation;
        }
        if (this.cleanedGeneration != null) {
            properties["cleanedGeneration"] = this.cleanedGeneration;
        }
        return properties;
    }
}
exports.default = RankingReset;
//# sourceMappingURL=RankingReset.js.map