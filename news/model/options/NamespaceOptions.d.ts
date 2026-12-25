import LogSetting from "../../../core/model/LogSetting";
export interface NamespaceOptions {
    description?: string | null;
    maxPatternCount?: number | null;
    logSetting?: LogSetting | null;
}
