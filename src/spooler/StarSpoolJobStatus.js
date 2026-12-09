import { SpoolJobState } from "./SpoolJobState";
import { SpoolJobReceivedInterface } from "./SpoolJobReceivedInterface";
import { StarSpoolJobSettings } from "./StarSpoolJobSettings";
export class StarSpoolJobStatus {
    _jobId = 0;
    _jobState = SpoolJobState.Unknown;
    _elapsedTime = 0;
    _jobReceivedInterface = SpoolJobReceivedInterface.Unknown;
    _appInfo = "";
    _hostModel = "";
    _hostOS = "";
    _hostIpAddress = "";
    _jobSettings = new StarSpoolJobSettings(false, 0, "");
    get jobId() {
        return this._jobId;
    }
    get jobState() {
        return this._jobState;
    }
    get elapsedTime() {
        return this._elapsedTime;
    }
    get jobReceivedInterface() {
        return this._jobReceivedInterface;
    }
    get appInfo() {
        return this._appInfo;
    }
    get hostModel() {
        return this._hostModel;
    }
    get hostOS() {
        return this._hostOS;
    }
    get hostIpAddress() {
        return this._hostIpAddress;
    }
    get jobSettings() {
        return this._jobSettings;
    }
}
