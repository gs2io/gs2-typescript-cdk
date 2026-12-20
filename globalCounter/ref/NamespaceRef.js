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
const func_1 = require("../../core/func");
const CounterModelRef_1 = tslib_1.__importDefault(require("./CounterModelRef"));
const IncreaseByUserId_1 = tslib_1.__importDefault(require("../stampSheet/IncreaseByUserId"));
const CountUpByUserId_1 = tslib_1.__importDefault(require("../stampSheet/CountUpByUserId"));
const DecreaseByUserId_1 = tslib_1.__importDefault(require("../stampSheet/DecreaseByUserId"));
const MarkReceivedByUserId_1 = tslib_1.__importDefault(require("../stampSheet/MarkReceivedByUserId"));
const VerifyCounterValueByUserId_1 = tslib_1.__importDefault(require("../stampSheet/VerifyCounterValueByUserId"));
const VerifyContributionByUserId_1 = tslib_1.__importDefault(require("../stampSheet/VerifyContributionByUserId"));
class NamespaceRef {
    constructor(namespaceName) {
        this.namespaceName = namespaceName;
    }
    counterModel(counterName) {
        return new CounterModelRef_1.default(this.namespaceName, counterName);
    }
    increase(counterName, value, targetId = null, userId = "#{userId}") {
        return new IncreaseByUserId_1.default(this.namespaceName, counterName, value, targetId, userId);
    }
    countUp(counterName, targetId = null, countUpValue = null, userId = "#{userId}") {
        return new CountUpByUserId_1.default(this.namespaceName, counterName, targetId, countUpValue, userId);
    }
    decrease(counterName, value, targetId = null, userId = "#{userId}") {
        return new DecreaseByUserId_1.default(this.namespaceName, counterName, value, targetId, userId);
    }
    markReceived(counterName, threshold, targetId = null, season = null, userId = "#{userId}") {
        return new MarkReceivedByUserId_1.default(this.namespaceName, counterName, threshold, targetId, season, userId);
    }
    verifyCounterValue(counterName, verifyType, targetId = null, value = null, multiplyValueSpecifyingQuantity = null, userId = "#{userId}") {
        return new VerifyCounterValueByUserId_1.default(this.namespaceName, counterName, verifyType, targetId, value, multiplyValueSpecifyingQuantity, userId);
    }
    verifyContribution(counterName, verifyType, targetId = null, value = null, multiplyValueSpecifyingQuantity = null, userId = "#{userId}") {
        return new VerifyContributionByUserId_1.default(this.namespaceName, counterName, verifyType, targetId, value, multiplyValueSpecifyingQuantity, userId);
    }
    grn() {
        return new func_1.Join(":", [
            "grn",
            "gs2",
            func_1.GetAttr.region().str(),
            func_1.GetAttr.ownerId().str(),
            "globalCounter",
            this.namespaceName,
        ]).str();
    }
}
exports.default = NamespaceRef;
//# sourceMappingURL=NamespaceRef.js.map