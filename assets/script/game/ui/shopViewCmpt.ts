import { _decorator, Component, Label, Node } from 'cc';
import { BaseViewCmpt } from '../../components/baseViewCmpt';
import { Advertise } from '../../wx/advertise';
import { App } from '../../core/app';
import { GlobalFuncHelper } from '../../utils/globalFuncHelper';
import { LevelConfig } from '../../const/levelConfig';
import { ToolsHelper } from '../../utils/toolsHelper';
import { StorageHelperKey } from '../../utils/storageHelper';
import { ViewName } from '../../const/viewNameConst';
import { EventName } from '../../const/eventName';
const { ccclass, property } = _decorator;

@ccclass('shopViewCmpt')
export class shopViewCmpt extends BaseViewCmpt {
    @property(Label)
    adsprice: Label;

    @property(Label)
    coinprice: Label;

    protected onLoad(): void {
        super.onLoad();

        const ads = GlobalFuncHelper.getProduct('ads');
        const gold = GlobalFuncHelper.getProduct('gold');

        this.adsprice.string = ads.price;
        this.coinprice.string = gold.price;

        App.event.on(EventName.Game.UpdataGold, () => {
            this.updateNoAdsButton();
        }, this);
    }

    private updateNoAdsButton() {
        const noAd = window['Hi5'].getItem(StorageHelperKey.Ads, 0);
        const noAdNode = this.node.getChildByPath("animNode/content/list/btn3");
        if (noAdNode && noAd == 1) {
            noAdNode.active = false;
        }
    }

    loadExtraData(...args: any[]): void {
        Advertise.showBannerAds();
        Advertise.showCoustomAd();
        this.updateNoAdsButton();
    }
    onClick_btn1() {
        App.audio.play('button_click');
        let gold = GlobalFuncHelper.getGold();
        if (gold < 500) {
            App.view.showMsgTips("코인이 부족해요");
            return;
        }
        LevelConfig.addToolsCount(StorageHelperKey.TipsTool, 1);
        App.view.showMsgTips("구매 성공");
        GlobalFuncHelper.setGold(-500);
        // this.onClick_closeBtn()
    }
    onClick_btn2() {
        App.audio.play('button_click');
        let gold = GlobalFuncHelper.getGold();
        if (gold < 500) {
            App.view.showMsgTips("코인이 부족해요");
            return;
        }
        LevelConfig.addToolsCount(StorageHelperKey.RefreshTools, 1);
        App.view.showMsgTips("구매 성공");
        GlobalFuncHelper.setGold(-500);
        // this.onClick_closeBtn()
    }
    onClick_btn3() {
        // 광고 제거
        // const Product = GlobalFuncHelper.getProduct('ads');
        const noAd = window['Hi5'].getItem(StorageHelperKey.Ads, 0);
        if (noAd == 1) {//광고 삭제 결제를 햇으면;
            App.view.showMsgTips("이미 광고 제거를 구매하셨습니다.");
            return;
        }
        const Product = GlobalFuncHelper.getProduct('ads');
        window['Hi5'].purchaseProduct(Product);
    }
    onClick_btn4() {
        // 코인 팩 01
        // const Product = GlobalFuncHelper.getProduct('gold');
        const Product = GlobalFuncHelper.getProduct('gold');
        window['Hi5'].purchaseProduct(Product);
    }
}

