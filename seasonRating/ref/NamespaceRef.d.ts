import SeasonModelRef from "./SeasonModelRef";
import MarkSeasonRewardReceivedByUserId from "../stampSheet/MarkSeasonRewardReceivedByUserId";
export default class NamespaceRef {
    private readonly namespaceName;
    constructor(namespaceName: string);
    seasonModel(seasonName: string): SeasonModelRef;
    markSeasonRewardReceived(seasonName: string, userId?: string): MarkSeasonRewardReceivedByUserId;
    grn(): string;
}
