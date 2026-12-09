export class BaseStarXpandCommandBuilder {
    _actions = [];
    _children = [];
    _addChild(builder) {
        this._children.push(builder);
    }
    _removeChild(builder) {
        let index = this._children.findIndex((child) => child === builder);
        if (index !== -1) {
            this._children.splice(index, 1);
        }
    }
    _addAction(action) {
        this._actions.push(action);
    }
    async _executeAllActions() {
        await (async () => {
            for (let child of this._children) {
                await child._executeAllActions();
            }
            for (let action of this._actions) {
                await action();
            }
        })();
    }
}
