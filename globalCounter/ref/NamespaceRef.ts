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

import {GetAttr, Join} from "../../core/func";
import CounterModelRef from "./CounterModelRef";
import CounterRef from "./CounterRef";
import IncreaseByUserId from "../stampSheet/IncreaseByUserId";
import CountUpByUserId from "../stampSheet/CountUpByUserId";
import DecreaseByUserId from "../stampSheet/DecreaseByUserId";
import MarkReceivedByUserId from "../stampSheet/MarkReceivedByUserId";
import VerifyCounterValueByUserId from "../stampSheet/VerifyCounterValueByUserId";
import { CounterVerifyType } from "../stampSheet/enums/CounterVerifyType";
import VerifyContributionByUserId from "../stampSheet/VerifyContributionByUserId";
import { ContributionVerifyType } from "../stampSheet/enums/ContributionVerifyType";

export default class NamespaceRef {
    private readonly namespaceName: string;

    public constructor(
        namespaceName: string,
    ) {
        this.namespaceName = namespaceName;
    }

    public counterModel(
        counterName: string,
    ): CounterModelRef {
        return new CounterModelRef(
            this.namespaceName,
            counterName,
        );
    }

    public increase(
        counterName: string,
        value: number,
        targetId: string|null = null,
        userId: string = "#{userId}",
    ): IncreaseByUserId {
        return new IncreaseByUserId(
            this.namespaceName,
            counterName,
            value,
            targetId,
            userId,
        );
    }

    public countUp(
        counterName: string,
        targetId: string|null = null,
        countUpValue: number|null = null,
        userId: string = "#{userId}",
    ): CountUpByUserId {
        return new CountUpByUserId(
            this.namespaceName,
            counterName,
            targetId,
            countUpValue,
            userId,
        );
    }

    public decrease(
        counterName: string,
        value: number,
        targetId: string|null = null,
        userId: string = "#{userId}",
    ): DecreaseByUserId {
        return new DecreaseByUserId(
            this.namespaceName,
            counterName,
            value,
            targetId,
            userId,
        );
    }

    public markReceived(
        counterName: string,
        threshold: number,
        targetId: string|null = null,
        season: number|null = null,
        userId: string = "#{userId}",
    ): MarkReceivedByUserId {
        return new MarkReceivedByUserId(
            this.namespaceName,
            counterName,
            threshold,
            targetId,
            season,
            userId,
        );
    }

    public verifyCounterValue(
        counterName: string,
        verifyType: CounterVerifyType,
        targetId: string|null = null,
        value: number|null = null,
        multiplyValueSpecifyingQuantity: boolean|null = null,
        userId: string = "#{userId}",
    ): VerifyCounterValueByUserId {
        return new VerifyCounterValueByUserId(
            this.namespaceName,
            counterName,
            verifyType,
            targetId,
            value,
            multiplyValueSpecifyingQuantity,
            userId,
        );
    }

    public verifyContribution(
        counterName: string,
        verifyType: ContributionVerifyType,
        targetId: string|null = null,
        value: number|null = null,
        multiplyValueSpecifyingQuantity: boolean|null = null,
        userId: string = "#{userId}",
    ): VerifyContributionByUserId {
        return new VerifyContributionByUserId(
            this.namespaceName,
            counterName,
            verifyType,
            targetId,
            value,
            multiplyValueSpecifyingQuantity,
            userId,
        );
    }

    public grn(
    ): string {
        return new Join(
            ":",
            [
                "grn",
                "gs2",
                GetAttr.region(
                ).str(
                ),
                GetAttr.ownerId(
                ).str(
                ),
                "globalCounter",
                this.namespaceName,
            ],
        ).str(
        );
    }
}
