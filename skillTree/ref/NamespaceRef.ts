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
import NodeModelRef from "./NodeModelRef";
import MarkReleaseByUserId from "../stampSheet/MarkReleaseByUserId";
import { AcquireAction } from "../../core/model";
import MarkResetByUserId from "../stampSheet/MarkResetByUserId";
import VerifyStatusByUserId from "../stampSheet/VerifyStatusByUserId";
import { StatusVerifyType } from "../stampSheet/enums/StatusVerifyType";

export default class NamespaceRef {
    private readonly namespaceName: string;

    public constructor(
        namespaceName: string,
    ) {
        this.namespaceName = namespaceName;
    }

    public nodeModel(
        nodeModelName: string,
    ): NodeModelRef {
        return new NodeModelRef(
            this.namespaceName,
            nodeModelName,
        );
    }

    public markRelease(
        propertyId: string,
        nodeModelNames: string[],
        revertAcquireActions: AcquireAction[]|null = null,
        userId: string = "#{userId}",
    ): MarkReleaseByUserId {
        return new MarkReleaseByUserId(
            this.namespaceName,
            propertyId,
            nodeModelNames,
            revertAcquireActions,
            userId,
        );
    }

    public markReset(
        propertyId: string,
        expectedRevision: number|null = null,
        userId: string = "#{userId}",
    ): MarkResetByUserId {
        return new MarkResetByUserId(
            this.namespaceName,
            propertyId,
            expectedRevision,
            userId,
        );
    }

    public verifyStatus(
        propertyId: string,
        nodeModelName: string,
        verifyType: StatusVerifyType,
        userId: string = "#{userId}",
    ): VerifyStatusByUserId {
        return new VerifyStatusByUserId(
            this.namespaceName,
            propertyId,
            nodeModelName,
            verifyType,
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
                "skillTree",
                this.namespaceName,
            ],
        ).str(
        );
    }
}
