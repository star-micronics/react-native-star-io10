export class DrawerDelegate {
    _onEventSet = () => { };
    _onOpenCloseSignalSwitched = () => { };
    _onStatusChanged = () => { };
    onCommunicationError = () => { };
    set onOpenCloseSignalSwitched(value) {
        this._onOpenCloseSignalSwitched = value;
        this._onEventSet();
    }
    get onOpenCloseSignalSwitched() {
        return this._onOpenCloseSignalSwitched;
    }
    set onStatusChanged(value) {
        this._onStatusChanged = value;
        this._onEventSet();
    }
    get onStatusChanged() {
        return this._onStatusChanged;
    }
}
