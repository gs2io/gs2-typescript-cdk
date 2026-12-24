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
import ScopeValue from "./ScopeValue";
import { OpenIdConnectSettingOptions } from "./options/OpenIdConnectSettingOptions";

export default class OpenIdConnectSetting {
    private readonly configurationPath: string;
    private readonly clientId: string;
    private readonly allowedClientIds: string[]|null = null;
    private readonly clientSecret: string|null = null;
    private readonly appleTeamId: string|null = null;
    private readonly appleKeyId: string|null = null;
    private readonly applePrivateKeyPem: string|null = null;
    private readonly doneEndpointUrl: string|null = null;
    private readonly additionalScopeValues: ScopeValue[]|null = null;
    private readonly additionalReturnValues: string[]|null = null;

    public constructor(
        configurationPath: string,
        clientId: string,
        options: OpenIdConnectSettingOptions|null = null,
    ) {
        this.configurationPath = configurationPath;
        this.clientId = clientId;
        this.allowedClientIds = options?.allowedClientIds ?? null;
        this.clientSecret = options?.clientSecret ?? null;
        this.appleTeamId = options?.appleTeamId ?? null;
        this.appleKeyId = options?.appleKeyId ?? null;
        this.applePrivateKeyPem = options?.applePrivateKeyPem ?? null;
        this.doneEndpointUrl = options?.doneEndpointUrl ?? null;
        this.additionalScopeValues = options?.additionalScopeValues ?? null;
        this.additionalReturnValues = options?.additionalReturnValues ?? null;
    }

    public properties(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

        if (this.configurationPath != null) {
            properties["configurationPath"] = this.configurationPath;
        }
        if (this.clientId != null) {
            properties["clientId"] = this.clientId;
        }
        if (this.allowedClientIds != null) {
            properties["allowedClientIds"] = this.allowedClientIds;
        }
        if (this.clientSecret != null) {
            properties["clientSecret"] = this.clientSecret;
        }
        if (this.appleTeamId != null) {
            properties["appleTeamId"] = this.appleTeamId;
        }
        if (this.appleKeyId != null) {
            properties["appleKeyId"] = this.appleKeyId;
        }
        if (this.applePrivateKeyPem != null) {
            properties["applePrivateKeyPem"] = this.applePrivateKeyPem;
        }
        if (this.doneEndpointUrl != null) {
            properties["doneEndpointUrl"] = this.doneEndpointUrl;
        }
        if (this.additionalScopeValues != null) {
            properties["additionalScopeValues"] = this.additionalScopeValues.map(v => v.properties(
                ));
        }
        if (this.additionalReturnValues != null) {
            properties["additionalReturnValues"] = this.additionalReturnValues;
        }

        return properties;
    }
}
