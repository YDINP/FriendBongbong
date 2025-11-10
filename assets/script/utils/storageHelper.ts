import { sys } from "cc";
import { Language, LanguageKey } from "../const/enumConst";
import { App } from "../core/app";
import { PrintError } from "./logHelper";
import { ToolsHelper } from "./toolsHelper";

/** 本地储存key */
class StorageKey {
    Audio_Open = 'Audio_Open';
    Audio_Volume = 'Audio_Volume';
    /** 背景音乐开关 */
    Music_Status = "Music_Status";
    /** 音效开关 */
    Music_Eff_Status = "Music_Eff_Status";
    /** 震动开关 */
    Zhen_Dong_Status = "Zhen_Dong_Status";
    /** (收集模式)当前关卡ID */
    LevelId = "LevelId_2";
    /** 星数 */
    StarScore = "StarScore";
    /** 等级奖励 */
    LevelReward = "LevelReward";
    /** 金币 */
    Gold = "Gold";
    /** 刷新道具  */
    RefreshTools = "RefreshTools";
    /** 提示道具  */
    TipsTool = "TipsTool";
    /** 撤回道具  */
    ReplaceTool = "ReplaceTool";
    Date = "Date";
    /** 抽奖次数 */
    LuckSpinTimes = "LuckSpinTimes";
    /** 抽奖5次奖励 */
    isGotLuckBox = "isGotLuckBox";
    /** 签到次数 */
    SignTimes = "SignTimes";
    /** 是否已领取签到奖励 */
    isGotSignReward = "isGotSignReward";
    /** isGotks快手侧边栏奖励 */
    KuaishouCebianReward = "KuaishouCebianReward";
    KuoZhanGrid = "KuoZhanGrid";
    Cur_language = "Cur_language";
    sign = "sign";
    signDay = "signDay";
    FreeTimes = "FreeTimes";
    /** 已经授权 */
    IsAuthored = "IsAuthored";

    /** 광고제거 */
    Ads = "Ads";
}

class Helper {
    /** 初始化一些必要的设置 */
    initData() {
        // //背景音乐
        // if (!this.getData(StorageHelperKey.Music_Status)) {
        //     // this.setBooleanData(StorageHelperKey.Music_Status, true)
        // }
        // //音效
        // if (!this.getData(StorageHelperKey.Music_Eff_Status)) {
        //     // this.setBooleanData(StorageHelperKey.Music_Eff_Status, true)
        // }
        // //震动
        // if (!this.getData(StorageHelperKey.Zhen_Dong_Status)) {
        //     // this.setBooleanData(StorageHelperKey.Zhen_Dong_Status, true)
        // }
        // // 默认关卡 1
        // if (!this.getData(StorageHelperKey.LevelId)) {
        //     // this.setData(StorageHelperKey.LevelId, 1);
        // }
        // // this.setData(StorageHelperKey.LevelId, 1);
        // // 金币
        // if (this.getData(StorageHelperKey.Gold)) {
        //     // this.setData(StorageHelperKey.Gold, 2000);//초기화 골드.
        // }
        // // 提示道具
        // if (!this.getData(StorageHelperKey.RefreshTools)) {
        //     // this.setData(StorageHelperKey.RefreshTools, 0)
        // }
        // if (!this.getData(StorageHelperKey.TipsTool)) {
        //     // this.setData(StorageHelperKey.TipsTool, 0)
        // }
        // // 撤回道具
        // if (!this.getData(StorageHelperKey.ReplaceTool)) {
        //     // this.setData(StorageHelperKey.ReplaceTool, 2)
        // }

        // // 记录
        // if (!this.getData(StorageHelperKey.StarScore)) {
        //     // this.setData(StorageHelperKey.StarScore, 0)
        // }
        // // 记录
        // if (!this.getData(StorageHelperKey.FreeTimes)) {
        //     // this.setData(StorageHelperKey.FreeTimes, 3)
        // }
        let data = window['Hi5'].getItem(StorageHelperKey.LevelId);
        if (data === undefined || data==null) {
            window['Hi5'].setItem(StorageHelperKey.Music_Status, "1", false);
            window['Hi5'].setItem(StorageHelperKey.Music_Eff_Status, "1", false);
            window['Hi5'].setItem(StorageHelperKey.Zhen_Dong_Status, "1", false);
            window['Hi5'].setItem(StorageHelperKey.LevelId, 1, false);
            window['Hi5'].setItem(StorageHelperKey.Gold, 2000, false);
            window['Hi5'].setItem(StorageHelperKey.RefreshTools, 0, false);
            window['Hi5'].setItem(StorageHelperKey.TipsTool, 0, false);
            window['Hi5'].setItem(StorageHelperKey.ReplaceTool, 2, false);
            window['Hi5'].setItem(StorageHelperKey.StarScore, 0, false);
            window['Hi5'].setItem(StorageHelperKey.FreeTimes, 3, false);
            window['Hi5'].SaveData();
        }
        let isSameDay = ToolsHelper.checkIsSameDay("9991");
        if(!isSameDay){
            // StorageHelper.setBooleanData(StorageHelperKey.KuaishouCebianReward,false);
            // this.setData(StorageHelperKey.FreeTimes, 3)
            window['Hi5'].setItem(StorageHelperKey.KuaishouCebianReward, "0");
            window['Hi5'].setItem(StorageHelperKey.FreeTimes, 3);
        }
    }

    getBooleanData(key: string, defData?: any) {
        let data = this.getData(key, defData);
        if (!data) {
            return false;
        }
        return !!+data;
    }

    setBooleanData(key: string, defData: boolean) {
        // '1'表示true, '0'表示false
        let data = defData ? '1' : '0';
        window['Hi5'].setItem(key, data);
        if (key == StorageHelperKey.Music_Status) {
            if (defData) {
                App.audio.resumeMusic();
            }
            else {
                App.audio.stopMusic();
            }
        }
    }

    getData<T>(key: string, defData?: T): any {
        if (!key) {
            PrintError("StorageHelper 存储的key不能为空");
            return;
        }

        // let data = sys.localStorage.getItem(key);
        let data = window['Hi5'].getItem(key);
        if (data === undefined || data==null) {
            return defData;
        }

        // let pObject: T;
        // try {
        //     pObject = JSON.parse(data);
        // } catch (e) {
        //     PrintError(`解析失败, data=${data}`);
        //     pObject = null;
        // }
        // if (pObject) {
        //     return pObject
        // }
        return data;
    }

    setData(key: string, data: any) {
        if (!key) {
            PrintError("StorageHelper 存储的key不能为空");
            return;
        }
        if (!data && data != 0) {
            PrintError("StorageHelper not data");
            return;
        }

        // let dataStr: string = '';
        // try {
        //     dataStr = JSON.stringify(data);
        // } catch (e) {
        //     PrintError(`解析失败, data=${data}`);
        //     dataStr = null;
        // }
        // if (dataStr) {
        //     data = dataStr;
        // }
        // sys.localStorage.setItem(key, data);
        window['Hi5'].setItem(key, data, false);
    }
}

export let StorageHelper = new Helper();
export let StorageHelperKey = new StorageKey();