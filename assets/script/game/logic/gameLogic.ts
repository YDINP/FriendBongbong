
import { Prefab } from "cc";
import { SingletonClass } from "../../core/singletonClass"
import { ResLoadHelper } from "../../utils/resLoadHelper";
import { ViewName } from "../../const/viewNameConst";
import { GameModle } from "../../const/enumConst";

export class GameLogic extends SingletonClass<GameLogic> {
    /** 是否是本地测试*/
    public isTest:boolean = true;
    private preMap:Map<number,Prefab> = new Map<number,Prefab>();
    public gameModle:GameModle=GameModle.level;
    public isRotateEye:boolean = false;
    protected async onInit(...args: any[]) {
        this.preloadRes();
    }

    /** 预加载资源*/
    async preloadRes(){
        
    }

    /** 加载水果 */
    async getFruitsByType(type:number){
        if(!this.preMap.has(type)){
            let pre = await ResLoadHelper.loadFruits(type.toString());
            this.preMap.set(type,pre);
            return pre;
        }
        return this.preMap.get(type);
    }
    /** 加载粒子特效 */
    async getParticleByType(type:number){
        let gap = 100;
        if(!this.preMap.has(type+gap)){
            let pre = await ResLoadHelper.loadParticle(type.toString());
            this.preMap.set(type+gap,pre);
            return pre;
        }
        return this.preMap.get(type+gap);
    }
    /** 获取目标水果 */
    async getTargetPreByType(){
        let type = 1001;
        if(!this.preMap.has(type)){
            let pre = await ResLoadHelper.loadPieces("target");
            this.preMap.set(type,pre);
            return pre;
        }
        return this.preMap.get(type);
    }
}

