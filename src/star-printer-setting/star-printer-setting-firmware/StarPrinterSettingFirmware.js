import { NativeModules, NativeEventEmitter, } from "react-native";
import { NativeObject } from "../../NativeObject";
import { StarIO10ErrorFactory } from "../../star-io10-error/StarIO10ErrorFactory";
import { FirmwareUpdateDelegate } from "./FirmwareUpdateDelegate";
import { FirmwareUpdateStepFactory } from "./FirmwareUpdateStepFactory";
const eventEmitter = new NativeEventEmitter(NativeModules.StarPrinterSettingFirmwareWrapper);
export class StarPrinterSettingFirmware extends NativeObject {
    _eventSubscriptions = [];
    _updateDelegate = new FirmwareUpdateDelegate();
    _printerIdentifier = undefined;
    _currentVersion = "";
    _latestVersion = undefined;
    _isUpdatable = false;
    get currentVersion() {
        return this._currentVersion;
    }
    get latestVersion() {
        return this._latestVersion;
    }
    get isUpdatable() {
        return this._isUpdatable;
    }
    get updateDelegate() {
        return this._updateDelegate;
    }
    constructor() {
        super();
        this.updateDelegate._onEventSet = async () => {
            this.updateDelegate._onEventSet = () => { };
            await this._initNativeObject();
            await NativeModules.StarPrinterSettingFirmwareWrapper.activateFirmwareUpdateDelegate(this._nativeObject);
        };
        this._eventSubscriptions.push(eventEmitter.addListener("FirmwareUpdateProgress", async (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                let step = await FirmwareUpdateStepFactory.create(actualPrams.firmwareUpdateStep);
                this.updateDelegate.onFirmwareUpdateProgress(step);
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("FirmwareUpdateTransmitComplete", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.updateDelegate.onFirmwareUpdateTransmitComplete();
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("FirmwareUpdateError", async (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                let error = await StarIO10ErrorFactory.create(actualPrams.errorIdentifier);
                this.updateDelegate.onFirmwareUpdateError(error);
            }
        }, this));
    }
    async getCurrentVersion() {
        await this._initNativeObject();
        this._currentVersion =
            await NativeModules.StarPrinterSettingFirmwareWrapper.getCurrentVersion(this._nativeObject).catch(async (nativeError) => {
                let error = await StarIO10ErrorFactory.create(nativeError.code);
                throw error;
            });
        return this._currentVersion;
    }
    async checkVersions() {
        await this._initNativeObject();
        await NativeModules.StarPrinterSettingFirmwareWrapper.checkVersions(this._nativeObject).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
        this._currentVersion =
            await NativeModules.StarPrinterSettingFirmwareWrapper.getCurrentVersionProp(this._nativeObject).catch(async (nativeError) => {
                let error = await StarIO10ErrorFactory.create(nativeError.code);
                throw error;
            });
        this._latestVersion =
            await NativeModules.StarPrinterSettingFirmwareWrapper.getLatestVersionProp(this._nativeObject).catch(async (nativeError) => {
                let error = await StarIO10ErrorFactory.create(nativeError.code);
                throw error;
            });
    }
    async update() {
        await this._initNativeObject();
        await NativeModules.StarPrinterSettingFirmwareWrapper.update(this._nativeObject).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
    }
    async dispose() {
        await this._initNativeObject();
        await this._disposeNativeObject();
        for (let eventSubscription of this._eventSubscriptions) {
            eventSubscription.remove();
        }
        this._eventSubscriptions = [];
    }
    async _initNativeObjectImpl() {
        return await NativeModules.StarPrinterSettingFirmwareWrapper.init(this._printerIdentifier);
    }
    async _disposeNativeObjectImpl(nativeObject) {
        await NativeModules.StarPrinterSettingFirmwareWrapper.dispose(nativeObject);
    }
}
