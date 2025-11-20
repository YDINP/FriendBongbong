
import { SingletonClass } from "./singletonClass";
import { I18nManager } from "./i18nManager";
import { EventManager } from "./eventManager";
import { ViewManager } from "./viewManager";
import { AudioManager } from "./audioManager";
import { SubGameManager } from "./subGameManager";
import { PlatformManager } from "./platformManager";
import { UserInfo } from "./userInfo";
import { NoticeManager } from "./noticeManager";
import { StorageHelper , StorageHelperKey} from "../utils/storageHelper";
import TimeManager from "./timeManager";
import { GameLogic } from "../game/logic/gameLogic";
import { WxMgr } from "../wx/wxManager";
import { Prefab, sys } from "cc";
import { ViewName } from "../const/viewNameConst";
import { LevelConfig } from "../const/levelConfig";
import { GlobalFuncHelper } from "../utils/globalFuncHelper"
import Hi5 from "../game/Hi5";
/**
 * App管理
 */
class GameApp extends SingletonClass<GameApp> {
    get user() { return UserInfo.getInstance<UserInfo>(UserInfo); }
    get platform() { return PlatformManager.getInstance<PlatformManager>(PlatformManager); }
    get subGame() { return SubGameManager.getInstance<SubGameManager>(SubGameManager); }
    get view() { return ViewManager.getInstance<ViewManager>(ViewManager); }
    get event() { return EventManager.getInstance<EventManager>(EventManager); }
    get audio() { return AudioManager.getInstance<AudioManager>(AudioManager); }
    get i18n() { return I18nManager.getInstance<I18nManager>(I18nManager); }
    get notice() { return NoticeManager.getInstance<NoticeManager>(NoticeManager); }
    get timer() { return TimeManager.getInstance<TimeManager>(TimeManager); }
    get gameLogic() { return GameLogic.getInstance<GameLogic>(GameLogic); }

    protected async onInit(canvas: Node) {
        // this.i18n.init();
        // this.subGame.init();
        // this.platform.init();
        //
        // window['Hi5'] = Hi5; 


        App.user.init();
        this.audio.init(canvas);
        this.view.init(canvas);
        
        this.timer.init();
        this.gameLogic.init();
        StorageHelper.initData();
        LevelConfig.initData();
        // this.addEvent();
        // if (sys.platform == sys.Platform.WECHAT_GAME) {
        //     WxMgr.init();
        // }
    }

    addEvent() {
        // view.setResizeCallback(this.evtResizeCallback.bind(this));
    }

    backHome() {

        App.view.closeView(ViewName.Single.eGameView);
        App.view.openView(ViewName.Single.eHomeView);
        //
        let lv = LevelConfig.getCurLevel();
        
        window['Hi5'].submitScore(window['Hi5'].getItem("score"));
        window['Hi5'].SaveData();

        const noAd = window['Hi5'].getItem(StorageHelperKey.Ads, 0);
        if(noAd == 1){//광고 삭제 결제를 햇으면;
        }else{
            const ad = GlobalFuncHelper.getAd('default_ad');
            window['Hi5'].loadAd(ad);
        }
    }
}

export const App: GameApp = GameApp.getInstance<GameApp>(GameApp);
// 原生调js需要
window["JsApp"] = App;



