"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const FormModelEnableUniquePropertyId_1 = require("./enums/FormModelEnableUniquePropertyId");
class FormModel {
    constructor(name, slots, enableUniquePropertyId, options = null) {
        var _a, _b;
        this.metadata = null;
        this.uniquePropertyIdRegex = null;
        this.name = name;
        this.slots = slots;
        this.enableUniquePropertyId = enableUniquePropertyId;
        this.metadata = (_a = options === null || options === void 0 ? void 0 : options.metadata) !== null && _a !== void 0 ? _a : null;
        this.uniquePropertyIdRegex = (_b = options === null || options === void 0 ? void 0 : options.uniquePropertyIdRegex) !== null && _b !== void 0 ? _b : null;
    }
    static enableUniquePropertyIdIsEnable(name, slots, options = null) {
        return new FormModel(name, slots, FormModelEnableUniquePropertyId_1.FormModelEnableUniquePropertyId.ENABLE, {
            metadata: options === null || options === void 0 ? void 0 : options.metadata,
            uniquePropertyIdRegex: options === null || options === void 0 ? void 0 : options.uniquePropertyIdRegex,
        });
    }
    static enableUniquePropertyIdIsDisable(name, slots, options = null) {
        return new FormModel(name, slots, FormModelEnableUniquePropertyId_1.FormModelEnableUniquePropertyId.DISABLE, {
            metadata: options === null || options === void 0 ? void 0 : options.metadata,
            uniquePropertyIdRegex: options === null || options === void 0 ? void 0 : options.uniquePropertyIdRegex,
        });
    }
    properties() {
        let properties = {};
        if (this.name != null) {
            properties["name"] = this.name;
        }
        if (this.metadata != null) {
            properties["metadata"] = this.metadata;
        }
        if (this.slots != null) {
            properties["slots"] = this.slots.map(v => v.properties());
        }
        if (this.enableUniquePropertyId != null) {
            properties["enableUniquePropertyId"] = this.enableUniquePropertyId;
        }
        if (this.uniquePropertyIdRegex != null) {
            properties["uniquePropertyIdRegex"] = this.uniquePropertyIdRegex;
        }
        return properties;
    }
}
exports.default = FormModel;
//# sourceMappingURL=FormModel.js.map