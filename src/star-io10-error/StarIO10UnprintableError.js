import { StarIO10Error } from "./StarIO10Error";
export class StarIO10UnprintableError extends StarIO10Error {
    _status;
    get status() {
        return this._status;
    }
    constructor(message, errorCode, status) {
        super(message, errorCode);
        this._status = status;
    }
    get typeName() {
        return "StarIO10UnprintableError";
    }
}
