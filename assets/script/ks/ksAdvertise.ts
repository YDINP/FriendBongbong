import { _decorator, Component, Node } from 'cc';
import { GlobalFuncHelper } from '../utils/globalFuncHelper';
import { App } from '../core/app';
const { ccclass, property } = _decorator;

@ccclass('KuaishouAdvertise')
class KuaishouAdvertise  {
    public bannerAd = null;//banner广告
    public videoAdv = null;//激励式视频广告
    public interstitialAd = null;//插屏广告

    public bannerId: string = "adunit-67328867ad3b09d0";// banner广告id
    public videoId: string = "2300023528_01";// 激励式视频广告id
    public interstitialId: string = "adunit-7b0ae2e4ba9317fd";// 插屏r广告id

    constructor() {
        // @ts-ignore
        if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        // this.init();
    }

    init(){
         // @ts-ignore
         if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        console.log("初始化广告组建")
        console.log('--------------init ads ks-----------------');
        /** 激励视频 */
        let param:any = {};  
        param.adUnitId = this.videoId;  
        param.multiton = true; //需要注意再看一个生效的版本11.11.40  
        param.multitonRewardMsg =  ['更多奖励1'];  
        param.multitonRewardTimes =  1;  
        param.progressTip = false;  
        // @ts-ignore
        let rewardedVideoAd = ks.createRewardedVideoAd(param);  
        this.videoAdv = rewardedVideoAd;

        /** 插屏广告 */
        param = {};  
        param.adUnitId = this.interstitialId;  
        // @ts-ignore
        let interstitialAd = ks.createInterstitialAd(param);
        this.interstitialAd = interstitialAd

        /** banner广告 */
        // @ts-ignore
        const systemInfo = ks.getSystemInfoSync();
        // @ts-ignore
        this.bannerAd = ks.createBannerAd({
            // @ts-ignore
            adUnitId: this.bannerId,
            style: {
                left: (systemInfo.windowWidth - 300) / 2,
                top: systemInfo.windowHeight - 50, // 假设高度为 50，可按需调整
                width: 300,
            },
        });

        this.bannerAd.onLoad(() => {
            console.log('Banner 广告加载成功');
        });

        this.bannerAd.onError((err: any) => {
            console.error('Banner 广告加载失败', err);
        });
        let that = this;
        this.bannerAd.onResize((size: any) => {
            console.log('Banner 广告尺寸变化', size);
            that.bannerAd.style.left = (systemInfo.windowWidth - size.width) / 2;
            that.bannerAd.style.top = systemInfo.windowHeight - size.height;
        });
    }

    //显示banner广告
    showBannerAds() {
        // @ts-ignore
        if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        if (!this.bannerAd) {
            this.init();
        }
        // 在适合的场景显示 Banner 广告
        this.bannerAd.show();
    }

    // 隐藏banner广告
    hideBannerAds() {
        // @ts-ignore
        if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        this.bannerAd.hide();

    }

    /** 播放激励视频广告 */
    showVideoAds(success?:Function,fail?:Function){
        // @ts-ignore
        if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        if(!this.videoAdv)this.init();
        let rewardedVideoAd = this.videoAdv;
        if (rewardedVideoAd) {  
            rewardedVideoAd.onClose(res => {  
                // 用户点击了【关闭广告】按钮  
                if (res && res.isEnded) {  
                    // 正常播放结束，可以下发游戏奖励  
                    success && success();
                }  
                else {  
                    // 播放中途退出，不下发游戏奖励  
                    fail && fail();
                }  
            })
            rewardedVideoAd.onError(res => {  
                // 激励视频广告Error事件  
            })  
            let p = rewardedVideoAd.show()  
            p.then(function(result){  
                // 激励视频展示成功  
                console.log(`show rewarded video ad success, result is ${result}`)  
            }).catch(function(error){  
                // 激励视频展示失败  
                console.log(`show rewarded video ad failed, error is ${error}`)
                console.log(JSON.stringify(error))
            })  
        } else {  
            console.log("创建激励视频组件失败");  
        } 
    }

    /** 播放插屏广告 */
    showInterstitialAds(){
        // @ts-ignore
        if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        if(!this.interstitialAd)this.init();
        let interstitialAd =  this.interstitialAd;
        if (interstitialAd) {  
            interstitialAd.onClose(res => {  
                // 插屏广告关闭事件  
            })  
            interstitialAd.onError(res => {  
                // 插屏广告Error事件  
            })  
            let p = interstitialAd.show()  
            p.then(function(result){  
                // 插屏广告展示成功  
                console.log(`show interstitial ad success, result is ${result}`)  
            }).catch(function(error){  
                // 插屏广告展示失败  
                console.log(`show interstitial ad failed, error is ${error}`)  
                if (error.code === -10005) {  
                    // 表明当前app版本不支持插屏广告，可以提醒用户升级app版本  
                }  
            })  
        } else {  
            console.log("创建插屏广告组件失败");  
        }  
    }
}


export let ksAdvertise = new KuaishouAdvertise();