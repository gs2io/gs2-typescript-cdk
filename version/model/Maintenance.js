"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Maintenance {
    constructor(name, stopsAllApis, options = null) {
        var _a, _b;
        this.metadata = null;
        this.endAt = null;
        this.name = name;
        this.stopsAllApis = stopsAllApis;
        this.metadata = (_a = options === null || options === void 0 ? void 0 : options.metadata) !== null && _a !== void 0 ? _a : null;
        this.endAt = (_b = options === null || options === void 0 ? void 0 : options.endAt) !== null && _b !== void 0 ? _b : null;
    }
    properties() {
        let properties = {};
        if (this.name != null) {
            properties["name"] = this.name;
        }
        if (this.metadata != null) {
            properties["metadata"] = this.metadata;
        }
        if (this.stopsAllApis != null) {
            properties["stopsAllApis"] = this.stopsAllApis;
        }
        if (this.endAt != null) {
            properties["endAt"] = this.endAt;
        }
        return properties;
    }
}
exports.default = Maintenance;
//# sourceMappingURL=Maintenance.js.map