const Brand = Symbol("SpoolPrintOptions");
export class SpoolPrintOptions {
    [Brand] = true;
    timeout = 30000;
    template = undefined;
    toString() {
        return (`timeout: ${this.timeout} ` +
            `, template: ` +
            (this.template ?? "undefined"));
    }
}
