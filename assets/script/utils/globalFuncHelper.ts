import { LanguageEnum } from "../const/enumConst";
import { EventName } from "../const/eventName";
import { ViewName } from "../const/viewNameConst";
import { App } from "../core/app";
import { StorageHelper, StorageHelperKey } from "./storageHelper";

/**
 * 全局函数，复用多的功能函数独立出来
 */
class Helper {
    private debugInfo: string[] = [];
    public index: number = 0;
    public Language:string = LanguageEnum.English;

    public Product:any = {
        gold:{pid:'ait.0000013589.7c37cfa4.4e6e8595ef.1176827259', amount:15000, price:'￦4,400'},
        ads: {pid:'ait.0000013589.795abd69.5205a78d29.1176692568', amount:1, price:'￦3,300'},
    }
    
    public Ad:any = {
        reward_Tips:{aid:'ait.live.56605213a6df4cc3', amount:1, max:5},
        reward_Refresh: {aid:'ait.live.6ec72a9162d042ec', amount:1, max:5},
        reward_Login: {aid:'ait.live.2fe3222d8a2248a5', amount:1000, max:5},
        default_ad: {aid:'ait.live.8f76dbeba8ff4e1d', amount:1, max:-1},
    }
    /** debug info */
    pushDebugInfo(str: string) {
        this.debugInfo.push(str);
        if (this.debugInfo.length > 10000) {
            this.debugInfo.shift();
        }
    }

    getDebugInfo(): string[] {
        return this.debugInfo;
    }

    clearDebugInfo() {
        this.debugInfo.splice(0);
    }

    /** create and get index */
    public getTileIndex() {
        return this.index++;
    }

    private searchIndex = 0;
    public getSearchIndex() {
        return this.searchIndex++;
    }

    getGold() {
        const gold = StorageHelper.getData(StorageHelperKey.Gold,0)
        console.log("gold:" + gold);
        return gold;
    }

    setGold(gold: number) {
        let curent = +this.getGold();
        // StorageHelper.setData(StorageHelperKey.Gold, (gold + curent) + "");
        window['Hi5'].setItem(StorageHelperKey.Gold, (gold + curent));
        App.event.emit(EventName.Game.UpdataGold)
        if(gold>0){
            App.audio.play('coinin');
        }
        else{
            App.audio.play('coinout');
        }
        // window['Hi5'].SaveData();
    }
    /** 显示失败界面 */
    showLoseView() {
        App.view.openView(ViewName.Single.eResultView, false);
    }

}

export let GlobalFuncHelper = new Helper();




