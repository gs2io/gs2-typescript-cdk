"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const RateModelTimingType_1 = require("./enums/RateModelTimingType");
class RateModel {
    constructor(name, timingType, options = null) {
        var _a, _b, _c, _d, _e, _f, _g;
        this.metadata = null;
        this.verifyActions = null;
        this.consumeActions = null;
        this.lockTime = null;
        this.acquireActions = null;
        this.cancelMode = null;
        this.cancelAcquireActions = null;
        this.name = name;
        this.timingType = timingType;
        this.metadata = (_a = options === null || options === void 0 ? void 0 : options.metadata) !== null && _a !== void 0 ? _a : null;
        this.verifyActions = (_b = options === null || options === void 0 ? void 0 : options.verifyActions) !== null && _b !== void 0 ? _b : null;
        this.consumeActions = (_c = options === null || options === void 0 ? void 0 : options.consumeActions) !== null && _c !== void 0 ? _c : null;
        this.lockTime = (_d = options === null || options === void 0 ? void 0 : options.lockTime) !== null && _d !== void 0 ? _d : null;
        this.acquireActions = (_e = options === null || options === void 0 ? void 0 : options.acquireActions) !== null && _e !== void 0 ? _e : null;
        this.cancelMode = (_f = options === null || options === void 0 ? void 0 : options.cancelMode) !== null && _f !== void 0 ? _f : null;
        this.cancelAcquireActions = (_g = options === null || options === void 0 ? void 0 : options.cancelAcquireActions) !== null && _g !== void 0 ? _g : null;
    }
    static timingTypeIsImmediate(name, options = null) {
        return new RateModel(name, RateModelTimingType_1.RateModelTimingType.IMMEDIATE, {
            metadata: options === null || options === void 0 ? void 0 : options.metadata,
            verifyActions: options === null || options === void 0 ? void 0 : options.verifyActions,
            consumeActions: options === null || options === void 0 ? void 0 : options.consumeActions,
            acquireActions: options === null || options === void 0 ? void 0 : options.acquireActions,
            cancelAcquireActions: options === null || options === void 0 ? void 0 : options.cancelAcquireActions,
        });
    }
    static timingTypeIsAwait(name, lockTime, cancelMode, options = null) {
        return new RateModel(name, RateModelTimingType_1.RateModelTimingType.AWAIT, {
            lockTime: lockTime,
            cancelMode: cancelMode,
            metadata: options === null || options === void 0 ? void 0 : options.metadata,
            verifyActions: options === null || options === void 0 ? void 0 : options.verifyActions,
            consumeActions: options === null || options === void 0 ? void 0 : options.consumeActions,
            acquireActions: options === null || options === void 0 ? void 0 : options.acquireActions,
            cancelAcquireActions: options === null || options === void 0 ? void 0 : options.cancelAcquireActions,
        });
    }
    static cancelModeIsDisabled(name, timingType, options = null) {
        return new RateModel(name, timingType, {
            metadata: options === null || options === void 0 ? void 0 : options.metadata,
            verifyActions: options === null || options === void 0 ? void 0 : options.verifyActions,
            consumeActions: options === null || options === void 0 ? void 0 : options.consumeActions,
            acquireActions: options === null || options === void 0 ? void 0 : options.acquireActions,
            cancelAcquireActions: options === null || options === void 0 ? void 0 : options.cancelAcquireActions,
        });
    }
    static cancelModeIsFixed(name, timingType, options = null) {
        return new RateModel(name, timingType, {
            metadata: options === null || options === void 0 ? void 0 : options.metadata,
            verifyActions: options === null || options === void 0 ? void 0 : options.verifyActions,
            consumeActions: options === null || options === void 0 ? void 0 : options.consumeActions,
            acquireActions: options === null || options === void 0 ? void 0 : options.acquireActions,
            cancelAcquireActions: options === null || options === void 0 ? void 0 : options.cancelAcquireActions,
        });
    }
    static cancelModeIsRevert(name, timingType, options = null) {
        return new RateModel(name, timingType, {
            metadata: options === null || options === void 0 ? void 0 : options.metadata,
            verifyActions: options === null || options === void 0 ? void 0 : options.verifyActions,
            consumeActions: options === null || options === void 0 ? void 0 : options.consumeActions,
            acquireActions: options === null || options === void 0 ? void 0 : options.acquireActions,
            cancelAcquireActions: options === null || options === void 0 ? void 0 : options.cancelAcquireActions,
        });
    }
    properties() {
        let properties = {};
        if (this.name != null) {
            properties["name"] = this.name;
        }
        if (this.metadata != null) {
            properties["metadata"] = this.metadata;
        }
        if (this.verifyActions != null) {
            properties["verifyActions"] = this.verifyActions.map(v => v.properties());
        }
        if (this.consumeActions != null) {
            properties["consumeActions"] = this.consumeActions.map(v => v.properties());
        }
        if (this.timingType != null) {
            properties["timingType"] = this.timingType;
        }
        if (this.lockTime != null) {
            properties["lockTime"] = this.lockTime;
        }
        if (this.acquireActions != null) {
            properties["acquireActions"] = this.acquireActions.map(v => v.properties());
        }
        if (this.cancelMode != null) {
            properties["cancelMode"] = this.cancelMode;
        }
        if (this.cancelAcquireActions != null) {
            properties["cancelAcquireActions"] = this.cancelAcquireActions.map(v => v.properties());
        }
        return properties;
    }
}
exports.default = RateModel;
//# sourceMappingURL=RateModel.js.map