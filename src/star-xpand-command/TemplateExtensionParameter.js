export class TemplateExtensionParameter {
    _enableArrayFieldData = false;
    get enableArrayFieldData() {
        return this._enableArrayFieldData;
    }
    setEnableArrayFieldData(enableArrayFieldData) {
        this._enableArrayFieldData = enableArrayFieldData;
        return this;
    }
}
