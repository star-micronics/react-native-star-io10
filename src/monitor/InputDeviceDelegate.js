export class InputDeviceDelegate {
    _onEventSet = () => { };
    _onConnected = () => { };
    _onDisconnected = () => { };
    _onDataReceived = () => { };
    onCommunicationError = () => { };
    set onConnected(value) {
        this._onConnected = value;
        this._onEventSet();
    }
    get onConnected() {
        return this._onConnected;
    }
    set onDisconnected(value) {
        this._onDisconnected = value;
        this._onEventSet();
    }
    get onDisconnected() {
        return this._onDisconnected;
    }
    set onDataReceived(value) {
        this._onDataReceived = value;
        this._onEventSet();
    }
    get onDataReceived() {
        return this._onDataReceived;
    }
}
