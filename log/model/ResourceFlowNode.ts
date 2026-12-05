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
import { ResourceFlowNodeOptions } from "./options/ResourceFlowNodeOptions";
import { ResourceFlowNodeKind } from "./enums/ResourceFlowNodeKind";

export default class ResourceFlowNode {
    private readonly column: number;
    private readonly kind: ResourceFlowNodeKind;
    private readonly key: string|null = null;

    public constructor(
        column: number,
        kind: ResourceFlowNodeKind,
        options: ResourceFlowNodeOptions|null = null,
    ) {
        this.column = column;
        this.kind = kind;
        this.key = options?.key ?? null;
    }

    public properties(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

        if (this.column != null) {
            properties["column"] = this.column;
        }
        if (this.kind != null) {
            properties["kind"] = this.kind;
        }
        if (this.key != null) {
            properties["key"] = this.key;
        }

        return properties;
    }
}
