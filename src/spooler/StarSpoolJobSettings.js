export class StarSpoolJobSettings {
    _isRetryEnabled = true;
    _timeout = 0;
    _note = "";
    get isRetryEnabled() {
        return this._isRetryEnabled;
    }
    get timeout() {
        return this._timeout;
    }
    get note() {
        return this._note;
    }
    constructor(isRetryEnabled, timeout, note = "") {
        this._isRetryEnabled = isRetryEnabled;
        if (timeout < 0) {
            this._timeout = 0;
        }
        else if (3600 < timeout) {
            this._timeout = 3600;
        }
        else {
            this._timeout = timeout;
        }
        this._note = note;
    }
}
