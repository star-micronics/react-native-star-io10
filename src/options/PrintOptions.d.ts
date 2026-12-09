declare const Brand: unique symbol;
export declare class PrintOptions {
    private readonly [Brand];
    timeout: number;
    template: string | undefined;
    enableCheckStatus: boolean;
    requestId: string | undefined;
    toString(): string;
}
export {};
