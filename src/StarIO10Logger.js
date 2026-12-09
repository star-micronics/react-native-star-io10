import { NativeModules } from "react-native";
import { NativeObject } from "./NativeObject";
import { StarIO10ErrorFactory } from "./star-io10-error/StarIO10ErrorFactory";
import { version } from "../package.json";
export class StarIO10Logger extends NativeObject {
    static _instance;
    _sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    constructor() {
        super();
    }
    static get instance() {
        if (this._instance == null) {
            this._instance = new StarIO10Logger();
        }
        return this._instance;
    }
    async start() {
        await this._initNativeObject();
        await NativeModules.StarIO10LoggerWrapper.start().catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
    }
    async stop() {
        await this._initNativeObject();
        await NativeModules.StarIO10LoggerWrapper.stop().catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
    }
    async _initNativeObjectImpl() {
        await NativeModules.StarIO10LoggerWrapper.appendHeader(`- React Native Wrapper Version: ${version}`);
        await this._sleep(100);
        return `dammy`;
    }
    async _disposeNativeObjectImpl() { }
}
