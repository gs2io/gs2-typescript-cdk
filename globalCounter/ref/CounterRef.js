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
 * deny overwrite
 */
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const func_1 = require("../../core/func");
const VerifyCounterValueByUserId_1 = tslib_1.__importDefault(require("../stampSheet/VerifyCounterValueByUserId"));
class CounterRef {
    constructor(namespaceName, counterName, targetId, season) {
        this.namespaceName = namespaceName;
        this.counterName = counterName;
        this.targetId = targetId;
        this.season = season;
    }
    verifyCounterValue(verifyType, value = null, multiplyValueSpecifyingQuantity = null, userId = "#{userId}") {
        return new VerifyCounterValueByUserId_1.default(this.namespaceName, this.counterName, verifyType, this.targetId, value, multiplyValueSpecifyingQuantity, userId);
    }
    grn() {
        return new func_1.Join(":", [
            "grn",
            "gs2",
            func_1.GetAttr.region().str(),
            func_1.GetAttr.ownerId().str(),
            "globalCounter",
            this.namespaceName,
            "counter",
            this.counterName,
            this.targetId,
            this.season.toString(),
        ]).str();
    }
}
exports.default = CounterRef;
//# sourceMappingURL=CounterRef.js.map