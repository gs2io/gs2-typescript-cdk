"use strict";
/*
 * Copyright 2016- Game Server Services, Inc. or its affiliates. All Rights
 * Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License").
 * You may not use this file except in compliance with the License.
 * A copy of the License is located at
 *
 *  http://www.apache.org/licenses/LICENSE-2.0
 *
 * or in the "license" file accompanying this file. This file is distributed
 * on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either
 * express or implied. See the License for the specific language governing
 * permissions and limitations under the License.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const model_1 = require("../../core/model");
const func_1 = require("../../core/func");
const NamespaceRef_1 = tslib_1.__importDefault(require("../ref/NamespaceRef"));
const CurrentMasterData_1 = tslib_1.__importDefault(require("./CurrentMasterData"));
class Namespace extends model_1.CdkResource {
    constructor(stack, name, options = null) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o;
        super("Chat_Namespace_" + name);
        this.description = null;
        /** @deprecated */
        this.transactionSetting = null;
        this.transactionSettingV2 = null;
        this.allowCreateRoom = null;
        this.messageLifeTimeDays = null;
        this.enableBackendPostBan = null;
        this.postMessageScript = null;
        this.createRoomScript = null;
        this.deleteRoomScript = null;
        this.subscribeRoomScript = null;
        this.unsubscribeRoomScript = null;
        this.postNotification = null;
        this.logSetting = null;
        this.stack = stack;
        this.name = name;
        this.description = (_a = options === null || options === void 0 ? void 0 : options.description) !== null && _a !== void 0 ? _a : null;
        this.transactionSetting = (_b = options === null || options === void 0 ? void 0 : options.transactionSetting) !== null && _b !== void 0 ? _b : null;
        this.transactionSettingV2 = (_c = options === null || options === void 0 ? void 0 : options.transactionSettingV2) !== null && _c !== void 0 ? _c : null;
        this.allowCreateRoom = (_d = options === null || options === void 0 ? void 0 : options.allowCreateRoom) !== null && _d !== void 0 ? _d : null;
        this.messageLifeTimeDays = (_e = options === null || options === void 0 ? void 0 : options.messageLifeTimeDays) !== null && _e !== void 0 ? _e : null;
        this.enableBackendPostBan = (_f = options === null || options === void 0 ? void 0 : options.enableBackendPostBan) !== null && _f !== void 0 ? _f : null;
        this.postMessageScript = (_g = options === null || options === void 0 ? void 0 : options.postMessageScript) !== null && _g !== void 0 ? _g : null;
        this.createRoomScript = (_h = options === null || options === void 0 ? void 0 : options.createRoomScript) !== null && _h !== void 0 ? _h : null;
        this.deleteRoomScript = (_j = options === null || options === void 0 ? void 0 : options.deleteRoomScript) !== null && _j !== void 0 ? _j : null;
        this.subscribeRoomScript = (_k = options === null || options === void 0 ? void 0 : options.subscribeRoomScript) !== null && _k !== void 0 ? _k : null;
        this.unsubscribeRoomScript = (_l = options === null || options === void 0 ? void 0 : options.unsubscribeRoomScript) !== null && _l !== void 0 ? _l : null;
        this.postNotification = (_m = options === null || options === void 0 ? void 0 : options.postNotification) !== null && _m !== void 0 ? _m : null;
        this.logSetting = (_o = options === null || options === void 0 ? void 0 : options.logSetting) !== null && _o !== void 0 ? _o : null;
        stack.addResource(this);
    }
    alternateKeys() {
        return "name";
    }
    resourceType() {
        return "GS2::Chat::Namespace";
    }
    properties() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        let properties = {};
        if (this.name != null) {
            properties["Name"] = this.name;
        }
        if (this.description != null) {
            properties["Description"] = this.description;
        }
        if (this.transactionSetting != null) {
            properties["TransactionSetting"] = (_a = this.transactionSetting) === null || _a === void 0 ? void 0 : _a.properties();
        }
        if (this.transactionSettingV2 != null) {
            properties["TransactionSettingV2"] = (_b = this.transactionSettingV2) === null || _b === void 0 ? void 0 : _b.properties();
        }
        if (this.allowCreateRoom != null) {
            properties["AllowCreateRoom"] = this.allowCreateRoom;
        }
        if (this.messageLifeTimeDays != null) {
            properties["MessageLifeTimeDays"] = this.messageLifeTimeDays;
        }
        if (this.enableBackendPostBan != null) {
            properties["EnableBackendPostBan"] = this.enableBackendPostBan;
        }
        if (this.postMessageScript != null) {
            properties["PostMessageScript"] = (_c = this.postMessageScript) === null || _c === void 0 ? void 0 : _c.properties();
        }
        if (this.createRoomScript != null) {
            properties["CreateRoomScript"] = (_d = this.createRoomScript) === null || _d === void 0 ? void 0 : _d.properties();
        }
        if (this.deleteRoomScript != null) {
            properties["DeleteRoomScript"] = (_e = this.deleteRoomScript) === null || _e === void 0 ? void 0 : _e.properties();
        }
        if (this.subscribeRoomScript != null) {
            properties["SubscribeRoomScript"] = (_f = this.subscribeRoomScript) === null || _f === void 0 ? void 0 : _f.properties();
        }
        if (this.unsubscribeRoomScript != null) {
            properties["UnsubscribeRoomScript"] = (_g = this.unsubscribeRoomScript) === null || _g === void 0 ? void 0 : _g.properties();
        }
        if (this.postNotification != null) {
            properties["PostNotification"] = (_h = this.postNotification) === null || _h === void 0 ? void 0 : _h.properties();
        }
        if (this.logSetting != null) {
            properties["LogSetting"] = (_j = this.logSetting) === null || _j === void 0 ? void 0 : _j.properties();
        }
        return properties;
    }
    ref() {
        return new NamespaceRef_1.default(this.name);
    }
    getAttrNamespaceId() {
        return new func_1.GetAttr(this, "Item.NamespaceId", null);
    }
    masterData(categoryModels) {
        new CurrentMasterData_1.default(this.stack, this.name, categoryModels).addDependsOn(this);
        return this;
    }
}
exports.default = Namespace;
//# sourceMappingURL=Namespace.js.map