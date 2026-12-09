export declare class StarIO10DiagInfoUpload {
    private static _instance;
    private constructor();
    static get instance(): StarIO10DiagInfoUpload;
    get isEnabled(): Promise<boolean>;
    set isEnabled(isEnabled: boolean);
}
