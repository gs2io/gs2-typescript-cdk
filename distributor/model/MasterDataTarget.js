"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MasterDataTarget {
    constructor(service, namespaceName, options = null) {
        this.service = service;
        this.namespaceName = namespaceName;
    }
    properties() {
        let properties = {};
        if (this.service != null) {
            properties["service"] = this.service;
        }
        if (this.namespaceName != null) {
            properties["namespaceName"] = this.namespaceName;
        }
        return properties;
    }
}
exports.default = MasterDataTarget;
//# sourceMappingURL=MasterDataTarget.js.map