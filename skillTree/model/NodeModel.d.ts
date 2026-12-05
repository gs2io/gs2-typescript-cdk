import { ConsumeAction } from "../../core/model";
import { NodeModelOptions } from "./options/NodeModelOptions";
export default class NodeModel {
    private readonly name;
    private readonly releaseConsumeActions;
    private readonly metadata;
    private readonly releaseVerifyActions;
    private readonly premiseNodeNames;
    constructor(name: string, releaseConsumeActions: ConsumeAction[], options?: NodeModelOptions | null);
    properties(): {
        [name: string]: any;
    };
}
