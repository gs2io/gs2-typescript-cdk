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
import Namespace from "./Namespace";
import { NamespaceOptions } from "./options/NamespaceOptions";
import DistributorModel from "./DistributorModel";
import { DistributorModelOptions } from "./options/DistributorModelOptions";
import BatchRequestPayload from "./BatchRequestPayload";
import { BatchRequestPayloadOptions } from "./options/BatchRequestPayloadOptions";
import { BatchRequestPayloadService } from "./enums/BatchRequestPayloadService";
import BatchResultPayload from "./BatchResultPayload";
import { BatchResultPayloadOptions } from "./options/BatchResultPayloadOptions";
import MasterDataEntry from "./MasterDataEntry";
import { MasterDataEntryOptions } from "./options/MasterDataEntryOptions";
import MasterDataTarget from "./MasterDataTarget";
import { MasterDataTargetOptions } from "./options/MasterDataTargetOptions";
import AcquireActionResult from "./AcquireActionResult";
import { AcquireActionResultOptions } from "./options/AcquireActionResultOptions";
import ConsumeActionResult from "./ConsumeActionResult";
import { ConsumeActionResultOptions } from "./options/ConsumeActionResultOptions";
import VerifyActionResult from "./VerifyActionResult";
import { VerifyActionResultOptions } from "./options/VerifyActionResultOptions";
import DistributeResource from "./DistributeResource";
import { DistributeResourceOptions } from "./options/DistributeResourceOptions";
import TransactionSettingV2 from "./TransactionSettingV2";
import { TransactionSettingV2Options } from "./options/TransactionSettingV2Options";
import MobileNotificationMessage from "./MobileNotificationMessage";
import { MobileNotificationMessageOptions } from "./options/MobileNotificationMessageOptions";
import CurrentMasterData from "./CurrentMasterData";

export {
    Namespace,
    NamespaceOptions,
    DistributorModel,
    DistributorModelOptions,
    BatchRequestPayload,
    BatchRequestPayloadOptions,
    BatchRequestPayloadService,
    BatchResultPayload,
    BatchResultPayloadOptions,
    MasterDataEntry,
    MasterDataEntryOptions,
    MasterDataTarget,
    MasterDataTargetOptions,
    AcquireActionResult,
    AcquireActionResultOptions,
    ConsumeActionResult,
    ConsumeActionResultOptions,
    VerifyActionResult,
    VerifyActionResultOptions,
    DistributeResource,
    DistributeResourceOptions,
    TransactionSettingV2,
    TransactionSettingV2Options,
    MobileNotificationMessage,
    MobileNotificationMessageOptions,
    CurrentMasterData,
}