import VerifyCounterValueByUserId from "../stampSheet/VerifyCounterValueByUserId";
import { CounterVerifyType } from "../stampSheet/enums/CounterVerifyType";
export default class CounterRef {
    private readonly namespaceName;
    private readonly counterName;
    private readonly targetId;
    private readonly season;
    constructor(namespaceName: string, counterName: string, targetId: string, season: number);
    verifyCounterValue(verifyType: CounterVerifyType, value?: number | null, multiplyValueSpecifyingQuantity?: boolean | null, userId?: string): VerifyCounterValueByUserId;
    grn(): string;
}
