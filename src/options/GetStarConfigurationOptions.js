const Brand = Symbol("GetStarConfigurationOptions");
export class GetStarConfigurationOptions {
    [Brand] = true;
    timeout = 10_000;
    password = undefined;
    toString() {
        return `timeout: ${this.timeout} `;
    }
}
