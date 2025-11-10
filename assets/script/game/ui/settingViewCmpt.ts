import { _decorator } from 'cc';
import { BaseViewCmpt } from '../../components/baseViewCmpt';
import { App } from '../../core/app';
import { StorageHelper, StorageHelperKey } from '../../utils/storageHelper';
import { Advertise } from '../../wx/advertise';
import { WxMgr } from '../../wx/wxManager';
import { GlobalFuncHelper } from '../../utils/globalFuncHelper';
import { LanguageEnum } from '../../const/enumConst';
const { ccclass, property } = _decorator;

@ccclass('settingViewCmpt')
export class settingViewCmpt extends BaseViewCmpt {
    onLoad() {
        super.onLoad();
        this.updateOperateStatus();
    }

    loadextraData() {
        this.initLanguage();
    }

    updateOperateStatus() {
        this.viewList.get('animNode/content/btnSound/off').active = !StorageHelper.getBooleanData(StorageHelperKey.Music_Eff_Status);
        this.viewList.get('animNode/content/btnMusic/off').active = !StorageHelper.getBooleanData(StorageHelperKey.Music_Status);
        // this.viewList.get('animNode/content/btnVibration/off').active = !StorageHelper.getBooleanData(StorageHelperKey.Zhen_Dong_Status);

        // window['Hi5'].SaveData();
    }
    loadExtraData() {
        Advertise.showBannerAds();
    }

    onClick_btnSound() {
        App.audio.play('button_click');
        StorageHelper.setBooleanData(StorageHelperKey.Music_Eff_Status, !StorageHelper.getBooleanData(StorageHelperKey.Music_Eff_Status))
        this.updateOperateStatus();
    }
    onClick_btnMusic() {
        App.audio.play('button_click');
        StorageHelper.setBooleanData(StorageHelperKey.Music_Status, !StorageHelper.getBooleanData(StorageHelperKey.Music_Status))
        this.updateOperateStatus();
    }
    onClick_btnVibration() {
        App.audio.play('button_click');
        StorageHelper.setBooleanData(StorageHelperKey.Zhen_Dong_Status, !StorageHelper.getBooleanData(StorageHelperKey.Zhen_Dong_Status))
        this.updateOperateStatus();
        WxMgr.vibrate();
    }

    onClick_closeBtn() {
        App.audio.play('button_click');
        super.onClick_closeBtn()
    }

    onClick_homeBtn() {
        this.onClick_closeBtn();
        App.backHome();
    }
    onClick_continueBtn() {
        this.onClick_closeBtn();
        // Advertise.showVideoAds();
    }
    onClick_btnVideo() {
        // Advertise.showVideoAds();
        this.onClick_closeBtn();
    }


    initLanguage(){
        let lan = GlobalFuncHelper.Language;
        this.viewList.get("animNode/content/zhongBtn/s").active = lan == LanguageEnum.Chinese;
        this.viewList.get("animNode/content/enBtn/s").active = lan == LanguageEnum.English;
        this.viewList.get("animNode/content/taiBtn/s").active = lan == LanguageEnum.Thailand;
    }

    onClick_zhongBtn(){
        App.audio.play('button_click');
        App.i18n.setLanguage(LanguageEnum.Chinese);
        this.initLanguage();
    }

    onClick_enBtn(){
        App.audio.play('button_click');
        App.i18n.setLanguage(LanguageEnum.English);
        this.initLanguage();
    }
    onClick_taiBtn(){
        App.audio.play('button_click');
        App.i18n.setLanguage(LanguageEnum.Thailand);
        this.initLanguage();
}

}


