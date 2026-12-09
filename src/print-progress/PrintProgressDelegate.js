export class PrintProgressDelegate {
    _onEventSet = () => { };
    _onPrintProgress = () => { };
    _onWaitingForPrinterReady = () => { };
    _onPrintError = () => { };
    set onPrintProgress(value) {
        this._onPrintProgress = value;
        this._onEventSet();
    }
    get onPrintProgress() {
        return this._onPrintProgress;
    }
    set onWaitingForPrinterReady(value) {
        this._onWaitingForPrinterReady = value;
        this._onEventSet();
    }
    get onWaitingForPrinterReady() {
        return this._onWaitingForPrinterReady;
    }
    set onPrintError(value) {
        this._onPrintError = value;
        this._onEventSet();
    }
    get onPrintError() {
        return this._onPrintError;
    }
}
