import { ConsumeAction } from "../../core/model";
import ConsumeCount from "../model/ConsumeCount";
export default class ConsumeSimpleItemsByUserId extends ConsumeAction {
    private readonly namespaceName;
    private readonly inventoryName;
    private readonly userId;
    private readonly consumeCounts;
    private readonly ignoreBuff;
    private readonly timeOffsetToken;
    constructor(namespaceName: string, inventoryName: string, consumeCounts: ConsumeCount[], ignoreBuff?: boolean | null, timeOffsetToken?: string | null, userId?: string);
    request(): {
        [name: string]: any;
    };
    action(): string;
}
