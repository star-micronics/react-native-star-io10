const Brand = Symbol("SetStarConfigurationOptions");
export class SetStarConfigurationOptions {
    [Brand] = true;
    timeout = 90_000;
    toString() {
        return `timeout: ${this.timeout} `;
    }
}
