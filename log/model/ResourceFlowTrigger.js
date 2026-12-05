"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ResourceFlowTrigger {
    constructor(key, count, options = null) {
        this.key = key;
        this.count = count;
    }
    properties() {
        let properties = {};
        if (this.key != null) {
            properties["key"] = this.key;
        }
        if (this.count != null) {
            properties["count"] = this.count;
        }
        return properties;
    }
}
exports.default = ResourceFlowTrigger;
//# sourceMappingURL=ResourceFlowTrigger.js.map