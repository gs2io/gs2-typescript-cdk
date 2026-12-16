"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentMasterData = exports.MobileNotificationMessage = exports.TransactionSettingV2 = exports.DistributeResource = exports.VerifyActionResult = exports.ConsumeActionResult = exports.AcquireActionResult = exports.MasterDataTarget = exports.MasterDataEntry = exports.BatchResultPayload = exports.BatchRequestPayloadService = exports.BatchRequestPayload = exports.DistributorModel = exports.Namespace = void 0;
const tslib_1 = require("tslib");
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
const Namespace_1 = tslib_1.__importDefault(require("./Namespace"));
exports.Namespace = Namespace_1.default;
const DistributorModel_1 = tslib_1.__importDefault(require("./DistributorModel"));
exports.DistributorModel = DistributorModel_1.default;
const BatchRequestPayload_1 = tslib_1.__importDefault(require("./BatchRequestPayload"));
exports.BatchRequestPayload = BatchRequestPayload_1.default;
const BatchRequestPayloadService_1 = require("./enums/BatchRequestPayloadService");
Object.defineProperty(exports, "BatchRequestPayloadService", { enumerable: true, get: function () { return BatchRequestPayloadService_1.BatchRequestPayloadService; } });
const BatchResultPayload_1 = tslib_1.__importDefault(require("./BatchResultPayload"));
exports.BatchResultPayload = BatchResultPayload_1.default;
const MasterDataEntry_1 = tslib_1.__importDefault(require("./MasterDataEntry"));
exports.MasterDataEntry = MasterDataEntry_1.default;
const MasterDataTarget_1 = tslib_1.__importDefault(require("./MasterDataTarget"));
exports.MasterDataTarget = MasterDataTarget_1.default;
const AcquireActionResult_1 = tslib_1.__importDefault(require("./AcquireActionResult"));
exports.AcquireActionResult = AcquireActionResult_1.default;
const ConsumeActionResult_1 = tslib_1.__importDefault(require("./ConsumeActionResult"));
exports.ConsumeActionResult = ConsumeActionResult_1.default;
const VerifyActionResult_1 = tslib_1.__importDefault(require("./VerifyActionResult"));
exports.VerifyActionResult = VerifyActionResult_1.default;
const DistributeResource_1 = tslib_1.__importDefault(require("./DistributeResource"));
exports.DistributeResource = DistributeResource_1.default;
const TransactionSettingV2_1 = tslib_1.__importDefault(require("./TransactionSettingV2"));
exports.TransactionSettingV2 = TransactionSettingV2_1.default;
const MobileNotificationMessage_1 = tslib_1.__importDefault(require("./MobileNotificationMessage"));
exports.MobileNotificationMessage = MobileNotificationMessage_1.default;
const CurrentMasterData_1 = tslib_1.__importDefault(require("./CurrentMasterData"));
exports.CurrentMasterData = CurrentMasterData_1.default;
//# sourceMappingURL=index.js.map