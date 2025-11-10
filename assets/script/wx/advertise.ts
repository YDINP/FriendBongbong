import { sys } from "cc";
import { EventName } from "../const/eventName";
import { App } from "../core/app";
import { GlobalFuncHelper } from "../utils/globalFuncHelper";
import { StorageHelper, StorageHelperKey } from "../utils/storageHelper";
import { ksAdvertise } from "../ks/ksAdvertise";
import { SdkManager } from "../dy/DyManager";

export class Ads {
    public bannerAdv = null;//banner广告
    public videoAdv = null;//激励式视频广告
    public interstitialAd = null;//插屏广告
    public customAd = null;//插屏广告

    /**  */
    public bannerId: string = "adunit-a7d72996645b924e";// banner广告id
    public videoId: string = "adunit-7b01b23bb183a0d1";// 激励式视频广告id
    public interstitialId: string = "adunit-283b46c3407de722";// 插屏r广告id
    public customAdId: string = "adunit-6fe820d88adb3021";// 格子广告id
    constructor() {
        this.init();
    }
    createBannerAds() {
        // @ts-ignore
        if (typeof ks != 'undefined') return;
        if (sys.platform != sys.Platform.WECHAT_GAME) return;
        // @ts-ignore
        let winSize = wx.getSystemInfoSync();//获取像素size
        // 创建 Banner 广告实例，提前初始化
        let bannerWidth = 300
        let bannerHeight = 80
        // @ts-ignore
        let bannerAdv = wx.createCustomAd({
            adUnitId: this.bannerId,//传入自己的id，此处为banner广告位ID
            adIntervals: 30,//定时刷新，最低30S
            style: {
                left: (winSize.windowWidth - bannerWidth) / 2,
                top: winSize.windowHeight - bannerHeight,
                width: bannerWidth,
            },
        })

        //重新定banner位置
        bannerAdv.onResize((res) => {
            bannerAdv.style.top = winSize.windowHeight - bannerAdv.style.realHeight - 1;
        })
        // // 在适合的场景显示 Banner 广告
        // bannerAdv.show();//不建议直接显示
        //拉取失败处理
        bannerAdv.onError((err) => {
            console.log(err);
        })
        bannerAdv.onLoad(() => {
            console.log("Banner广告加载成功");
        });
        this.bannerAdv = bannerAdv;
    }

    createVideoAds() {
        // @ts-ignore
        if (typeof ks != 'undefined') return;
        if (sys.platform != sys.Platform.WECHAT_GAME) return;
        console.log('--------------init ads-----------------');

        // this.createBannerAds();
        // @ts-ignore 创建激励视频广告实例，提前初始化
        let videoAdv = wx.createRewardedVideoAd({
            adUnitId: this.videoId//传入自己的id，此处为视频广告位ID
        })
        videoAdv.onError((err) => {
            console.log(err);
        })
        this.videoAdv = videoAdv;
    }

    init() {
        // @ts-ignore
        if (typeof ks != 'undefined') return;
        if (sys.platform != sys.Platform.WECHAT_GAME) return;
        console.log('--------------init ads-----------------');

        // this.createBannerAds();
        // @ts-ignore 创建激励视频广告实例，提前初始化
        this.createVideoAds();
        // 创建插屏广告实例，提前初始化
        // @ts-ignore
        if (wx.createInterstitialAd) {
            // @ts-ignore
            let interstitialAd = wx.createInterstitialAd({
                adUnitId: this.interstitialId//传入自己的id，此处为插屏广告位ID
            })
            this.interstitialAd = interstitialAd;
        }

        // @ts-ignore
        let this_phone_Height = wx.getSystemInfoSync().windowHeight;
        // @ts-ignore
        let this_phone_Width = wx.getSystemInfoSync().windowWidth;
        // @ts-ignore
        this.customAd = wx.createCustomAd({
            adUnitId: this.customAdId,
            adIntervals: 31,
            style: {
                left: 0,
                top: 60,
                width: this_phone_Width,// 用于设置组件宽度，只有部分模板才支持，如矩阵格子模板
                fixed: 70 // fixed 只适用于小程序环境
            }
        });

        this.customAd.onLoad(() => console.log('原生模板广告加载成功'));
        this.customAd.onError(err => console.log(err));
    }

    /** 显示格子广告 */
    showCoustomAd() {
        // @ts-ignore
        if (typeof ks != 'undefined') return;
        if (sys.platform != sys.Platform.WECHAT_GAME) return;
        this.customAd.show();
    }

    /** 隐藏格子广告 */
    hideCoustomAd() {
        // @ts-ignore
        if (typeof ks != 'undefined') return;
        if (sys.platform != sys.Platform.WECHAT_GAME) return;
        this.customAd.hide();
    }
    //显示banner广告
    showBannerAds() {
        ksAdvertise.showBannerAds();
        // @ts-ignore
        if (typeof ks != 'undefined') return;
        if (sys.platform != sys.Platform.WECHAT_GAME) return;
        this.hideBannerAds();
        if (!this.bannerAdv) {
            this.createBannerAds();
        }
        // 在适合的场景显示 Banner 广告
        // @ts-ignore
        setTimeout(() => {
            this.bannerAdv.show();
        }, 200);
    }

    // 隐藏banner广告
    hideBannerAds() {
        ksAdvertise.hideBannerAds();
        // @ts-ignore
        if (typeof ks != 'undefined') return;
        if (sys.platform != sys.Platform.WECHAT_GAME) return;
        // if (!this.bannerAdv) {
        //     this.createBannerAds();
        // }
        // @ts-ignore
        if (this.bannerAdv) {
            this.bannerAdv.destroy();
            this.bannerAdv = null;
        }
        console.log("hidebanner-----" + this.bannerAdv);
    }

    //显示视频广告
    showVideoAds(success?: Function, fail?: Function) {
        if(sys.platform == sys.Platform.MOBILE_BROWSER || App.gameLogic.isTest){
            success && success();
            return;
        }
        SdkManager.instance.initVideoAd();
        SdkManager.instance.showVideoAd(success,fail);
        ksAdvertise.showVideoAds(success,fail);
        if(sys.platform == sys.Platform.BYTEDANCE_MINI_GAME)return;
        // @ts-ignore
        if (typeof ks != 'undefined') return;
        if (sys.platform != sys.Platform.WECHAT_GAME) {
            success && success();
            return;
        }
        this.createVideoAds();
        // 在适合的场景显示 Video 广告
        // @ts-ignore
        let videoAdv = this.videoAdv;
        // 用户触发广告后，显示激励视频广告
        // @ts-ignore
        videoAdv.show().catch(() => {
            // 失败重试
            // @ts-ignore
            videoAdv.load()
                // @ts-ignore
                .then(() => videoAdv.show())
                .catch(err => {
                    console.log('激励视频 广告显示失败')
                })
        })
        // @ts-ignore
        //拉取异常处理
        videoAdv.onError((err) => {
            console.log(err);
        })

        // @ts-ignore
        videoAdv.onClose((res) => {
            if (!videoAdv) return;
            // @ts-ignore
            videoAdv.offClose();//需要清除回调，否则第N次广告会一次性给N个奖励
            //关闭
            if (res && res.isEnded || res === undefined) {
                success && success();

            } else {
                //播放退出，不下发奖励
            }
            if (!!StorageHelper.getBooleanData(StorageHelperKey.Music_Status)) {
                // App.audio.resumeMusic();
            }
            this.videoAdv = null;
        })
    }

    // 显示插件广告
    showInterstitialAds() {
        // SdkManager.instance.initInterstitialAd();
        // SdkManager.instance.showInterstitialAd();
        // ksAdvertise.showInterstitialAds();
        // // @ts-ignore
        // if (typeof ks != 'undefined') return;
        // if (sys.platform != sys.Platform.WECHAT_GAME) return;
        // let interstitialAd = this.interstitialAd;
        // // 在适合的场景显示插屏广告
        // if (interstitialAd) {
        //     // @ts-ignore
        //     interstitialAd.show().catch((err) => {
        //         console.error(err)
        //     })
        // }

    }
}

export let Advertise = new Ads();