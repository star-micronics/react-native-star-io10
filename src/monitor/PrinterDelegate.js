export class PrinterDelegate {
    _onEventSet = () => { };
    _onReady = () => { };
    _onError = () => { };
    _onPaperReady = () => { };
    _onPaperNearEmpty = () => { };
    _onPaperEmpty = () => { };
    _onCoverOpened = () => { };
    _onCoverClosed = () => { };
    onCommunicationError = () => { };
    set onReady(value) {
        this._onReady = value;
        this._onEventSet();
    }
    get onReady() {
        return this._onReady;
    }
    set onError(value) {
        this._onError = value;
        this._onEventSet();
    }
    get onError() {
        return this._onError;
    }
    set onPaperReady(value) {
        this._onPaperReady = value;
        this._onEventSet();
    }
    get onPaperReady() {
        return this._onPaperReady;
    }
    set onPaperNearEmpty(value) {
        this._onPaperNearEmpty = value;
        this._onEventSet();
    }
    get onPaperNearEmpty() {
        return this._onPaperNearEmpty;
    }
    set onPaperEmpty(value) {
        this._onPaperEmpty = value;
        this._onEventSet();
    }
    get onPaperEmpty() {
        return this._onPaperEmpty;
    }
    set onCoverOpened(value) {
        this._onCoverOpened = value;
        this._onEventSet();
    }
    get onCoverOpened() {
        return this._onCoverOpened;
    }
    set onCoverClosed(value) {
        this._onCoverClosed = value;
        this._onEventSet();
    }
    get onCoverClosed() {
        return this._onCoverClosed;
    }
}
