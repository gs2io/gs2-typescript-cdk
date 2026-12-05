"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ResourceFlowPivot {
    constructor(pivotType, key, units, options = null) {
        this.pivotType = pivotType;
        this.key = key;
        this.units = units;
    }
    properties() {
        let properties = {};
        if (this.pivotType != null) {
            properties["pivotType"] = this.pivotType;
        }
        if (this.key != null) {
            properties["key"] = this.key;
        }
        if (this.units != null) {
            properties["units"] = this.units;
        }
        return properties;
    }
}
exports.default = ResourceFlowPivot;
//# sourceMappingURL=ResourceFlowPivot.js.map