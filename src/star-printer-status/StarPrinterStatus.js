import { StarPrinterStatusDetail } from "./StarPrinterStatusDetail";
export class StarPrinterStatus {
    _hasError = true;
    _coverOpen = false;
    _drawerOpenCloseSignal = false;
    _paperEmpty = false;
    _paperNearEmpty = false;
    _detail = new StarPrinterStatusDetail();
    _reserved = new Map();
    get hasError() {
        return this._hasError;
    }
    get coverOpen() {
        return this._coverOpen;
    }
    get drawerOpenCloseSignal() {
        return this._drawerOpenCloseSignal;
    }
    get paperEmpty() {
        return this._paperEmpty;
    }
    get paperNearEmpty() {
        return this._paperNearEmpty;
    }
    get detail() {
        return this._detail;
    }
    get reserved() {
        return this._reserved;
    }
}
