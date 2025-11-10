import { _decorator, Node, AssetManager, Sprite } from 'cc';
import { BaseViewCmpt } from '../../components/baseViewCmpt';
import { ViewName } from '../../const/viewNameConst';
import { App } from '../../core/app';
import { SoundType } from '../../core/audioManager';
import { CocosHelper } from '../../utils/cocosHelper';
import { ResLoadHelper } from '../../utils/resLoadHelper';
import { ksMgr } from '../../ks/ksManager';
import { ksAdvertise } from '../../ks/ksAdvertise';
const { ccclass } = _decorator;

@ccclass('loadingViewCmpt')
export class loadingViewCmpt extends BaseViewCmpt {
    private spPro: Node = null;
    private lbPro: Node = null;
    onLoad() {
        super.onLoad();
        this.lbPro = this.viewList.get('lbPro');
        this.spPro = this.viewList.get('spPro');
        CocosHelper.updateLabelText(this.lbPro, "로딩중... 0.00%", false);
        this.startLoadResources();
        // App.audio.play('background', SoundType.Music, true);
    }

    loadExtraData(...args: any[]): void {
        // ksMgr.login();
        // ksAdvertise.init();
    }

    startLoadResources() {
        let url = [
            "./prefab/ui/homeView",
            // "./prefab/ui/gameView",
        ];
        ResLoadHelper.preloadPath(url, (finish: number, total: number, item: AssetManager.RequestItem) => {
            let per = `${(finish / total * 100).toFixed(2)}%`;
            if (this.spPro) {
                this.spPro.getComponent(Sprite).fillRange = (finish / total)
                CocosHelper.updateLabelText(this.lbPro, "로딩중... " + per, false);
            }
        }, async () => {
            this.scheduleOnce(() => {
                App.view.openView(ViewName.Single.eHomeView);
                this.onClick_closeBtn();
            }, 1)
        }, async (err) => {
            // 加载出错
        });
    }
}


