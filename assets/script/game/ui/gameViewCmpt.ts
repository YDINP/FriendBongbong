import { _decorator, Node, v3, UITransform, instantiate, Vec3, tween, Prefab, sys, rect, Rect, Sprite, Vec2, ProgressBar, view, easing, UIOpacity, Size, Widget } from 'cc';
import { BaseViewCmpt } from '../../components/baseViewCmpt';
import { EventName } from '../../const/eventName';
import { LevelConfig } from '../../const/levelConfig';
import { ViewName } from '../../const/viewNameConst';
import { App } from '../../core/app';
import { CocosHelper } from '../../utils/cocosHelper';
import { GlobalFuncHelper } from '../../utils/globalFuncHelper';
import { ResLoadHelper } from '../../utils/resLoadHelper';
import { StorageHelper, StorageHelperKey } from '../../utils/storageHelper';
import { ToolsHelper } from '../../utils/toolsHelper';
import { Advertise } from '../../wx/advertise';
import { gridCmpt } from './item/gridCmpt';
import { WxMgr } from '../../wx/wxManager';
import { GameModle, LevelCfgData, mapItem } from '../../const/enumConst';
const { ccclass, property } = _decorator;

@ccclass('gameViewCmpt')
export class GameViewCmpt extends BaseViewCmpt {
    private lbCoin:Node = null;
    private lbLevel:Node = null;
    private target:Node = null;
    private targetBg:Node = null;
    private lbTarget:Node = null;
    private guildBtn:Node = null;
    private line:Node = null;
    /** 当前水果 */
    private currentFruit:Node = null;
    /** 出生点 */
    private born:Node = null;
    private eff:Node = null;
    private toolBg:Node = null;
    private isStartTouch:boolean = false;
    private fruitsList:number[] = [1,2,3,4,5,6,7,8,9,10,11];
    /** bottom */
    private normal:Node = null;
    private actived:Node = null;
    /** 记录合成 map */
    private mapList:mapItem[] = [];
    /** 新创建水果列表 */
    private newFruitsList:Node[] = [];
    private targetData:LevelCfgData = null;
    /** 关卡目标水果数量 */
    private targetCount:number = 0;
    /** 被激活了的水果 */
    private curActivedIndex:number = 1;
    private guild:Node = null;
    private timeOutIndex = null;
    private isUsingTool:boolean = false;

    private score: number = 0;
    private isEnd: boolean = false;

    private RefreshAdCount: number = 1;
    private TipAdCount: number = 1;
    
    private top:Node = null;
    onLoad() {
        super.onLoad();
        this.top = this.viewList.get("top");
        this.line = this.viewList.get("top/bg/lifeLine/line");
        this.guildBtn = this.viewList.get("top/guildBtn");
        this.guild = this.viewList.get("guild");
        this.lbCoin = this.viewList.get("top/nd/coin/lbCoin");
        this.born = this.viewList.get("top/bg/born")
        this.eff = this.viewList.get("top/bg/eff")
        this.lbLevel = this.viewList.get("top/lvBg/lbLevel");
        this.target = this.viewList.get("top/nd/targetBg/target");
        this.targetBg = this.viewList.get("top/nd/targetBg");
        this.lbTarget = this.viewList.get("top/nd/targetBg/lbTarget");
        this.toolBg = this.viewList.get("bottom/toolBg");
        this.toolBg.active = false;
        this.actived = this.viewList.get("bottom/tj/actived")
        this.normal = this.viewList.get("bottom/tj/normal")
        this.guild.active = false;

        this.setSafeAreaPos();
    }
    addEvents() {
        App.event.on(EventName.Game.TouchStart, this.onTouchStart, this);
        App.event.on(EventName.Game.TouchMove, this.onTouchMove, this);
        App.event.on(EventName.Game.TouchEnd, this.onTouchEnd, this);
        App.event.on(EventName.Game.NextLevel,this.evtNextLevel,this);
        App.event.on(EventName.Game.StartMerge,this.evtStartMerge,this);
        App.event.on(EventName.Game.UpdataGold, this.refreshBaseInfo, this);
        App.event.on(EventName.Game.ReAlive, this.evtReAlive, this);

        App.event.on(EventName.Game.reward_Tips_Success, this.reward_Tips_Success, this);
        App.event.on(EventName.Game.reward_Refresh_Success, this.reward_Refresh_Success, this);
    }

    setSafeAreaPos(){
        let ccWidget:Widget = this.top.getComponent(Widget);
        //
        const designHeight: number = 1625;
        let targetHeight: number = 1625;
        const _safeTop = window['Hi5'].getSafeArea().top;
        const _safeBottom = window['Hi5'].getSafeArea().bottom;

        const GameDiv = document.getElementById("GameDiv");
        if(GameDiv){
            targetHeight = GameDiv.clientHeight;
        }
        const _d_top = Math.round(designHeight * _safeTop / targetHeight);

        console.log({designHeight, _safeTop, _safeBottom, _d_top});
        
        ccWidget.top = ccWidget.top + _d_top;
    }

    /** 初始化 */
    async loadExtraData() {
        this.targetBg.active = App.gameLogic.gameModle == GameModle.level;
        //
        this.score = 0;

        this.RefreshAdCount = 5;
        this.TipAdCount = 5;

        this.isEnd = false;
        window['Hi5'].setItem("score", this.score);
        // this.scheduleOnce(()=>{
        //     Advertise.showBannerAds();
        // },2);
        // WxMgr.hideGameQuan();
        // Advertise.hideCoustomAd();
        App.view.closeView(ViewName.Single.eHomeView);
        await this.initLayout();
        // this.handleGuildArrow();

        this.curActivedIndex = LevelConfig.getLevelNewFruitskinds();
        // this.test();
        let issameDay = ToolsHelper.checkIsSameDay("999");
        if(!issameDay){
            App.view.openView(ViewName.Single.eHelpView);
        }
    }

    /** 箭头动画 */
    // async handleGuildArrow(){
    //     if(!this.isValid)return;
    //     let arrow = this.viewList.get("bottom/tj/arrow")
    //     let p1 = this.viewList.get("bottom/tj/p1").position;
    //     let p2 = this.viewList.get("bottom/tj/p2").position;
    //     arrow.setPosition(p1);
    //     tween(arrow).to(2,{position:p2},{easing:'sineOut'}).call(async ()=>{
    //         if(!this.isValid)return;
    //         arrow.setPosition(p1);
    //         await ToolsHelper.delayTime(3);
    //         this.handleGuildArrow();
    //     }).start();
    // }

    async test(){
        await ToolsHelper.delayTime(0.3);
        this.isStartTouch = true;
        this.onTouchEnd(null,null);
        this.test();
    }

    /** 下一关 */
    evtNextLevel(){
        this.initLayout();
        let level = LevelConfig.getCurLevel();
        // if(level>1){
        //     Advertise.showInterstitialAds();
        // }
        window['Hi5'].SaveData();
    }
    /** 初始化 */
    async initLayout(){
        this.clearData();
        for(let i = 0; i<4;i++){
            this.addNextFruits();
        }
        this.handleBaseInfo();
        this.refreshBaseInfo();
        await ToolsHelper.delayTime(1);
        this.handleSetNextFruits();
        // this.handleGuild();
    }

    /** 新手引导说明 */
    handleGuild(){
        // let isSameDay = ToolsHelper.checkIsSameDay("888");
        // let lv = LevelConfig.getCurLevel();
        // if(!isSameDay && lv<4){
        //     this.guild.active = true;
        //     this.scheduleOnce(()=>{
        //         this.guild.active = false;
        //     },5);
        // }
    }

    /** 新手引导 */
    onClick_guildBtn(){
        this.guild.active = true;
        this.scheduleOnce(()=>{
            this.guild.active = false;
        },3);
    }

    /**刷新基础信息 */
    refreshBaseInfo(){
        const noAd = window['Hi5'].getItem(StorageHelperKey.Ads, 0);


        let count = LevelConfig.getToolsCount(StorageHelperKey.TipsTool);
        // this.viewList.get("bottom/tool/czBtn/whyBtn1").active = count>0 && this.TipAdCount>0;
        this.viewList.get("bottom/tool/czBtn/whyBtn1").active = count<=0 && this.TipAdCount>0;
        this.viewList.get("bottom/tool/czBtn/whyBtn1/adbg").active = noAd == 0;
        this.viewList.get("bottom/tool/czBtn/whyBtn1/freeBg").active = noAd == 1;

        CocosHelper.updateLabelText(this.viewList.get("bottom/tool/czBtn/whyBtn1/lbCount"),`x${this.TipAdCount}`);

        CocosHelper.updateLabelText(this.viewList.get("bottom/tool/czBtn/bg/lbCz"),`x${count}`);

        count = LevelConfig.getToolsCount(StorageHelperKey.RefreshTools);
        // this.viewList.get("bottom/tool/refreshBtn/whyBtn2").active = count>0 && this.RefreshAdCount>0;
        this.viewList.get("bottom/tool/refreshBtn/whyBtn2").active = count<=0 && this.RefreshAdCount>0;
        this.viewList.get("bottom/tool/refreshBtn/whyBtn2/adbg").active = noAd == 0;
        this.viewList.get("bottom/tool/refreshBtn/whyBtn2/freeBg").active = noAd == 1;

        CocosHelper.updateLabelText(this.viewList.get("bottom/tool/refreshBtn/whyBtn2/lbCount"),`x${this.RefreshAdCount}`);
        CocosHelper.updateLabelText(this.viewList.get("bottom/tool/refreshBtn/bg/lbRefresh"),`x${count}`);

        CocosHelper.updateLabelText(this.lbCoin,`${GlobalFuncHelper.getGold()}`);
    }
    

    protected onClick_helpBtn(): void {
        App.audio.play('button_click');
        App.view.openView(ViewName.Single.eHelpView);
    }


    onClick_coinBtn(){
        // App.audio.play('button_click');
        // Advertise.showVideoAds(()=>{
        //     GlobalFuncHelper.setGold(100);
        //     // this.refreshBaseInfo();
        // });
    }

    onClick_shopBtn() {
        App.audio.play('button_click');
        App.view.openView(ViewName.Single.eShopView);
        Advertise.showInterstitialAds();
    }

    /** 基础信息设置 */
    handleBaseInfo(){
        this.targetData = LevelConfig.getLevelData();
        this.target.children.forEach((item)=>{
            item.active = +item.name == this.targetData.fruit;
        })
        this.targetCount = this.targetData.count;
        CocosHelper.updateLabelText(this.lbLevel,`레벨${this.targetData.level}`);
        if(App.gameLogic.gameModle == GameModle.unLimit){
            CocosHelper.updateLabelText(this.lbLevel,`점수:${this.score}`);
        }
        this.refreshTargetCount();
        this.refreshBottomInfo();
        // this.guildBtn.active = this.targetData.level<4;
    }
    refreshBottomInfo(){
        this.actived.children.forEach(item=>{
            item.getComponent(UIOpacity).opacity = +item.name<=this.curActivedIndex?255:0;
        })
    }
    /** 刷新关卡目标数量 */
    async refreshTargetCount(){
        if(this.targetCount<0)this.targetCount = 0;
        CocosHelper.updateLabelText(this.lbTarget,`${this.targetCount}`)

        let scale = 0.6;
        tween(this.target).to(0.2,{scale:v3(0.8,0.8,0.8)},{easing:"backOut"}).call(()=>{
            tween(this.target).to(0.2,{scale:v3(scale,scale,scale)}).call(()=>{
                if(this.targetCount<=0){
                    this.handleResult(true);
                }
            }).start();
        }).start();
    }

    handleResult(bool:boolean = false){
        this.isEnd = true;
        App.view.openView(ViewName.Single.eResultView,bool);
    }

    /** 根据类型获取水果 */
    async getFruitsByType(type:number){
        let pre = await App.gameLogic.getFruitsByType(type);
        let fruit = instantiate(pre);
        this.born.addChild(fruit);
        fruit.setPosition(v3(0,800))
        fruit.getComponent(gridCmpt).showRigidBodys(false);
        return fruit;
    }

    onTouchStart(pos:Vec2,deltaX:number){
        if(this.toolBg.active){
            this.handleChuiZiTool(pos);
            return;
        }
        if(!this.currentFruit)return;
        this.isStartTouch = true;
    }

    onTouchMove(p:Vec2,deltaX:number){
        if(!this.currentFruit)return;
        if(!this.isStartTouch)return;
        let bg = this.viewList.get("top/bg");
        let pos = this.currentFruit.getPosition();
        pos.x += deltaX*2;
        let size = view.getVisibleSize();
        let width = this.currentFruit.getComponent(UITransform).width

        let gap = bg.position.x;
        if(pos.x<-size.width/2+width/2-gap)pos.x = -size.width/2+width/2-gap;
        if(pos.x>size.width/2-width/2 -gap)pos.x = size.width/2-width/2-gap;
        this.currentFruit.setPosition(pos);

        App.gameLogic.isRotateEye = true;
        
    }

    async onTouchEnd(pos:Vec2,deltaX:number){
        if(!this.currentFruit)return;
        if(!this.isStartTouch)return;
        App.audio.play("drop")

        let currentFruitpos = this.currentFruit.getPosition();
        let linePosY = this.line.position.y;
        currentFruitpos.y = linePosY - 20;
        this.currentFruit.setPosition(currentFruitpos);


        this.currentFruit.getComponent(gridCmpt).showRigidBodys(true);
        this.currentFruit = null;
        this.isStartTouch = false;
        await ToolsHelper.delayTime(0.2); 
        this.handleSetNextFruits();
        
        await ToolsHelper.delayTime(2);
        App.gameLogic.isRotateEye = false;
        App.event.emit(EventName.Game.HuanyuanEye);
        
        clearTimeout(this.timeOutIndex);
        // this.timeOutIndex = setTimeout(()=>{
            this.checkGameOver();
        // },4000);
    }

    checkGameOver(){
        if(this.isEnd) return;
        if(!this.isValid)return;
        if(this.isUsingTool)return;
        let list = this.born.children;
        let linePosY = this.line.position.y;
        for(let i = 0; i<list.length;i++){
            let item = list[i];
            let pos = item.getPosition();
            if(!item.getComponent(gridCmpt).isCollidered)continue;
            if(this.isInNewFruitsList(item))continue;
            let height = item.getComponent(UITransform).height/2;
            const posY = pos.y + height;
            if(pos.y>linePosY){
                // console.log(linePosY);
                this.handleResult(false);
                break;
            }
        }
    }
    /** 复活 */
    evtReAlive(){
        App.view.closeView(ViewName.Single.eResultView);
        let list = this.born.children;
        let linePosY = this.line.position.y;
        for(let i = 0; i<list.length;i++){
            let item = list[i];
            let pos = item.getPosition();
            if(!item.getComponent(gridCmpt).isCollidered)continue;
            if(this.isInNewFruitsList(item))continue;

            let gcp = item.getComponent(gridCmpt);
            let height = item.getComponent(UITransform).height/2;
            if(pos.y+height>linePosY){
                App.audio.play('tool_cz');
                this.addParticleEffect(gcp.type,pos);
                gcp.removeSelf();
            }
        }
        this.born.children.sort((a,b)=>{return b.position.y-a.position.y});
        let count = 0;
        this.born.children.forEach(item=>{
            let gcp = item.getComponent(gridCmpt);
            let p = item.position;
            if(count>3)return;
            if(!this.isInNewFruitsList(item)){
                App.audio.play('tool_cz');
                this.addParticleEffect(gcp.type,p);
                gcp.removeSelf();
            }
        })
    }

    onClick_testBtn1(){
        this.addNextFruits();
    }

    /** 设置下一个水果 */
    handleSetNextFruits(){
        let fruit = this.newFruitsList.shift();
        let trans = fruit.getComponent(UITransform);
        let front = this.newFruitsList[0];
        let trans2 = front.getComponent(UITransform);
        tween(fruit).to(0.2,{position:v3(0,-trans.height/2-trans2.height/2,0)}).call(()=>{
            this.currentFruit = fruit;
            this.addNextFruits();
        }).start();
    }

    /** 下一个水果 */
    async addNextFruits(){
        let newFruitsKinds = LevelConfig.getLevelNewFruitskinds();
        if(App.gameLogic.gameModle == GameModle.unLimit){
            newFruitsKinds = 4;
        }
        let idx = Math.floor(Math.random()*newFruitsKinds);
        let type = this.fruitsList[idx];
        // type = 5;
        let fruit = await this.getFruitsByType(type);
        let offsetY = 0;
        let pos = v3();
        this.newFruitsList.push(fruit);
        this.playTweenAction(this.newFruitsList[0],pos);
        for(let i = 0; i<this.newFruitsList.length;i++){
            pos = new Vec3();
            let item =this.newFruitsList[i];
            let h = item.getComponent(UITransform).height;
            offsetY+=h/2;
            if(i>0){
                let itemFront = this.newFruitsList[i-1];
                let h2 = itemFront.getComponent(UITransform).height;
                offsetY+=h2/2
                pos.y = offsetY;
                // console.log(pos.y)
                this.playTweenAction(item,pos);
            }
        }
    }

    playTweenAction(fruit:Node,pos:Vec3){
        tween(fruit).to(0.2,{position:pos}).call(()=>{
        }).start();
    }

    getListFromMapList(type:number):mapItem{
        for(let i = 0;i<this.mapList.length;i++){
            let item = this.mapList[i];
            if(item.index == type){
                return item;
            }
        }
        return null;
    }

    removeFromMapList(type:number){
        for(let i = 0;i<this.mapList.length;i++){
            let item = this.mapList[i];
            if(!item)continue;
            if(item.index == type){
                this.mapList.splice(i,1);
                break;
            }
        }
    }
    /** 开始合成 */
    evtStartMerge(gcp:gridCmpt){
        let mp = this.getListFromMapList(gcp.type);
        // console.log("this.mapList.size= "+this.mapList.length);
        if(!mp){
            let map:mapItem = {
                index:gcp.type,
                list:[gcp]
            }
            this.mapList.push(map);
        }else{
            let arr = mp.list;
            arr.push(gcp);
            if(arr.length == 2){
                this.startMerge(arr);
                this.removeFromMapList(mp.index);
            }
        }
    }
    /** 开始合成 */
    async startMerge(arr:gridCmpt[]){
        if(arr.length<2)return;
        App.audio.play("merge");
        WxMgr.vibrate();
        let type = arr[0].type;
        if((type+1)>this.fruitsList[this.fruitsList.length-1]){
            type = type-1;
        };
        let soundList = ['combo_cool', 'combo_excellent', 'combo_good', 'combo_great', 'combo_perfect'];
        let rand = Math.floor(Math.random() * soundList.length);
        if(type+1>4){
            App.audio.play(soundList[rand]);
        }

        let pre = await App.gameLogic.getFruitsByType(type+1);
        let fruit:Node = instantiate(pre);
        
        if(!arr[0] ||!arr[0].node ||!arr[1] ||!arr[1].node)return;
        this.born.addChild(fruit);

        let pos1 = arr[0].node.getPosition();
        let pos2 = arr[1].node.getPosition();
        let pos = pos1.y>pos2.y?pos1:pos2;
        arr.forEach(item=>{item.removeSelf();});
        pos.y+=50;
        fruit.setPosition(pos);
        fruit.getComponent(gridCmpt).playMergeAction();
        this.addParticleEffect(type,pos);

this.score = this.score + type * 20;
CocosHelper.updateLabelText(this.lbLevel,`점수:${this.score}`);

const high_score = window['Hi5'].getItem("high_score");
if(this.score>high_score){
    window['Hi5'].setItem("high_score", this.score, false);
}
window['Hi5'].setItem("score", this.score, false);

        if(type+1>this.curActivedIndex){
            this.curActivedIndex = type+1;
            this.refreshBottomInfo();
        }

        /** 合成目标水果处理 */
        if(type+1 == this.targetData.fruit && App.gameLogic.gameModle == GameModle.level){
            let size = fruit.getComponent(UITransform).contentSize;
            
            this.handleGotTargetFruts(type+1,fruit.getWorldPosition(),size);
            fruit.getComponent(gridCmpt).removeSelf();
        }
    }

    async addParticleEffect(type,pos){
        let particle = await App.gameLogic.getParticleByType(type);
        let p = instantiate(particle);
        this.eff.addChild(p);
        p.setPosition(pos);
    }

    /** 合成了目标水果，需要刷新目标 */
    async handleGotTargetFruts(type:number,pos:Vec3,size:Size){
        let pre = await App.gameLogic.getTargetPreByType();
        let target:Node = instantiate(pre);
        this.target.addChild(target);
        target.children.forEach(item=>{
            item.active = +item.name == type;
            // item.getComponent(UITransform).contentSize = size;
        })
        let tPos = this.target.getComponent(UITransform).convertToNodeSpaceAR(pos);
        target.setPosition(tPos);
        target.scale = v3();
        tween(target).to(0.2,{scale:v3(1.4,1.4,1.4)},{easing:"backOut"}).delay(0.2).call(()=>{
            App.audio.play("goaldfly");
            tween(target).to(1,{position:v3()},{easing:'sineOut'}).call(()=>{
                target.destroy();
                this.targetCount--;
                this.refreshTargetCount();
                App.audio.play("goaldone");
            }).start();
        }).start();
    }

    /** 暂停 */
    async onClick_pauseBtn() {
        App.audio.play('button_click');
        App.view.openView(ViewName.Single.esettingGameView);
    }

    /** 锤子道具 */
    onClick_czBtn(){
        App.audio.play('button_click');
        if(this.toolBg.active)return;
        if(this.born.children.length<6){
            App.view.showMsgTips("목표 과일이 없습니다.");
            return;
        }
        let count = LevelConfig.getToolsCount(StorageHelperKey.TipsTool);
        if(count<=0){
            // Advertise.showVideoAds(()=>{
            //     LevelConfig.addToolsCount(StorageHelperKey.TipsTool,1);
            //     this.refreshBaseInfo();
            // })
            
            if(this.TipAdCount>0){
                const noAd = window['Hi5'].getItem(StorageHelperKey.Ads, 0);
                if(noAd == 1){//광고 삭제 결제를 햇으면;
                    this.reward_Tips_Success();
                    return;
                }else{
                    const ad = GlobalFuncHelper.getAd('reward_Tips');
                    window['Hi5'].loadAd(ad);
                }
            }
            return;
        }
        this.toolBg.active = true;
        LevelConfig.addToolsCount(StorageHelperKey.TipsTool,-1);
        this.refreshBaseInfo();
        
    }

    reward_Tips_Success(){
        // LevelConfig.addToolsCount(StorageHelperKey.TipsTool,1);
        this.toolBg.active = true;
        this.TipAdCount--;
        this.refreshBaseInfo();
    }

    /** 使用锤子道具敲击一个水果 */
    handleChuiZiTool(pos:Vec2){
        let p = this.born.getComponent(UITransform).convertToNodeSpaceAR(v3(pos.x,pos.y));
        this.born.children.forEach(item=>{
            let gcp = item.getComponent(gridCmpt);
            if(gcp.isInside(p) && !this.isInNewFruitsList(item)){
                App.audio.play('tool_cz');
                this.addParticleEffect(gcp.type,p);
                gcp.removeSelf();
                this.toolBg.active = false;
            }
        })
    }

    isInNewFruitsList(nd:Node){
        if(this.currentFruit){
            if(this.currentFruit.getComponent(gridCmpt).index == nd.getComponent(gridCmpt).index){
                return true;
            }
        }
        for(let i = 0; i<this.newFruitsList.length;i++){
            if(this.newFruitsList[i].getComponent(gridCmpt).index == nd.getComponent(gridCmpt).index){
                return true;
            }
        }
        return false;
    }

    /** 刷新道具道具 */
    onClick_refreshBtn(){
        // App.audio.play('button_click');
        
        if(this.toolBg.active)return;
        if(this.born.children.length<6){
            App.view.showMsgTips("과일이 없습니다.");
            return;
        }

        let count = LevelConfig.getToolsCount(StorageHelperKey.RefreshTools);
        if(count<=0){
            // Advertise.showVideoAds(()=>{
            //     LevelConfig.addToolsCount(StorageHelperKey.RefreshTools,1);
            //     this.refreshBaseInfo();
            // })
            if(this.RefreshAdCount>0){
                const noAd = window['Hi5'].getItem(StorageHelperKey.Ads, 0);
                if(noAd == 1){//광고 삭제 결제를 햇으면;
                    this.reward_Refresh_Success();
                    return;
                }else{
                    const ad = GlobalFuncHelper.getAd('reward_Refresh');
                    window['Hi5'].loadAd(ad);
                }
            }
            return;
        }
        //
        App.audio.play('tool_refresh');
        this.refreshTools();
        LevelConfig.addToolsCount(StorageHelperKey.RefreshTools,-1);
        this.refreshBaseInfo();
        this.isUsingTool = true;
        this.scheduleOnce(()=>{
            if(this.isEnd)return;
            this.isUsingTool = false;
        },5);
    }
    reward_Refresh_Success(){
        // LevelConfig.addToolsCount(StorageHelperKey.RefreshTools,1);
        this.RefreshAdCount--;
        this.refreshBaseInfo();
        this.refreshTools();
        this.isUsingTool = true;
        this.scheduleOnce(()=>{
            if(this.isEnd)return;
            this.isUsingTool = false;
        },5);
    }
    /*翻牌，全部反面反转正面)*/
    refreshTools(nd?:Node) {
        let side = 20;
        let side2 = 5;
        let node =nd?nd: this.viewList.get("bottom");
        let ttt = tween(node);
        for (let i = 0; i < 50; i++) {
            side = -1 * side;
            let x = 1//(1.0 - Math.sin(i * Math.PI / 100.0)) * 3;
            ttt.then(tween(node).to(0.02, { position: new Vec3(x * side, x*side2, 0) }));
            }
            ttt.then(tween(node).to(0.02, { position: Vec3.ZERO }));
            ttt.call(() => {
            // console.log("翻牌完成");
        }).start();
        this.born.children.forEach(item=>{
            if(item && item.getComponent(gridCmpt)){
                item.getComponent(gridCmpt).refresh();
            }
        })
    }
    
    // onClick_whyBtn1(){
    //     App.audio.play('button_click');
    //     App.view.showMsgTips("망치：과일 1개를 선택하여 삭제");
    // }
    // onClick_whyBtn2(){
    //     App.audio.play('button_click');
    //     App.view.showMsgTips("흔들기：과일의 순서와 위치를 바꾸기");
    // }

    clearData(){
        if(this.currentFruit){
            this.currentFruit.destroy();
        }
        // this.born.removeAllChildren();
        this.currentFruit = null;
        this.newFruitsList.forEach(item=>item.destroy())
        this.newFruitsList = [];
        App.gameLogic.isRotateEye = false;
    }

    update(){
        if(App.gameLogic.isRotateEye){
            let pos = this.currentFruit?this.currentFruit.worldPosition :v3();
            App.event.emit(EventName.Game.HuanyuanEye,true,pos)
        }
    }

}