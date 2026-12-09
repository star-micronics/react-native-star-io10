import { NativeModules, NativeEventEmitter, } from "react-native";
import { NativeObject } from "./NativeObject";
import { StarPrinterInformation } from "./star-printer-information/StarPrinterInformation";
import { StarIO10ErrorFactory } from "./star-io10-error/StarIO10ErrorFactory";
import { StarPrinterStatusFactory } from "./star-printer-status/StarPrinterStatusFactory";
import { PrinterDelegate } from "./monitor/PrinterDelegate";
import { DrawerDelegate } from "./monitor/DrawerDelegate";
import { InputDeviceDelegate } from "./monitor/InputDeviceDelegate";
import { DisplayDelegate } from "./monitor/DisplayDelegate";
import { PrintProgressDelegate } from "./print-progress/PrintProgressDelegate";
import { PrintProgressStepFactory } from "./print-progress/PrintProgressStepFactory";
import { StarSpoolJobSettings } from "./spooler/StarSpoolJobSettings";
import { StarSpoolJobStatusFactory } from "./spooler/StarSpoolJobStatusFactory";
import { StarSpoolJobStatusListFactory } from "./spooler/StarSpoolJobStatusListFactory";
import { StarIO10ErrorDetailFactory } from "./star-io10-error/StarIO10ErrorDetailFactory";
import { StarPrinterSettingFactory } from "./star-printer-setting/StarPrinterSettingFactory";
import { PrintOptions, GetStarConfigurationOptions, } from "./options/index";
const eventEmitter = new NativeEventEmitter(NativeModules.StarPrinterWrapper);
export class StarPrinter extends NativeObject {
    _eventSubscriptions = [];
    _connectionSettings;
    _printerDelegate = new PrinterDelegate();
    _drawerDelegate = new DrawerDelegate();
    _inputDeviceDelegate = new InputDeviceDelegate();
    _displayDelegate = new DisplayDelegate();
    _printProgressDelegate = new PrintProgressDelegate();
    _printProgressEventQueue = Promise.resolve();
    _information = undefined;
    /**
     * @deprecated Use `timeout` of `Options.OpenOptions` passed to `open()` instead.
     */
    openTimeout = 10000;
    /**
     * @deprecated Use `timeout` of `Options.PrintOptions` or `Options.SpoolPrintOptions` instead.
     */
    printTimeout = 30000;
    /**
     * @deprecated Use `timeout` of `Options.GetStatusOptions`, `Options.GetSpoolJobStatusOptions` or `Options.GetSpoolJobStatusListOptions` instead.
     */
    getStatusTimeout = 5000;
    /**
     * @deprecated Use `timeout` of `Options.SetStarConfigurationOptions` or `Options.GetStarConfigurationOptions` instead.
     */
    starConfigurationTimeout = 90000;
    /**
     * @deprecated Use `template` of `Options.PrintOptions` or `Options.SpoolPrintOptions` passed to `print()` instead.
     */
    template = undefined;
    _setting = undefined;
    get information() {
        return this._information;
    }
    get connectionSettings() {
        return this._connectionSettings;
    }
    get setting() {
        return this._setting;
    }
    get printerDelegate() {
        return this._printerDelegate;
    }
    get drawerDelegate() {
        return this._drawerDelegate;
    }
    get inputDeviceDelegate() {
        return this._inputDeviceDelegate;
    }
    get displayDelegate() {
        return this._displayDelegate;
    }
    get printProgressDelegate() {
        return this._printProgressDelegate;
    }
    constructor(connectionSettings) {
        super();
        this._connectionSettings = connectionSettings;
        this.printerDelegate._onEventSet = async () => {
            this.printerDelegate._onEventSet = () => { };
            await this._initNativeObject();
            await NativeModules.StarPrinterWrapper.activatePrinterDelegate(this._nativeObject);
        };
        this.drawerDelegate._onEventSet = async () => {
            this.drawerDelegate._onEventSet = () => { };
            await this._initNativeObject();
            await NativeModules.StarPrinterWrapper.activateDrawerDelegate(this._nativeObject);
        };
        this.inputDeviceDelegate._onEventSet = async () => {
            this.inputDeviceDelegate._onEventSet = () => { };
            await this._initNativeObject();
            await NativeModules.StarPrinterWrapper.activateInputDeviceDelegate(this._nativeObject);
        };
        this.displayDelegate._onEventSet = async () => {
            this.displayDelegate._onEventSet = () => { };
            await this._initNativeObject();
            await NativeModules.StarPrinterWrapper.activateDisplayDelegate(this._nativeObject);
        };
        this.printProgressDelegate._onEventSet = async () => {
            this.printProgressDelegate._onEventSet = () => { };
            await this._initNativeObject();
            await NativeModules.StarPrinterWrapper.activatePrintProgressDelegate(this._nativeObject);
        };
        this._eventSubscriptions.push(eventEmitter.addListener("PrinterCommunicationError", async (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                let error = await StarIO10ErrorFactory.create(actualPrams.errorIdentifier);
                this.printerDelegate.onCommunicationError(error);
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("PrinterReady", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.printerDelegate.onReady();
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("PrinterError", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.printerDelegate.onError();
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("PrinterPaperReady", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.printerDelegate.onPaperReady();
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("PrinterPaperNearEmpty", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.printerDelegate.onPaperNearEmpty();
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("PrinterPaperEmpty", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.printerDelegate.onPaperEmpty();
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("PrinterCoverOpened", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.printerDelegate.onCoverOpened();
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("PrinterCoverClosed", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.printerDelegate.onCoverClosed();
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("DrawerCommunicationError", async (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                let error = await StarIO10ErrorFactory.create(actualPrams.errorIdentifier);
                this.drawerDelegate.onCommunicationError(error);
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("DrawerOpenCloseSignalSwitched", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.drawerDelegate.onOpenCloseSignalSwitched(actualPrams.openCloseSignal);
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("DrawerStatusChanged", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.drawerDelegate.onStatusChanged(actualPrams.drawerStatus);
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("InputDeviceCommunicationError", async (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                let error = await StarIO10ErrorFactory.create(actualPrams.errorIdentifier);
                this.inputDeviceDelegate.onCommunicationError(error);
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("InputDeviceConnected", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.inputDeviceDelegate.onConnected();
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("InputDeviceDisconnected", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.inputDeviceDelegate.onDisconnected();
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("InputDeviceDataReceived", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.inputDeviceDelegate.onDataReceived(actualPrams.data);
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("DisplayCommunicationError", async (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                let error = await StarIO10ErrorFactory.create(actualPrams.errorIdentifier);
                this.displayDelegate.onCommunicationError(error);
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("DisplayConnected", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.displayDelegate.onConnected();
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("DisplayDisconnected", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this.displayDelegate.onDisconnected();
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("PrintProgress", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this._enqueuePrintProgressEvent(async () => {
                    let step = await PrintProgressStepFactory.create(actualPrams.printProgressStep);
                    this.printProgressDelegate.onPrintProgress(step, actualPrams.requestId ?? undefined);
                });
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("PrintWaitingForPrinterReady", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this._enqueuePrintProgressEvent(async () => {
                    let status = await StarPrinterStatusFactory.create(actualPrams.statusIdentifier);
                    this.printProgressDelegate.onWaitingForPrinterReady(actualPrams.requestId ?? undefined, status);
                });
            }
        }, this));
        this._eventSubscriptions.push(eventEmitter.addListener("PrintError", (params) => {
            let actualPrams = NativeObject._getEventParams(params);
            if (this._nativeObject === actualPrams.identifier) {
                this._enqueuePrintProgressEvent(async () => {
                    let step = await PrintProgressStepFactory.create(actualPrams.printProgressStep);
                    let error = await StarIO10ErrorFactory.create(actualPrams.errorIdentifier);
                    this.printProgressDelegate.onPrintError(step, actualPrams.requestId ?? undefined, error);
                });
            }
        }, this));
    }
    async open(options = undefined) {
        await this._initNativeObject();
        const timeout = options?.timeout ?? this.openTimeout;
        await NativeModules.StarPrinterWrapper.open(this._nativeObject, this.connectionSettings.interfaceType, this.connectionSettings.identifier, timeout, this.connectionSettings.autoSwitchInterface).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
        this._information = new StarPrinterInformation();
        this._information._model = await NativeModules.StarPrinterWrapper.getModel(this._nativeObject);
        this._information._emulation =
            await NativeModules.StarPrinterWrapper.getEmulation(this._nativeObject);
        this._information._reserved = new Map(Object.entries(await NativeModules.StarPrinterWrapper.getReserved(this._nativeObject)));
        let nativeSetting = await NativeModules.StarPrinterSettingWrapper.init(this._nativeObject).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
        this._setting = await StarPrinterSettingFactory.create(nativeSetting, this._nativeObject);
    }
    async write(data, timeout = 10_000) {
        await this._initNativeObject();
        await NativeModules.StarPrinterWrapper.write(this._nativeObject, data, timeout).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
    }
    async read(size) {
        await this._initNativeObject();
        return await NativeModules.StarPrinterWrapper.read(this._nativeObject, size).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
    }
    async print(...args) {
        await this._initNativeObject();
        const [command, secondParameter, thirdParameter] = args;
        if (secondParameter == undefined ||
            secondParameter instanceof PrintOptions) {
            let template = secondParameter?.template ?? this.template;
            let timeout = secondParameter?.timeout ?? this.printTimeout;
            let enableCheckStatus = secondParameter?.enableCheckStatus ?? true;
            let requestId = secondParameter?.requestId;
            await NativeModules.StarPrinterWrapper.print(this._nativeObject, command, template, timeout, enableCheckStatus, requestId).catch(async (nativeError) => {
                let error = await StarIO10ErrorFactory.create(nativeError.code);
                throw error;
            });
        }
        if (secondParameter instanceof StarSpoolJobSettings) {
            const starSpoolJobSettings = secondParameter;
            let template = thirdParameter?.template ?? this.template;
            let timeout = thirdParameter?.timeout ?? this.printTimeout;
            let jobId = await NativeModules.StarPrinterWrapper.spoolPrint(this._nativeObject, command, template, starSpoolJobSettings.isRetryEnabled, starSpoolJobSettings.timeout, starSpoolJobSettings.note, timeout).catch(async (nativeError) => {
                let error = await StarIO10ErrorFactory.create(nativeError.code);
                throw error;
            });
            return jobId;
        }
    }
    async printRawData(data, options = undefined) {
        await this._initNativeObject();
        let timeout = this.printTimeout;
        let enableCheckStatus = true;
        let requestId = undefined;
        if (options) {
            timeout = options.timeout;
            enableCheckStatus = options.enableCheckStatus;
            requestId = options.requestId;
        }
        await NativeModules.StarPrinterWrapper.printRawData(this._nativeObject, data, timeout, enableCheckStatus, requestId).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
    }
    async getStatus(options = undefined) {
        await this._initNativeObject();
        const timeout = options?.timeout ?? this.getStatusTimeout;
        let nativeStatus = await NativeModules.StarPrinterWrapper.getStatus(this._nativeObject, timeout).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
        return await StarPrinterStatusFactory.create(nativeStatus);
    }
    async getSpoolJobStatus(jobId, options = undefined) {
        await this._initNativeObject();
        const timeout = options?.timeout ?? this.getStatusTimeout;
        let nativeStatus = await NativeModules.StarPrinterWrapper.getSpoolJobStatus(this._nativeObject, jobId, timeout).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
        return await StarSpoolJobStatusFactory.create(nativeStatus);
    }
    async getSpoolJobStatusList(size, options = undefined) {
        await this._initNativeObject();
        const timeout = options?.timeout ?? this.getStatusTimeout;
        let nativeStatusList = await NativeModules.StarPrinterWrapper.getSpoolJobStatusList(this._nativeObject, size, timeout).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
        return await StarSpoolJobStatusListFactory.create(nativeStatusList);
    }
    async setStarConfiguration(starConfiguration, options = undefined) {
        await this._initNativeObject();
        const timeout = options?.timeout ?? this.starConfigurationTimeout;
        let starConfigurationSetResult = await NativeModules.StarPrinterWrapper.setStarConfiguration(this._nativeObject, starConfiguration, timeout).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
        return starConfigurationSetResult;
    }
    async getStarConfiguration(...args) {
        await this._initNativeObject();
        const [parameter] = args;
        let password;
        let timeout;
        if (parameter instanceof GetStarConfigurationOptions) {
            password = parameter.password;
            timeout = parameter.timeout;
        }
        else {
            password = parameter;
            timeout = this.starConfigurationTimeout;
        }
        let starConfiguration = await NativeModules.StarPrinterWrapper.getStarConfiguration(this._nativeObject, password, timeout).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
        return starConfiguration;
    }
    async getDefaultStarConfiguration(options = undefined) {
        await this._initNativeObject();
        const timeout = options?.timeout ?? this.starConfigurationTimeout;
        let starConfiguration = await NativeModules.StarPrinterWrapper.getDefaultStarConfiguration(this._nativeObject, timeout).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
        return starConfiguration;
    }
    async close() {
        await this._initNativeObject();
        await NativeModules.StarPrinterWrapper.close(this._nativeObject).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
    }
    get errorDetail() {
        return (async () => {
            await this._initNativeObject();
            let nativeErrorDetail = await NativeModules.StarPrinterWrapper.getErrorDetail(this._nativeObject).catch(async (nativeError) => {
                let error = await StarIO10ErrorFactory.create(nativeError.code);
                throw error;
            });
            return await StarIO10ErrorDetailFactory.create(nativeErrorDetail);
        })();
    }
    async dispose() {
        await this._initNativeObject();
        await this._setting?.dispose();
        this._setting = undefined;
        await this.close();
        await this._disposeNativeObject();
        for (let eventSubscription of this._eventSubscriptions) {
            eventSubscription.remove();
        }
        this._eventSubscriptions = [];
    }
    // Notifications are converted asynchronously, so they are processed one by one to keep the order of the native notifications.
    _enqueuePrintProgressEvent(handler) {
        this._printProgressEventQueue = this._printProgressEventQueue
            .then(handler)
            .catch(() => { });
    }
    async _initNativeObjectImpl() {
        return await NativeModules.StarPrinterWrapper.init();
    }
    async _disposeNativeObjectImpl(nativeObject) {
        await NativeModules.StarPrinterWrapper.dispose(nativeObject);
    }
}
