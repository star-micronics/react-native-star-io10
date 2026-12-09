export class StarIO10ErrorDetail {
    _autoSwitchInterfaceOpenErrors;
    get autoSwitchInterfaceOpenErrors() {
        return this._autoSwitchInterfaceOpenErrors;
    }
    constructor(openErrors = undefined) {
        this._autoSwitchInterfaceOpenErrors = openErrors;
    }
}
