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
const model_1 = require("../../core/model");
class DepositByUserId extends model_1.AcquireAction {
    constructor(namespaceName, slot, price, count, ignoreBuff = null, timeOffsetToken = null, userId = "#{userId}") {
        super();
        this.ignoreBuff = null;
        this.timeOffsetToken = null;
        this.namespaceName = namespaceName;
        this.slot = slot;
        this.price = price;
        this.count = count;
        this.ignoreBuff = ignoreBuff !== null && ignoreBuff !== void 0 ? ignoreBuff : null;
        this.timeOffsetToken = timeOffsetToken !== null && timeOffsetToken !== void 0 ? timeOffsetToken : null;
        this.userId = userId;
    }
    request() {
        let properties = {};
        if (this.namespaceName != null) {
            properties["namespaceName"] = this.namespaceName;
        }
        if (this.userId != null) {
            properties["userId"] = this.userId;
        }
        if (this.slot != null) {
            properties["slot"] = this.slot;
        }
        if (this.price != null) {
            properties["price"] = this.price;
        }
        if (this.count != null) {
            properties["count"] = this.count;
        }
        if (this.ignoreBuff != null) {
            properties["ignoreBuff"] = this.ignoreBuff;
        }
        if (this.timeOffsetToken != null) {
            properties["timeOffsetToken"] = this.timeOffsetToken;
        }
        return properties;
    }
    action() {
        return "Gs2Money:DepositByUserId";
    }
}
exports.default = DepositByUserId;
//# sourceMappingURL=DepositByUserId.js.map