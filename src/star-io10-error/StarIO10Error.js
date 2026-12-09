import { StarIO10ErrorCode } from "./StarIO10ErrorCode";
export class StarIO10Error extends Error {
    _errorCode;
    get errorCode() {
        return this._errorCode;
    }
    constructor(message, errorCode = StarIO10ErrorCode.None) {
        super(message);
        this.name = this.typeName;
        this._errorCode = errorCode;
    }
    get typeName() {
        return "StarIO10Error";
    }
}
