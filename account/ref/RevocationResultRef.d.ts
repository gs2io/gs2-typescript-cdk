export default class RevocationResultRef {
    private readonly namespaceName;
    private readonly scheduleKey;
    constructor(namespaceName: string, scheduleKey: string);
    grn(): string;
}
