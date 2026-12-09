const Brand = Symbol("GetStatusOptions");
export class GetStatusOptions {
    [Brand] = true;
    timeout = 5000;
    toString() {
        return `timeout: ${this.timeout} `;
    }
}
