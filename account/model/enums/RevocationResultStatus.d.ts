export declare const RevocationResultStatus: {
    readonly REVOKED: "revoked";
    readonly FAILED: "failed";
    readonly DISCARDED: "discarded";
};
export type RevocationResultStatus = typeof RevocationResultStatus[keyof typeof RevocationResultStatus];
