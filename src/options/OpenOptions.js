const Brand = Symbol("OpenOptions");
export class OpenOptions {
    [Brand] = true;
    timeout = 10_000;
    toString() {
        return `timeout: ${this.timeout} `;
    }
}
