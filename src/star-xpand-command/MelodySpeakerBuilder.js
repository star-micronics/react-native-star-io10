import { NativeModules } from "react-native";
import { BaseStarXpandCommandBuilder } from "./BaseStarXpandCommandBuilder";
import { StarXpandCommandParameterConverter } from "../util/StarXpandCommandParameterConverter";
import { StarIO10ErrorFactory } from "../star-io10-error/StarIO10ErrorFactory";
export class MelodySpeakerBuilder extends BaseStarXpandCommandBuilder {
    _parameters;
    constructor() {
        super();
        this._parameters = new Map([
            ["category", "MelodySpeaker"],
            ["contents", new Array()],
        ]);
    }
    actionDriveRegisteredSound(parameter) {
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Action.Drive.RegisteredSound"],
                [
                    "parameter",
                    new Map([
                        [
                            "area",
                            StarXpandCommandParameterConverter.convertSoundStorageArea(parameter.area),
                        ],
                        ["number", Math.floor(parameter.number)],
                        ["volume", Math.floor(parameter.volume)],
                    ]),
                ],
            ]));
        });
        return this;
    }
    actionDriveOneTimeSound(soundParameter) {
        this._addAction(async () => {
            let result = await NativeModules.MelodySpeakerBuilderWrapper.actionDriveOneTimeSound(soundParameter.source, soundParameter.volume).catch(async (nativeError) => {
                let error = await StarIO10ErrorFactory.create(nativeError.code);
                throw error;
            });
            let soundObject = JSON.parse(result);
            if (!Object.prototype.hasOwnProperty.call(soundObject, "parameter")) {
                return;
            }
            let parameter = soundObject.parameter;
            if (!Object.prototype.hasOwnProperty.call(parameter, "source") ||
                !Object.prototype.hasOwnProperty.call(parameter, "volume")) {
                return;
            }
            let contents = this._parameters.get("contents");
            contents.push(new Map([
                ["method", "Action.Drive.OneTimeSound"],
                [
                    "parameter",
                    new Map([
                        [
                            "source",
                            StarXpandCommandParameterConverter.convertString(parameter.source),
                        ],
                        ["volume", Math.floor(parameter.volume)],
                    ]),
                ],
            ]));
        });
        return this;
    }
}
