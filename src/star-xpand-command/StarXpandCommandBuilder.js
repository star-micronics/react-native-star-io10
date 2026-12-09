import { BaseStarXpandCommandBuilder } from "./BaseStarXpandCommandBuilder";
import { JsonBuilder } from "../util/JsonBuilder";
export class StarXpandCommandBuilder extends BaseStarXpandCommandBuilder {
    _preSetting;
    _parameters;
    set preSetting(preSetting) {
        if (this._preSetting != null) {
            this._removeChild(this._preSetting);
        }
        if (preSetting != null) {
            this._addChild(preSetting);
        }
        this._preSetting = preSetting;
    }
    get preSetting() {
        return this._preSetting;
    }
    constructor() {
        super();
        this._parameters = new Map([
            ["title", "StarXpandCommand"],
            ["version", "1.0.0"],
            ["contents", new Array()],
        ]);
    }
    addDocument(builder) {
        this._addChild(builder);
        this._addAction(async () => {
            let contents = this._parameters.get("contents");
            contents.push(builder._parameters);
        });
        return this;
    }
    async getCommands() {
        await this._executeAllActions();
        let contents = this._parameters.get("contents");
        if (this.preSetting != null) {
            contents.unshift(this.preSetting._parameters);
        }
        let result = JsonBuilder.serialize(this._parameters);
        if (this.preSetting != null) {
            contents.shift();
        }
        return result;
    }
}
