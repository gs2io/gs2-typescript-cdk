"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class AccountDeletionSetting {
    constructor(gracePeriodMinutes, loginDuringGracePeriod, cleanUserDataScope, options = null) {
        var _a;
        this.allowImmediateDeletion = null;
        this.gracePeriodMinutes = gracePeriodMinutes;
        this.loginDuringGracePeriod = loginDuringGracePeriod;
        this.cleanUserDataScope = cleanUserDataScope;
        this.allowImmediateDeletion = (_a = options === null || options === void 0 ? void 0 : options.allowImmediateDeletion) !== null && _a !== void 0 ? _a : null;
    }
    properties() {
        let properties = {};
        if (this.gracePeriodMinutes != null) {
            properties["gracePeriodMinutes"] = this.gracePeriodMinutes;
        }
        if (this.loginDuringGracePeriod != null) {
            properties["loginDuringGracePeriod"] = this.loginDuringGracePeriod;
        }
        if (this.cleanUserDataScope != null) {
            properties["cleanUserDataScope"] = this.cleanUserDataScope;
        }
        if (this.allowImmediateDeletion != null) {
            properties["allowImmediateDeletion"] = this.allowImmediateDeletion;
        }
        return properties;
    }
}
exports.default = AccountDeletionSetting;
//# sourceMappingURL=AccountDeletionSetting.js.map