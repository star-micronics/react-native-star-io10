import { NativeModules, NativeEventEmitter, } from "react-native";
import { NativeObject } from "../NativeObject";
import { StarConnectionSettings } from "../StarConnectionSettings";
import { StarPrinter } from "../StarPrinter";
import { StarIO10ErrorFactory } from "../star-io10-error/StarIO10ErrorFactory";
import { StarPrinterInformation } from "../star-printer-information/StarPrinterInformation";
const eventEmitter = new NativeEventEmitter(NativeModules.StarDeviceDiscoveryManagerWrapper);
export class StarDeviceDiscoveryManager extends NativeObject {
    _eventSubscriptions = [];
    _interfaceTypes;
    _discoveryStarting = false;
    discoveryTime = -1;
    isEnabledFindSameDevice = false;
    onPrinterFound = () => { };
    onDiscoveryFinished = () => { };
    constructor(_interfaceTypes, _nativeObject) {
        super();
        this._interfaceTypes = _interfaceTypes;
        this._nativeObject = _nativeObject;
    }
    async startDiscovery() {
        await this._initNativeObject();
        this._discoveryStarting = true;
        if (this._eventSubscriptions.length == 0) {
            this._eventSubscriptions.push(eventEmitter.addListener("PrinterFound", (params) => {
                let actualPrams = NativeObject._getEventParams(params);
                if (this._nativeObject === actualPrams.identifier) {
                    let settings = new StarConnectionSettings();
                    settings.interfaceType = actualPrams.interfaceType;
                    settings.identifier = actualPrams.connectionIdentifier;
                    let information = new StarPrinterInformation();
                    information._model = actualPrams.model;
                    information._emulation = actualPrams.emulation;
                    information._reserved = new Map(Object.entries(actualPrams.reserved));
                    information._detail._lan._macAddress =
                        actualPrams.macAddress ?? undefined;
                    information._detail._lan._ipAddress =
                        actualPrams.ipAddress ?? undefined;
                    information._detail._lan._uniqueId =
                        actualPrams.uniqueId ?? undefined;
                    information.detail._bluetooth._portName =
                        actualPrams.bluetoothPortName ?? undefined;
                    information.detail._bluetooth._serialNumber =
                        actualPrams.bluetoothSerialNumber ?? undefined;
                    information._detail._bluetooth._address =
                        actualPrams.bluetoothAddress ?? undefined;
                    information._detail._bluetooth._deviceName =
                        actualPrams.bluetoothDeviceName ?? undefined;
                    information.detail._bluetoothLE._address =
                        actualPrams.bluetoothLEAddress ?? undefined;
                    information.detail._bluetoothLE._deviceName =
                        actualPrams.bluetoothLEDeviceName ?? undefined;
                    information.detail._bluetoothLE._rssi =
                        actualPrams.bluetoothLERssi ?? undefined;
                    information.detail._usb._portName =
                        actualPrams.usbPortName ?? undefined;
                    information.detail._usb._productSerialNumber =
                        actualPrams.productSerialNumber ?? undefined;
                    information.detail._usb._usbSerialNumber =
                        actualPrams.usbSerialNumber ?? undefined;
                    let printer = new StarPrinter(settings);
                    printer._information = information;
                    this.onPrinterFound(printer);
                }
            }, this));
            this._eventSubscriptions.push(eventEmitter.addListener("DiscoveryFinished", async (params) => {
                let actualPrams = NativeObject._getEventParams(params);
                if (this._nativeObject === actualPrams.identifier) {
                    this.onDiscoveryFinished();
                    if (!this._discoveryStarting) {
                        await this._disposeNativeObject();
                        for (let eventSubscription of this._eventSubscriptions) {
                            eventSubscription.remove();
                        }
                        this._eventSubscriptions = [];
                    }
                }
            }, this));
        }
        await NativeModules.StarDeviceDiscoveryManagerWrapper.startDiscovery(this._nativeObject, this.discoveryTime, this.isEnabledFindSameDevice).catch(async (nativeError) => {
            this._discoveryStarting = false;
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
        this._discoveryStarting = false;
    }
    async stopDiscovery() {
        await this._initNativeObject();
        await NativeModules.StarDeviceDiscoveryManagerWrapper.stopDiscovery(this._nativeObject).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
    }
    async _initNativeObjectImpl() {
        return await NativeModules.StarDeviceDiscoveryManagerWrapper.init(this._interfaceTypes);
    }
    async _disposeNativeObjectImpl(nativeObject) {
        await NativeModules.StarDeviceDiscoveryManagerWrapper.dispose(nativeObject);
    }
}
