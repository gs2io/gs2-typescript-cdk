import { MasterDataTargetOptions } from "./options/MasterDataTargetOptions";
export default class MasterDataTarget {
    private readonly service;
    private readonly namespaceName;
    constructor(service: string, namespaceName: string, options?: MasterDataTargetOptions | null);
    properties(): {
        [name: string]: any;
    };
}
