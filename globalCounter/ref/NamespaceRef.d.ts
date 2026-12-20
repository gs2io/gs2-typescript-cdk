import CounterModelRef from "./CounterModelRef";
import IncreaseByUserId from "../stampSheet/IncreaseByUserId";
import CountUpByUserId from "../stampSheet/CountUpByUserId";
import DecreaseByUserId from "../stampSheet/DecreaseByUserId";
import MarkReceivedByUserId from "../stampSheet/MarkReceivedByUserId";
import VerifyCounterValueByUserId from "../stampSheet/VerifyCounterValueByUserId";
import { CounterVerifyType } from "../stampSheet/enums/CounterVerifyType";
import VerifyContributionByUserId from "../stampSheet/VerifyContributionByUserId";
import { ContributionVerifyType } from "../stampSheet/enums/ContributionVerifyType";
export default class NamespaceRef {
    private readonly namespaceName;
    constructor(namespaceName: string);
    counterModel(counterName: string): CounterModelRef;
    increase(counterName: string, value: number, targetId?: string | null, userId?: string): IncreaseByUserId;
    countUp(counterName: string, targetId?: string | null, countUpValue?: number | null, userId?: string): CountUpByUserId;
    decrease(counterName: string, value: number, targetId?: string | null, userId?: string): DecreaseByUserId;
    markReceived(counterName: string, threshold: number, targetId?: string | null, season?: number | null, userId?: string): MarkReceivedByUserId;
    verifyCounterValue(counterName: string, verifyType: CounterVerifyType, targetId?: string | null, value?: number | null, multiplyValueSpecifyingQuantity?: boolean | null, userId?: string): VerifyCounterValueByUserId;
    verifyContribution(counterName: string, verifyType: ContributionVerifyType, targetId?: string | null, value?: number | null, multiplyValueSpecifyingQuantity?: boolean | null, userId?: string): VerifyContributionByUserId;
    grn(): string;
}
