"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Counter {
    constructor(counterName, season, value, shardCount, maxShardCount, writeRate, options = null) {
        var _a, _b, _c, _d, _e;
        this.targetId = null;
        this.seenShardValues = null;
        this.aggregatedAt = null;
        this.aggregatingUntil = null;
        this.revision = null;
        this.counterName = counterName;
        this.season = season;
        this.value = value;
        this.shardCount = shardCount;
        this.maxShardCount = maxShardCount;
        this.writeRate = writeRate;
        this.targetId = (_a = options === null || options === void 0 ? void 0 : options.targetId) !== null && _a !== void 0 ? _a : null;
        this.seenShardValues = (_b = options === null || options === void 0 ? void 0 : options.seenShardValues) !== null && _b !== void 0 ? _b : null;
        this.aggregatedAt = (_c = options === null || options === void 0 ? void 0 : options.aggregatedAt) !== null && _c !== void 0 ? _c : null;
        this.aggregatingUntil = (_d = options === null || options === void 0 ? void 0 : options.aggregatingUntil) !== null && _d !== void 0 ? _d : null;
        this.revision = (_e = options === null || options === void 0 ? void 0 : options.revision) !== null && _e !== void 0 ? _e : null;
    }
    properties() {
        let properties = {};
        if (this.counterName != null) {
            properties["counterName"] = this.counterName;
        }
        if (this.targetId != null) {
            properties["targetId"] = this.targetId;
        }
        if (this.season != null) {
            properties["season"] = this.season;
        }
        if (this.value != null) {
            properties["value"] = this.value;
        }
        if (this.shardCount != null) {
            properties["shardCount"] = this.shardCount;
        }
        if (this.maxShardCount != null) {
            properties["maxShardCount"] = this.maxShardCount;
        }
        if (this.seenShardValues != null) {
            properties["seenShardValues"] = this.seenShardValues;
        }
        if (this.writeRate != null) {
            properties["writeRate"] = this.writeRate;
        }
        if (this.aggregatedAt != null) {
            properties["aggregatedAt"] = this.aggregatedAt;
        }
        if (this.aggregatingUntil != null) {
            properties["aggregatingUntil"] = this.aggregatingUntil;
        }
        return properties;
    }
}
exports.default = Counter;
//# sourceMappingURL=Counter.js.map