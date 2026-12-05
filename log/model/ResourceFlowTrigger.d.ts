import { ResourceFlowTriggerOptions } from "./options/ResourceFlowTriggerOptions";
export default class ResourceFlowTrigger {
    private readonly key;
    private readonly count;
    constructor(key: string, count: number, options?: ResourceFlowTriggerOptions | null);
    properties(): {
        [name: string]: any;
    };
}
