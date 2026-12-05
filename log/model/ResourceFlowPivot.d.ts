import { ResourceFlowPivotOptions } from "./options/ResourceFlowPivotOptions";
import { ResourceFlowPivotPivotType } from "./enums/ResourceFlowPivotPivotType";
export default class ResourceFlowPivot {
    private readonly pivotType;
    private readonly key;
    private readonly units;
    constructor(pivotType: ResourceFlowPivotPivotType, key: string, units: number, options?: ResourceFlowPivotOptions | null);
    properties(): {
        [name: string]: any;
    };
}
