import { NativeObject } from "./NativeObject";
import { StarConnectionSettings } from "./StarConnectionSettings";
import { StarPrinterInformation } from "./star-printer-information/StarPrinterInformation";
import { StarPrinterStatus } from "./star-printer-status/StarPrinterStatus";
import { PrinterDelegate } from "./monitor/PrinterDelegate";
import { DrawerDelegate } from "./monitor/DrawerDelegate";
import { InputDeviceDelegate } from "./monitor/InputDeviceDelegate";
import { DisplayDelegate } from "./monitor/DisplayDelegate";
import { PrintProgressDelegate } from "./print-progress/PrintProgressDelegate";
import { StarSpoolJobSettings } from "./spooler/StarSpoolJobSettings";
import { StarSpoolJobStatus } from "./spooler/StarSpoolJobStatus";
import { StarConfigurationSetResult } from "./StarConfigurationSetResult";
import { StarIO10ErrorDetail } from "./star-io10-error/StarIO10ErrorDetail";
import { StarPrinterSetting } from "./star-printer-setting/StarPrinterSetting";
import { GetSpoolJobStatusListOptions, GetSpoolJobStatusOptions, GetStatusOptions, OpenOptions, PrintOptions, SpoolPrintOptions, GetStarConfigurationOptions, SetStarConfigurationOptions } from "./options/index";
export declare class StarPrinter extends NativeObject {
    private _eventSubscriptions;
    private _connectionSettings;
    private _printerDelegate;
    private _drawerDelegate;
    private _inputDeviceDelegate;
    private _displayDelegate;
    private _printProgressDelegate;
    private _printProgressEventQueue;
    _information: StarPrinterInformation | undefined;
    /**
     * @deprecated Use `timeout` of `Options.OpenOptions` passed to `open()` instead.
     */
    openTimeout: number;
    /**
     * @deprecated Use `timeout` of `Options.PrintOptions` or `Options.SpoolPrintOptions` instead.
     */
    printTimeout: number;
    /**
     * @deprecated Use `timeout` of `Options.GetStatusOptions`, `Options.GetSpoolJobStatusOptions` or `Options.GetSpoolJobStatusListOptions` instead.
     */
    getStatusTimeout: number;
    /**
     * @deprecated Use `timeout` of `Options.SetStarConfigurationOptions` or `Options.GetStarConfigurationOptions` instead.
     */
    starConfigurationTimeout: number;
    /**
     * @deprecated Use `template` of `Options.PrintOptions` or `Options.SpoolPrintOptions` passed to `print()` instead.
     */
    template: string | undefined;
    _setting: StarPrinterSetting | undefined;
    get information(): StarPrinterInformation | undefined;
    get connectionSettings(): StarConnectionSettings;
    get setting(): StarPrinterSetting | undefined;
    get printerDelegate(): PrinterDelegate;
    get drawerDelegate(): DrawerDelegate;
    get inputDeviceDelegate(): InputDeviceDelegate;
    get displayDelegate(): DisplayDelegate;
    get printProgressDelegate(): PrintProgressDelegate;
    constructor(connectionSettings: StarConnectionSettings);
    open(options?: OpenOptions | undefined): Promise<void>;
    write(data: Array<number>, timeout?: number): Promise<void>;
    read(size: number): Promise<Array<number>>;
    print(command: string): Promise<void>;
    print(command: string, options: PrintOptions): Promise<void>;
    print(command: string, starSpoolJobSettings: StarSpoolJobSettings): Promise<number>;
    print(command: string, starSpoolJobSettings: StarSpoolJobSettings, options: SpoolPrintOptions): Promise<number>;
    printRawData(data: Array<number>, options?: PrintOptions | undefined): Promise<void>;
    getStatus(options?: GetStatusOptions | undefined): Promise<StarPrinterStatus>;
    getSpoolJobStatus(jobId: number, options?: GetSpoolJobStatusOptions | undefined): Promise<StarSpoolJobStatus>;
    getSpoolJobStatusList(size: number, options?: GetSpoolJobStatusListOptions | undefined): Promise<Array<StarSpoolJobStatus>>;
    setStarConfiguration(starConfiguration: string, options?: SetStarConfigurationOptions | undefined): Promise<StarConfigurationSetResult>;
    getStarConfiguration(): Promise<string>;
    getStarConfiguration(options: GetStarConfigurationOptions): Promise<string>;
    /**
     * @deprecated Use `getStarConfiguration(options)` with `password` of `Options.GetStarConfigurationOptions` instead.
     */
    getStarConfiguration(password: string | undefined): Promise<string>;
    getDefaultStarConfiguration(options?: GetStarConfigurationOptions | undefined): Promise<string>;
    close(): Promise<void>;
    get errorDetail(): Promise<StarIO10ErrorDetail>;
    dispose(): Promise<void>;
    private _enqueuePrintProgressEvent;
    protected _initNativeObjectImpl(): Promise<string>;
    protected _disposeNativeObjectImpl(nativeObject: string): Promise<void>;
}
