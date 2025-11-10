import { js, JsonAsset } from "cc";
import { App } from "../core/app";
import { ResLoadHelper } from "../utils/resLoadHelper";
import { StorageHelper, StorageHelperKey } from "../utils/storageHelper";
import { LevelCfgData } from "./enumConst";



class config {
    initData() {
    }

    /** 下一关，并本地缓存已通过关卡 */
    nextLevel() {
        let lv = +this.getCurLevel();
        StorageHelper.setData(StorageHelperKey.LevelId, lv + 1);
    }
    forWardLevel() {
        let lv = +this.getCurLevel();
        StorageHelper.setData(StorageHelperKey.LevelId, lv - 1);
    }

    getCurLevel() {
        return +StorageHelper.getData(StorageHelperKey.LevelId, 1);
    }

    /** 关卡新创建的水果类型 */
    getLevelNewFruitskinds(){
        let lv = +LevelConfig.getCurLevel();
        switch(lv){
            case 1:
                return 1;
            case 2:
                return 2;
            case 3:
            case 4:
                return 3;
        }
        return 4;
    }

    getLevelData():LevelCfgData{
        let lv = +LevelConfig.getCurLevel();
        let targetFruit = lv+2;
        let count = lv+2;
        if(targetFruit>11){
            targetFruit = 11;
        }
        return {level:lv,fruit:targetFruit,count:count};
    }
    getToolsCount(type:string){
        let count = StorageHelper.getData(type,0);
        return +count;
    }
    addToolsCount(type:string,count:number){
        let ct = this.getToolsCount(type);
        // StorageHelper.setData(type,ct+count);
        window['Hi5'].setItem(type, ct+count);
        // window['Hi5'].SaveData();
    }

}

export let LevelConfig = new config();