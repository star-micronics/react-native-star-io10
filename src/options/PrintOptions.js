const Brand = Symbol("PrintOptions");
export class PrintOptions {
    [Brand] = true;
    timeout = 30000;
    template = undefined;
    enableCheckStatus = true;
    requestId = undefined;
    toString() {
        return (`timeout: ${this.timeout} ` +
            `, template: ` +
            (this.template ?? "undefined") +
            `, enableCheckStatus: ${this.enableCheckStatus} ` +
            `, requestId: ` +
            (this.requestId ?? "undefined"));
    }
}
