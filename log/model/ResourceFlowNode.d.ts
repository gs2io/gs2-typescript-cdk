import { ResourceFlowNodeOptions } from "./options/ResourceFlowNodeOptions";
import { ResourceFlowNodeKind } from "./enums/ResourceFlowNodeKind";
export default class ResourceFlowNode {
    private readonly column;
    private readonly kind;
    private readonly key;
    constructor(column: number, kind: ResourceFlowNodeKind, options?: ResourceFlowNodeOptions | null);
    properties(): {
        [name: string]: any;
    };
}
