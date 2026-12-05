"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ResourceFlowNode {
    constructor(column, kind, options = null) {
        var _a;
        this.key = null;
        this.column = column;
        this.kind = kind;
        this.key = (_a = options === null || options === void 0 ? void 0 : options.key) !== null && _a !== void 0 ? _a : null;
    }
    properties() {
        let properties = {};
        if (this.column != null) {
            properties["column"] = this.column;
        }
        if (this.kind != null) {
            properties["kind"] = this.kind;
        }
        if (this.key != null) {
            properties["key"] = this.key;
        }
        return properties;
    }
}
exports.default = ResourceFlowNode;
//# sourceMappingURL=ResourceFlowNode.js.map