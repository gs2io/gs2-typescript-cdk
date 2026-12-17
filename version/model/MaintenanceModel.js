"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MaintenanceModel {
    constructor(name, scheduleEventId, options = null) {
        var _a, _b, _c;
        this.metadata = null;
        this.denySecurityPolicyId = null;
        this.allowUserIds = null;
        this.name = name;
        this.scheduleEventId = scheduleEventId;
        this.metadata = (_a = options === null || options === void 0 ? void 0 : options.metadata) !== null && _a !== void 0 ? _a : null;
        this.denySecurityPolicyId = (_b = options === null || options === void 0 ? void 0 : options.denySecurityPolicyId) !== null && _b !== void 0 ? _b : null;
        this.allowUserIds = (_c = options === null || options === void 0 ? void 0 : options.allowUserIds) !== null && _c !== void 0 ? _c : null;
    }
    properties() {
        let properties = {};
        if (this.name != null) {
            properties["name"] = this.name;
        }
        if (this.metadata != null) {
            properties["metadata"] = this.metadata;
        }
        if (this.scheduleEventId != null) {
            properties["scheduleEventId"] = this.scheduleEventId;
        }
        if (this.denySecurityPolicyId != null) {
            properties["denySecurityPolicyId"] = this.denySecurityPolicyId;
        }
        if (this.allowUserIds != null) {
            properties["allowUserIds"] = this.allowUserIds;
        }
        return properties;
    }
}
exports.default = MaintenanceModel;
//# sourceMappingURL=MaintenanceModel.js.map