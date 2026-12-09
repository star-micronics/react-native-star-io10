import { Lock } from "./Lock";
export class NativeObject {
    _nativeObject;
    _lock = new Lock();
    async _initNativeObject() {
        await this._lock.lock();
        if (this._nativeObject == null) {
            this._nativeObject = await this._initNativeObjectImpl();
        }
        this._lock.unlock();
    }
    async _disposeNativeObject() {
        await this._lock.lock();
        if (this._nativeObject != null) {
            await this._disposeNativeObjectImpl(this._nativeObject);
            this._nativeObject = undefined;
        }
        this._lock.unlock();
    }
    static _getEventParams(params) {
        let result;
        if (params instanceof Array) {
            result = params[0];
        }
        else {
            result = params;
        }
        return result;
    }
}
