"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class RevocationSetting {
    constructor(revokeOnDeleteTakeOver, revokeOnDeleteAccount, options = null) {
        this.revokeOnDeleteTakeOver = revokeOnDeleteTakeOver;
        this.revokeOnDeleteAccount = revokeOnDeleteAccount;
    }
    properties() {
        let properties = {};
        if (this.revokeOnDeleteTakeOver != null) {
            properties["revokeOnDeleteTakeOver"] = this.revokeOnDeleteTakeOver;
        }
        if (this.revokeOnDeleteAccount != null) {
            properties["revokeOnDeleteAccount"] = this.revokeOnDeleteAccount;
        }
        return properties;
    }
}
exports.default = RevocationSetting;
//# sourceMappingURL=RevocationSetting.js.map