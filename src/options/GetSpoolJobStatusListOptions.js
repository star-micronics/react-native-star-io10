const Brand = Symbol("GetSpoolJobStatusListOptions");
export class GetSpoolJobStatusListOptions {
    [Brand] = true;
    timeout = 5_000;
    toString() {
        return `timeout: ${this.timeout} `;
    }
}
