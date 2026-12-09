import { NativeModules } from "react-native";
import { StarIO10ErrorFactory } from "./star-io10-error/StarIO10ErrorFactory";
export class StarIO10DiagInfoUpload {
    static _instance;
    constructor() { }
    static get instance() {
        if (this._instance == null) {
            this._instance = new StarIO10DiagInfoUpload();
        }
        return this._instance;
    }
    get isEnabled() {
        return NativeModules.StarIO10DiagInfoUploadWrapper.getIsEnabled().catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
    }
    set isEnabled(isEnabled) {
        NativeModules.StarIO10DiagInfoUploadWrapper.setIsEnabled(isEnabled).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
    }
}
