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
const func_1 = require("../../core/func");
class CounterShardRef {
    constructor(namespaceName, counterName, targetId, season, generation, shardIndex) {
        this.namespaceName = namespaceName;
        this.counterName = counterName;
        this.targetId = targetId;
        this.season = season;
        this.generation = generation;
        this.shardIndex = shardIndex;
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
            "shard",
            this.generation.toString(),
            this.shardIndex.toString(),
        ]).str();
    }
}
exports.default = CounterShardRef;
//# sourceMappingURL=CounterShardRef.js.map