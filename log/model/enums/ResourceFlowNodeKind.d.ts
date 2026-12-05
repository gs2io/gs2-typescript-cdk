export declare const ResourceFlowNodeKind: {
    readonly PIVOT: "pivot";
    readonly RESOURCE: "resource";
    readonly PROCESS: "process";
    readonly RESOURCE_GROUP: "resourceGroup";
    readonly PROCESS_GROUP: "processGroup";
    readonly OTHER: "other";
    readonly NOTHING: "nothing";
    readonly BALANCE: "balance";
    readonly CONTEXT: "context";
    readonly CONTEXT_GROUP: "contextGroup";
};
export type ResourceFlowNodeKind = typeof ResourceFlowNodeKind[keyof typeof ResourceFlowNodeKind];
