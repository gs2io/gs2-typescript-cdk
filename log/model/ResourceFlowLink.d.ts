import { ResourceFlowLinkOptions } from "./options/ResourceFlowLinkOptions";
export default class ResourceFlowLink {
    private readonly source;
    private readonly target;
    private readonly value;
    private readonly units;
    private readonly amount;
    constructor(source: number, target: number, value: number, units: number, options?: ResourceFlowLinkOptions | null);
    properties(): {
        [name: string]: any;
    };
}
