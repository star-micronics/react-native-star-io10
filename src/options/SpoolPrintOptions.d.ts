declare const Brand: unique symbol;
export declare class SpoolPrintOptions {
    private readonly [Brand];
    timeout: number;
    template: string | undefined;
    toString(): string;
}
export {};
