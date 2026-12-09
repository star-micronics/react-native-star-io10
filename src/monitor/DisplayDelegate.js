export class DisplayDelegate {
    _onEventSet = () => { };
    _onConnected = () => { };
    _onDisconnected = () => { };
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
}
