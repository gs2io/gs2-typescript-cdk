"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ResourceFlowLink {
    constructor(source, target, value, units, options = null) {
        var _a;
        this.amount = null;
        this.source = source;
        this.target = target;
        this.value = value;
        this.units = units;
        this.amount = (_a = options === null || options === void 0 ? void 0 : options.amount) !== null && _a !== void 0 ? _a : null;
    }
    properties() {
        let properties = {};
        if (this.source != null) {
            properties["source"] = this.source;
        }
        if (this.target != null) {
            properties["target"] = this.target;
        }
        if (this.value != null) {
            properties["value"] = this.value;
        }
        if (this.units != null) {
            properties["units"] = this.units;
        }
        if (this.amount != null) {
            properties["amount"] = this.amount;
        }
        return properties;
    }
}
exports.default = ResourceFlowLink;
//# sourceMappingURL=ResourceFlowLink.js.map