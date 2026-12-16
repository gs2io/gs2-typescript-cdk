import { MasterDataEntryOptions } from "./options/MasterDataEntryOptions";
export default class MasterDataEntry {
    private readonly service;
    private readonly namespaceName;
    private readonly kind;
    private readonly payload;
    constructor(service: string, namespaceName: string, kind: string, payload: string, options?: MasterDataEntryOptions | null);
    properties(): {
        [name: string]: any;
    };
}
