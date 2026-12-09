const Brand = Symbol("GetSpoolJobStatusOptions");
export class GetSpoolJobStatusOptions {
    [Brand] = true;
    timeout = 5_000;
    toString() {
        return `timeout: ${this.timeout} `;
    }
}
