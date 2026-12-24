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
import TransactionSetting from "../../../core/model/TransactionSetting";
import TransactionSettingV2 from "../TransactionSettingV2";
import ScriptSetting from "../../../core/model/ScriptSetting";
import AccountDeletionSetting from "../AccountDeletionSetting";
import RevocationSetting from "../RevocationSetting";
import LogSetting from "../../../core/model/LogSetting";

export interface NamespaceOptions {
    description?: string|null;
    /** @deprecated */
    transactionSetting?: TransactionSetting|null;
    transactionSettingV2?: TransactionSettingV2|null;
    changePasswordIfTakeOver?: boolean|null;
    differentUserIdForLoginAndDataRetention?: boolean|null;
    createAccountScript?: ScriptSetting|null;
    authenticationScript?: ScriptSetting|null;
    createTakeOverScript?: ScriptSetting|null;
    doTakeOverScript?: ScriptSetting|null;
    banScript?: ScriptSetting|null;
    unBanScript?: ScriptSetting|null;
    accountDeletionSetting?: AccountDeletionSetting|null;
    requestDeletionScript?: ScriptSetting|null;
    cancelDeletionScript?: ScriptSetting|null;
    executeDeletionScript?: ScriptSetting|null;
    revocationSetting?: RevocationSetting|null;
    logSetting?: LogSetting|null;
}

