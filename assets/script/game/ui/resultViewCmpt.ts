import { _decorator, Node, instantiate, tween, v3 } from 'cc';
import { BaseViewCmpt } from '../../components/baseViewCmpt';
import { EventName } from '../../const/eventName';
import { LevelConfig } from '../../const/levelConfig';
import { App } from '../../core/app';
import { CocosHelper } from '../../utils/cocosHelper';
import { GlobalFuncHelper } from '../../utils/globalFuncHelper';
import { StorageHelper, StorageHelperKey } from '../../utils/storageHelper';
import { ToolsHelper } from '../../utils/toolsHelper';
import { Advertise } from '../../wx/advertise';
const { ccclass, property } = _decorator;

@ccclass('resultViewCmpt')
export class ResultViewCmpt extends BaseViewCmpt {
    private lbRefresh: Node = null;
    private lbGold: Node = null;
    private starNode: Node = null;
    private scoreNode: Node = null;
    onLoad() {
        super.onLoad();
        this.lbRefresh = this.viewList.get('animNode/lose/lbRefresh')
        this.lbGold = this.viewList.get('animNode/win/t/lbGold')
        this.starNode = this.viewList.get('animNode/win/starNode')

        this.scoreNode = this.viewList.get('animNode/lose/p/score')
    }

    loadExtraData(isWin: boolean) {
        this.viewList.get('animNode/win').active = isWin;
        this.viewList.get('animNode/lose').active = !isWin;
        if (isWin) {
            LevelConfig.nextLevel();
            GlobalFuncHelper.setGold(100);
        }
        this.scheduleOnce(() => {
            if (isWin) {
                App.audio.play('win');
            }
            else {
                App.audio.play('lose');
            }
        }, 0.2);
        // Advertise.showBannerAds();
        // Advertise.showCoustomAd();
        const score = window['Hi5'].getItem("score");
        CocosHelper.updateLabelText(this.scoreNode, "점수: "+score);
    }

    onClick_nextBtn() {
        App.audio.play('button_click');
        this.onClick_closeBtn();
        App.event.emit(EventName.Game.NextLevel);
    }

    onClick_homeBtn() {
        App.audio.play('button_click');
        this.onClick_closeBtn();
        App.backHome();
    }

    onClick_replayBtn() {
        App.audio.play('button_click');
        Advertise.showVideoAds(()=>{
            App.event.emit(EventName.Game.ReAlive);
            this.onClick_closeBtn();
        });
    }

    async playF() {
        await ToolsHelper.delayTime(0.2);
        for (let i = 0; i < 10; i++) {
            this.playFlyCoin(0.5 + (i + 1.5) / 5);
        }
    }

    playFlyCoin(time: number) {
        let coin = instantiate(this.viewList.get('animNode/win/spCoin'));
        coin.active = true;
        this.viewList.get("animNode/win").addChild(coin);
        let p = this.viewList.get('animNode/win/pos1').position;
        coin.setPosition(v3(-50 + Math.random() * 100 + p.x, -50 + Math.random() * 100 + p.y, p.z));
        let endPos = this.viewList.get('animNode/win/pos2').position;
        tween(coin).to(time, { position: endPos }, { easing: 'backIn' }).call(() => {
            GlobalFuncHelper.setGold(10);
            CocosHelper.updateLabelText(this.lbGold, GlobalFuncHelper.getGold());
            coin.destroy();
            App.event.emit(EventName.Game.UpdataGold);
        }).start();
    }
}


