import { _decorator, Node, Vec3, Prefab, instantiate, sys, Label, Widget } from 'cc';
import { BaseViewCmpt } from '../../components/baseViewCmpt';
import { EventName } from '../../const/eventName';
import { LevelConfig } from '../../const/levelConfig';
import { ViewName } from '../../const/viewNameConst';
import { App } from '../../core/app';
import { SdkManager } from '../../dy/DyManager';
import { CocosHelper } from '../../utils/cocosHelper';
import { GlobalFuncHelper } from '../../utils/globalFuncHelper';
import { ResLoadHelper } from '../../utils/resLoadHelper';
import { StorageHelper, StorageHelperKey } from '../../utils/storageHelper';
import { Advertise } from '../../wx/advertise';
import { WxMgr } from '../../wx/wxManager';
import { ksMgr } from '../../ks/ksManager';
import { GameModle } from '../../const/enumConst';
import { SoundType } from '../../core/audioManager';
const { ccclass, property } = _decorator;

@ccclass('homeViewCmpt')
export class homeViewCmpt extends BaseViewCmpt {

    private giftButton: Node = null;
    private enterLabel: Label = null;
    private lv:Node = null;
    private signLayer:Node = null;

    private lbCoin:Node = null;
    private vSp:Node = null;
    private lbFree:Node = null;
    private lbHeart:Node = null;

    private top:Node = null;
    onLoad() {

        super.onLoad();
        this.top = this.viewList.get("top");
        this.lbHeart = this.viewList.get("top/heart/lbHeart");
        this.lbCoin = this.viewList.get("top/coin/lbCoin");
        this.lbFree =this.viewList.get("home/playBtn/lay/lbFree");
        // this.vSp =this.viewList.get("home/playBtn/lay/vSp");
        this.signLayer = this.viewList.get("signLayer");
        // this.giftButton = this.viewList.get("top/giftButton");
        this.lv = this.viewList.get("home/playBtn/lv")
        // this.enterLabel = this.viewList.get("top/giftButton/enterLabel").getComponent(Label)


        // const localGameData = {
        // }
        // window['Hi5'].Init_SDK(this.Hi5_onPostMessage.bind(this), localGameData);
        this.setSafeAreaPos();
        //
        App.event.on(EventName.Game.UpdataGold, this.loadExtraData, this);
        this.signLayer.active = false;

        //
        //window['Hi5'].LoadEnd();
        App.audio.play('background', SoundType.Music, true);
        this.initData();
        this.updateInfo();

        const btnRank = this.node.getChildByPath("top/rank");
        const platform = window['Hi5'].getPlatform();
        if (btnRank && platform === 'google') {
            btnRank.active = false;
        }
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

    onDestroy() {
        App.event.off(EventName.Game.UpdataGold, this);
    }

    loadExtraData(...args: any[]): void {
        let lv = LevelConfig.getCurLevel();
        if(lv>1){
            Advertise.showInterstitialAds();
        }
        this.updateInfo();
    }
    updateInfo(){
        let count = +StorageHelper.getData(StorageHelperKey.FreeTimes, 0);
        // this.vSp.active = count<=0;
        if(count<0)count = 0;
        // CocosHelper.updateLabelText(this.lbFree,`免费次数:x${count}`);
        // CocosHelper.updateLabelText(this.lbHeart,`x${count}`);
        CocosHelper.updateLabelText(this.lbCoin,`${GlobalFuncHelper.getGold()}`);
    }

    initData(bool: boolean = true) {
        // WxMgr.showGameQuan();
        // Advertise.showCoustomAd();

        let lv = LevelConfig.getCurLevel();
        CocosHelper.updateLabelText(this.lv, `Lv.${lv}`);
        // this.scheduleOnce(()=>{
        //     Advertise.showBannerAds();
        // },2);

    }
    /* *************************** main ****************************** */
    onClick_signUpBtn() {
        App.audio.play('button_click');
        this.signLayer.active = true;
    }
    onClick_onlineBtn(){
        App.audio.play('button_click');
        App.view.openView(ViewName.Single.eOnlineRewardView);
    }
    onClick_shareBtn() {
        App.audio.play('button_click');
        App.event.emit(EventName.Game.Share, LevelConfig.getCurLevel())
        Advertise.showInterstitialAds();
    }
    onClick_settingBtn() {
        App.audio.play('button_click');
        App.view.openView(ViewName.Single.eSettingView);
        Advertise.showInterstitialAds();
    }
    onClick_rank() {
        App.audio.play('button_click');
        // console.log("onClick_settingBtn");
        window['Hi5'].showRank();
    }
    onClick_shopBtn() {
        App.audio.play('button_click');
        App.view.openView(ViewName.Single.eShopView);
        Advertise.showInterstitialAds();
    }

    protected onClick_helpBtn(): void {
        App.audio.play('button_click');
        App.view.openView(ViewName.Single.eHelpView);
    }

    onClick_playBtn() {
        App.audio.play('button_click');
        // let count = +StorageHelper.getData(StorageHelperKey.FreeTimes);
        // if(count>0){
        //     count--;
        //     StorageHelper.setData(StorageHelperKey.FreeTimes,count);
        //     this.updateInfo();
        // }
        // else{
        //     Advertise.showVideoAds(()=>{
        //         count++;
        //         StorageHelper.setData(StorageHelperKey.FreeTimes,count);
        //         this.updateInfo();
        //         this.onClick_playBtn();
        //     });
        //     return;
        // }

        //
        App.gameLogic.gameModle = GameModle.level;
        App.view.openView(ViewName.Single.eGameView);
    }
    /** 无尽模式 */
    onClick_playUnlimitBtn() {
        App.audio.play('button_click');
        // Advertise.showVideoAds(()=>{
        //     App.gameLogic.gameModle = GameModle.unLimit;
        //     App.view.openView(ViewName.Single.eGameView);
        // });
            App.gameLogic.gameModle = GameModle.unLimit;
            App.view.openView(ViewName.Single.eGameView);
    }
    onClick_heartBtn(){
        App.audio.play('button_click');
        let count = +StorageHelper.getData(StorageHelperKey.FreeTimes, 0);
        Advertise.showVideoAds(()=>{
            count++;
            StorageHelper.setData(StorageHelperKey.FreeTimes,count);
            this.updateInfo();
        });
    }
    onClick_coinBtn(){
        App.audio.play('button_click');
        Advertise.showVideoAds(()=>{
            GlobalFuncHelper.setGold(100);
            this.updateInfo();
        });
    }
   
    /* *************************** kuai shou ****************************** */
    /** 侧边了是否可用 */
    checkKuaishouCebianlan(){
        // ksMgr.isCebianAviable((bool)=>{
        //     this.giftButton.active = bool;
        // });
    }

    /* *************************** dy ****************************** */
    isShowLeft = null;
    protected onEnable(): void {
        let that = this;
        // if (sys.platform != sys.Platform.BYTEDANCE_MINI_GAME) {
        //     this.giftButton.active = false;
        //     this.checkKuaishouCebianlan();
        //     return
        // }
        // @ts-ignore
        // tt.onShow((res) => {
        //     //判断是否从侧边栏进入
        //     that.isShowLeft = (res.launch_from == 'homepage' && res.location == 'sidebar_card');
        //     console.log("that.isShowLeft================================", that.isShowLeft)
        //     if (that.isShowLeft) {
        //         //此处可以直接操作领取红包
        //         //...写下你的红包领取逻辑
        //         let oldDay = localStorage.getItem("oldDay");

        //         if (!oldDay) {
        //             that.enterLabel.string = "领取奖励"
        //         } else {
        //             let isSameDay = that.isSameDay(parseInt(oldDay), new Date().valueOf());
        //             if (isSameDay) {
        //                 that.enterLabel.string = "领取奖励"
        //             } else {
        //                 that.enterLabel.string = "入口有奖"
        //             }
        //         }
        //     } else {
        //         that.setRewardLabel()
        //     }
        // });
        // @ts-ignore
        //判断用户手机是否具备侧边
        // tt.checkScene({
        //     scene: "sidebar",
        //     success: (res) => {
        //         //具备时更新状态
        //         that.isShowLeft = true;
        //         that.giftButton.active = true;
        //         return;
        //     },
        //     fail: (res) => {
        //         //隐藏按钮，显示不支持提示
        //         that.giftButton.active = false;
        //     }
        // });

        // this.setRewardLabel()
    }

    private setRewardLabel() {
        // let that = this;

        // let oldDay = localStorage.getItem("oldDay");
        // if (!oldDay) {
        //     that.enterLabel.string = "入口有奖"
        // } else {
        //     let isSameDay = that.isSameDay(parseInt(oldDay), new Date().valueOf());
        //     if (isSameDay) {
        //         that.enterLabel.string = "领取奖励"
        //     } else {
        //         that.enterLabel.string = "入口有奖"
        //     }
        // }
    }


    //游戏圈
    onClick_giftButton() {
        // let that = this;
        // // @ts-ignore
        // // if (typeof ks != 'undefined') {
        // //     App.view.openView(ViewName.Single.eKsCebianView);
        // //     return;
        // // }

        // let oldDay = localStorage.getItem("oldDay");
        // let isSameDay = this.isSameDay(parseInt(oldDay), new Date().valueOf())
        // console.log("isSameDay=======>", isSameDay)
        // if (isSameDay) {
        //     App.view.showMsgTips("내일 꼭 가져가세요")
        //     return;
        // }

        // if (this.enterLabel.string == "보상을 받으세요") {
        //     this.getReward()
        //     return;
        // }

        // App.view.openView(ViewName.Single.eCebianView);
    }

    //侧边栏进入领取奖励
    private getReward() {
        localStorage.setItem("oldDay", new Date().valueOf() + "");
        App.view.showMsgTips("금화 50개 획득 축하드립니다")
        GlobalFuncHelper.setGold(50);
        App.event.emit(EventName.Game.UpdataGold);
    }

    private isSameDay(startTime, endTime) {
        const startTimeMs = new Date(startTime).setHours(0, 0, 0, 0);
        const endTimeMs = new Date(endTime).setHours(0, 0, 0, 0);
        return startTimeMs === endTimeMs ? true : false
    }


}


