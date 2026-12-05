"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class LevelSyncSetting {
    constructor(sourceCount, initialCapacity, maxCapacity, exceedRankCap, options = null) {
        this.sourceCount = sourceCount;
        this.initialCapacity = initialCapacity;
        this.maxCapacity = maxCapacity;
        this.exceedRankCap = exceedRankCap;
    }
    properties() {
        let properties = {};
        if (this.sourceCount != null) {
            properties["sourceCount"] = this.sourceCount;
        }
        if (this.initialCapacity != null) {
            properties["initialCapacity"] = this.initialCapacity;
        }
        if (this.maxCapacity != null) {
            properties["maxCapacity"] = this.maxCapacity;
        }
        if (this.exceedRankCap != null) {
            properties["exceedRankCap"] = this.exceedRankCap;
        }
        return properties;
    }
}
exports.default = LevelSyncSetting;
//# sourceMappingURL=LevelSyncSetting.js.map