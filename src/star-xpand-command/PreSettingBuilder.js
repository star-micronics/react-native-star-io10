import { BaseStarXpandCommandBuilder } from "./BaseStarXpandCommandBuilder";
export class PreSettingBuilder extends BaseStarXpandCommandBuilder {
    _parameters;
    constructor() {
        super();
        this._parameters = new Map([
            ["category", "PreSetting"],
            ["contents", new Array()],
        ]);
    }
    addPresenterSetting(builder) {
        this._addChild(builder);
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(builder._parameters);
        });
        return this;
    }
    addBezelSetting(builder) {
        this._addChild(builder);
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(builder._parameters);
        });
        return this;
    }
}
