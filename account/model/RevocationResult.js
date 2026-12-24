"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class RevocationResult {
    constructor(scheduleKey, userId, type, trigger, status, attempts, requestedAt, options = null) {
        var _a, _b;
        this.reason = null;
        this.revision = null;
        this.scheduleKey = scheduleKey;
        this.userId = userId;
        this.type = type;
        this.trigger = trigger;
        this.status = status;
        this.attempts = attempts;
        this.requestedAt = requestedAt;
        this.reason = (_a = options === null || options === void 0 ? void 0 : options.reason) !== null && _a !== void 0 ? _a : null;
        this.revision = (_b = options === null || options === void 0 ? void 0 : options.revision) !== null && _b !== void 0 ? _b : null;
    }
    properties() {
        let properties = {};
        if (this.scheduleKey != null) {
            properties["scheduleKey"] = this.scheduleKey;
        }
        if (this.userId != null) {
            properties["userId"] = this.userId;
        }
        if (this.type != null) {
            properties["type"] = this.type;
        }
        if (this.trigger != null) {
            properties["trigger"] = this.trigger;
        }
        if (this.status != null) {
            properties["status"] = this.status;
        }
        if (this.reason != null) {
            properties["reason"] = this.reason;
        }
        if (this.attempts != null) {
            properties["attempts"] = this.attempts;
        }
        if (this.requestedAt != null) {
            properties["requestedAt"] = this.requestedAt;
        }
        return properties;
    }
}
exports.default = RevocationResult;
//# sourceMappingURL=RevocationResult.js.map