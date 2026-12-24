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
import RevocationResult from "./RevocationResult";
import { RevocationResultOptions } from "./options/RevocationResultOptions";
import { RevocationResultTrigger } from "./enums/RevocationResultTrigger";
import { RevocationResultStatus } from "./enums/RevocationResultStatus";
import TakeOverTypeModel from "./TakeOverTypeModel";
import { TakeOverTypeModelOptions } from "./options/TakeOverTypeModelOptions";
import { TakeOverTypeModelTakeOverMethod } from "./enums/TakeOverTypeModelTakeOverMethod";
import { TakeOverTypeModelTakeOverMethodIsOpenIdConnectOptions } from "./options/TakeOverTypeModelTakeOverMethodIsOpenIdConnectOptions"
import { TakeOverTypeModelTakeOverMethodIsIssuedCodeOptions } from "./options/TakeOverTypeModelTakeOverMethodIsIssuedCodeOptions"
import OpenIdConnectSetting from "./OpenIdConnectSetting";
import { OpenIdConnectSettingOptions } from "./options/OpenIdConnectSettingOptions";
import IssuedCodeSetting from "./IssuedCodeSetting";
import { IssuedCodeSettingOptions } from "./options/IssuedCodeSettingOptions";
import ScopeValue from "./ScopeValue";
import { ScopeValueOptions } from "./options/ScopeValueOptions";
import PlatformUser from "./PlatformUser";
import { PlatformUserOptions } from "./options/PlatformUserOptions";
import BanStatus from "./BanStatus";
import { BanStatusOptions } from "./options/BanStatusOptions";
import AccountDeletionSetting from "./AccountDeletionSetting";
import { AccountDeletionSettingOptions } from "./options/AccountDeletionSettingOptions";
import { AccountDeletionSettingLoginDuringGracePeriod } from "./enums/AccountDeletionSettingLoginDuringGracePeriod";
import { AccountDeletionSettingCleanUserDataScope } from "./enums/AccountDeletionSettingCleanUserDataScope";
import RevocationSetting from "./RevocationSetting";
import { RevocationSettingOptions } from "./options/RevocationSettingOptions";
import TransactionSettingV2 from "./TransactionSettingV2";
import { TransactionSettingV2Options } from "./options/TransactionSettingV2Options";
import CurrentMasterData from "./CurrentMasterData";

export {
    Namespace,
    NamespaceOptions,
    RevocationResult,
    RevocationResultOptions,
    RevocationResultTrigger,
    RevocationResultStatus,
    TakeOverTypeModel,
    TakeOverTypeModelOptions,
    TakeOverTypeModelTakeOverMethod,
    TakeOverTypeModelTakeOverMethodIsOpenIdConnectOptions,
    TakeOverTypeModelTakeOverMethodIsIssuedCodeOptions,
    OpenIdConnectSetting,
    OpenIdConnectSettingOptions,
    IssuedCodeSetting,
    IssuedCodeSettingOptions,
    ScopeValue,
    ScopeValueOptions,
    PlatformUser,
    PlatformUserOptions,
    BanStatus,
    BanStatusOptions,
    AccountDeletionSetting,
    AccountDeletionSettingOptions,
    AccountDeletionSettingLoginDuringGracePeriod,
    AccountDeletionSettingCleanUserDataScope,
    RevocationSetting,
    RevocationSettingOptions,
    TransactionSettingV2,
    TransactionSettingV2Options,
    CurrentMasterData,
}