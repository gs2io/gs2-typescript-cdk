"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class LockoutSetting {
    constructor(maxFailedAttempts, countingPeriodMinutes, lockoutMinutes, options = null) {
        this.maxFailedAttempts = maxFailedAttempts;
        this.countingPeriodMinutes = countingPeriodMinutes;
        this.lockoutMinutes = lockoutMinutes;
    }
    properties() {
        let properties = {};
        if (this.maxFailedAttempts != null) {
            properties["maxFailedAttempts"] = this.maxFailedAttempts;
        }
        if (this.countingPeriodMinutes != null) {
            properties["countingPeriodMinutes"] = this.countingPeriodMinutes;
        }
        if (this.lockoutMinutes != null) {
            properties["lockoutMinutes"] = this.lockoutMinutes;
        }
        return properties;
    }
}
exports.default = LockoutSetting;
//# sourceMappingURL=LockoutSetting.js.map