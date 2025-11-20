import { _decorator, Component, Node, Sprite } from 'cc';
import { BaseViewCmpt } from '../../components/baseViewCmpt';
import { EventName } from '../../const/eventName';
import { App } from '../../core/app';
import { CocosHelper } from '../../utils/cocosHelper';
import { StorageHelper, StorageHelperKey } from '../../utils/storageHelper';
import { ToolsHelper } from '../../utils/toolsHelper';
import { Advertise } from '../../wx/advertise';
import { GlobalFuncHelper } from '../../utils/globalFuncHelper';
const { ccclass, property } = _decorator;

@ccclass('onlineRewardViewCmpt')
export class onlineRewardViewCmpt extends BaseViewCmpt {
    private lbGet: Node = null;
    private getBtn: Node = null;
    private get2Btn: Node = null;
    onLoad() {
        super.onLoad();
        this.lbGet = this.viewList.get("animNode/content/getBtn/lbGet");
        this.getBtn = this.viewList.get("animNode/content/getBtn");
        this.get2Btn = this.viewList.get("animNode/content/get2Btn");
    }
    addEvents() {
        App.event.on(EventName.Game.TIMER_DOWN, this.evtTimeDown, this);
        App.event.on(EventName.Game.reward_Login_Success, this.reward_Login_Success, this);
    }

    loadExtraData(...args: any[]): void {
        Advertise.showInterstitialAds();
    }
    evtTimeDown() {
        let time = App.timer.OnlineTime;
        let str = ToolsHelper.toMinBySeconds2(time);
        if (time < 0) {
            str = "획득";
        }
        CocosHelper.updateLabelText(this.lbGet, str);
        this.getBtn.getComponent(Sprite).grayscale = time > 0;
        this.get2Btn.getComponent(Sprite).grayscale = time > 0;
    }

    onClick_videoGetBtn() {
        Advertise.showVideoAds(()=>{
            let count = +StorageHelper.getData(StorageHelperKey.RefreshTools, 0);
            StorageHelper.setData(StorageHelperKey.RefreshTools, count + 1);
            count = +StorageHelper.getData(StorageHelperKey.TipsTool, 0);
            StorageHelper.setData(StorageHelperKey.TipsTool, count + 1);
            App.view.showMsgTips("획득 성공");
            this.onClick_closeBtn();
        });
    }

    onClick_getBtn() {
        if (App.timer.OnlineTime > 0) {
            App.view.showMsgTips("접속 보상 시간에 도달하지 못했습니다")
            return;
        }
        App.timer.OnlineTime = App.timer.OnlineTimeConst;
        this.evtTimeDown();
        let count = +StorageHelper.getData(StorageHelperKey.Gold, 0);
        // StorageHelper.setData(StorageHelperKey.Gold, count + 500);


        GlobalFuncHelper.setGold(500);

        // count = +StorageHelper.getData(StorageHelperKey.TipsTool, 0);
        // StorageHelper.setData(StorageHelperKey.TipsTool, count + 1);
        App.view.showMsgTips("획득 성공");
        this.onClick_closeBtn();
        // window['Hi5'].SaveData();
    }
    onClick_get2Btn() {
        if (App.timer.OnlineTime > 0) {
            App.view.showMsgTips("접속 보상 시간에 도달하지 못했습니다")
            return;
        }
        const ad = GlobalFuncHelper.getAd('reward_Login');
        window['Hi5'].loadAd(ad);
    }

    reward_Login_Success(){
        App.timer.OnlineTime = App.timer.OnlineTimeConst;
        this.evtTimeDown();

        GlobalFuncHelper.setGold(GlobalFuncHelper.Ad.reward_Login.amount);
        App.view.showMsgTips("획득 성공");
        this.onClick_closeBtn();
    }
}