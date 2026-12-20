import { CdkResource, Stack } from "../../core/model";
import CounterModel from "./CounterModel";
export default class CurrentMasterData extends CdkResource {
    private readonly version;
    private readonly namespaceName;
    private readonly counterModels;
    constructor(stack: Stack, namespaceName: string, counterModels: CounterModel[]);
    alternateKeys(): string;
    resourceType(): string;
    properties(): {
        [name: string]: any;
    };
}
