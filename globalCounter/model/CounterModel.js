"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CounterModel {
    constructor(name, minimumShardCount, options = null) {
        var _a, _b, _c, _d;
        this.metadata = null;
        this.perUserLimit = null;
        this.scheduleEventId = null;
        this.rewards = null;
        this.name = name;
        this.minimumShardCount = minimumShardCount;
        this.metadata = (_a = options === null || options === void 0 ? void 0 : options.metadata) !== null && _a !== void 0 ? _a : null;
        this.perUserLimit = (_b = options === null || options === void 0 ? void 0 : options.perUserLimit) !== null && _b !== void 0 ? _b : null;
        this.scheduleEventId = (_c = options === null || options === void 0 ? void 0 : options.scheduleEventId) !== null && _c !== void 0 ? _c : null;
        this.rewards = (_d = options === null || options === void 0 ? void 0 : options.rewards) !== null && _d !== void 0 ? _d : null;
    }
    properties() {
        let properties = {};
        if (this.name != null) {
            properties["name"] = this.name;
        }
        if (this.metadata != null) {
            properties["metadata"] = this.metadata;
        }
        if (this.perUserLimit != null) {
            properties["perUserLimit"] = this.perUserLimit;
        }
        if (this.scheduleEventId != null) {
            properties["scheduleEventId"] = this.scheduleEventId;
        }
        if (this.minimumShardCount != null) {
            properties["minimumShardCount"] = this.minimumShardCount;
        }
        if (this.rewards != null) {
            properties["rewards"] = this.rewards.map(v => v.properties());
        }
        return properties;
    }
}
exports.default = CounterModel;
//# sourceMappingURL=CounterModel.js.map