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

import {GetAttr, Join} from "../../core/func";
import VerifyCounterValueByUserId from "../stampSheet/VerifyCounterValueByUserId";
import { CounterVerifyType } from "../stampSheet/enums/CounterVerifyType";

export default class CounterRef {
    private readonly namespaceName: string;
    private readonly counterName: string;
    private readonly targetId: string;
    private readonly season: number;

    public constructor(
        namespaceName: string,
        counterName: string,
        targetId: string,
        season: number,
    ) {
        this.namespaceName = namespaceName;
        this.counterName = counterName;
        this.targetId = targetId;
        this.season = season;
    }

    public verifyCounterValue(
        verifyType: CounterVerifyType,
        value: number|null = null,
        multiplyValueSpecifyingQuantity: boolean|null = null,
        userId: string = "#{userId}",
    ): VerifyCounterValueByUserId {
        return new VerifyCounterValueByUserId(
            this.namespaceName,
            this.counterName,
            verifyType,
            this.targetId,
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
                "counter",
                this.counterName,
                this.targetId,
                this.season.toString(),
            ],
        ).str(
        );
    }
}
