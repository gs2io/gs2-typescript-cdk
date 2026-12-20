"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CounterReward {
    constructor(threshold, minimumContribution, options = null) {
        var _a;
        this.acquireActions = null;
        this.threshold = threshold;
        this.minimumContribution = minimumContribution;
        this.acquireActions = (_a = options === null || options === void 0 ? void 0 : options.acquireActions) !== null && _a !== void 0 ? _a : null;
    }
    properties() {
        let properties = {};
        if (this.threshold != null) {
            properties["threshold"] = this.threshold;
        }
        if (this.acquireActions != null) {
            properties["acquireActions"] = this.acquireActions.map(v => v.properties());
        }
        if (this.minimumContribution != null) {
            properties["minimumContribution"] = this.minimumContribution;
        }
        return properties;
    }
}
exports.default = CounterReward;
//# sourceMappingURL=CounterReward.js.map