export class Lock {
    _locked = false;
    _sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    async lock() {
        while (this._locked) {
            await this._sleep(10);
        }
        this._locked = true;
    }
    unlock() {
        this._locked = false;
    }
}
