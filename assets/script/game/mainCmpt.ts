import { EventKeyboard, Input, Node, input, instantiate, _decorator, Slider, EventTouch, sys, PhysicsSystem2D, EPhysics2DDrawFlags } from 'cc';
import { BaseNodeCmpt } from '../components/baseNodeCmpt';
import { EventName } from '../const/eventName';
import { LevelConfig } from '../const/levelConfig';
import { ModleNameConst } from '../const/modleNameConst';
import { ViewName } from '../const/viewNameConst';
import { App } from '../core/app';
import { ResLoadHelper } from '../utils/resLoadHelper';
import { Advertise } from '../wx/advertise';
import { SdkManager } from '../dy/DyManager';
import { ksAdvertise } from '../ks/ksAdvertise';
import { GlobalFuncHelper } from "../utils/globalFuncHelper"
import { StorageHelper, StorageHelperKey } from "../utils/storageHelper"

import Hi5 from './Hi5';

const { ccclass, property } = _decorator;

@ccclass('mainCmpt')
export class mainCmpt extends BaseNodeCmpt {
    @property(Node)
    canvase: Node = null;
    // @property({type:String, displayName: 'banner广告' })
    // bannerAds: string = '';
    // @property({type:String, displayName: '插屏广告' })    
    // insert: string = '';
    // @property({type:String, displayName: '激励广告' })    
    // reward: string = '';
    // @property({type:String, displayName: '格子广告' })    
    // customAd: string = '';

    onLoad() {
        super.onLoad();

        window['Hi5'] = Hi5;
        const localGameData = {
        }
        window['Hi5'].Init_SDK(this.Hi5_onPostMessage.bind(this), localGameData);

        window['Hi5'].LoadEnd();
        // App.init(this.canvase);
        // this.initView();
        // this.initAdvertise();
        return;
        PhysicsSystem2D.instance.debugDrawFlags = EPhysics2DDrawFlags.Aabb |
            EPhysics2DDrawFlags.Pair |
            EPhysics2DDrawFlags.CenterOfMass |
            EPhysics2DDrawFlags.Joint |
            EPhysics2DDrawFlags.Shape;
    }


    // 게임에서 구현해줘야 함. 
    Hi5_onPostMessage(data) {
        const Hi5 = window['Hi5'];
        Hi5.log(data.fromhi5action)
        switch (data.fromhi5action) {

            case Hi5.MESSAGE.GAME_DATA:
                // Hi5.LoadEnd() 호출한후에 SDK측에서 유저 정보 , 저장된 게임 데이타 보내줌.
                // data.data.game_data, data.data.user_data, data.data.rank_data

                Hi5.log(data.data.game_data)
                Hi5.log(data.data.user_data)
                // 초기화 끝나고 메인메뉴 호출 해줌. 
                // ** 메인 메뉴 필요할때만 보여줌 . 
                // Hi5.ShowMainMenu(Hi5.MainMenuType.GAME_FIRST);
                App.init(this.canvase);
                this.initView();
                // this.initAdvertise();

                break;

            case Hi5.MESSAGE.SHOW_RANK:
                //{status:0, msg:''} status=0 일떄 성공, >0 이면 실패 , msg에 실패 노트.
                Hi5.log(data.data)
                break;

            case Hi5.MESSAGE.SUBMIT_SCORE:
                //{status:0, msg:''} status=0 일떄 성공, >0 이면 실패 , msg에 실패 노트.
                Hi5.log(data.data)
                break;

            case Hi5.MESSAGE.SHOW_AD:
                // {status:0, type:'show|userEarnedReward', msg:'', addata:{}}
                console.log("lastAdId--> " + Hi5.lastAd.aid);
                if (data.data.status === 0) {
                    Hi5.log(data.data.type)
                    if (data.data.type == "show" || data.data.type == "userEarnedReward") {
                        // 보여줄때 기록하고 ,
                        Hi5.lastShowAd = true;
                    } else if (data.data.type == "dismissed") {
                        // 닫을때 처리 해보자.
                        if (Hi5.lastShowAd && Hi5.lastAd) {
                            //
                            console.log("adKey--> " + Hi5.lastAd.key);
                            //
                            setTimeout(() => {
                                switch (Hi5.lastAd.key) {
                                    case 'reward_Tips':
                                        App.event.emit(EventName.Game.reward_Tips_Success);
                                        break;
                                    case 'reward_Refresh':
                                        App.event.emit(EventName.Game.reward_Refresh_Success);
                                        break;
                                    case 'reward_Login':
                                        App.event.emit(EventName.Game.reward_Login_Success);
                                        break;
                                    case 'default_ad':
                                        break;
                                    default:
                                        break;
                                }
                                Hi5.lastShowAd = false;
                                Hi5.lastAd = undefined;
                            }, 200);
                        }else{
                            Hi5.lastShowAd = false;
                            Hi5.lastAd = undefined;
                        }
                        App.audio.resumeMusic();
                    }
                } else {
                    Hi5.log(data.data.msg)
                    Hi5.lastShowAd = false;
                    Hi5.lastAd = undefined;
                }
                break;
            case Hi5.MESSAGE.LOAD_AD:
                // {status:0,event:event, msg:''}
                console.log("lastAdId--> " + Hi5.lastAd.aid);
                if (data.data.status === 0) {
                    App.audio.stopMusic();
                    Hi5.showAd(Hi5.lastAd);
                } else {
                    Hi5.log(data.data.msg);
                    App.audio.resumeMusic();
                    Hi5.lastAd = undefined;
                }
                break;
            case Hi5.MESSAGE.ITEM_LIST:
                // {status:0, products:[], msg:''}
                /*
                    "products": [
                        {
                            "iconUrl": "https://static.toss.im/appsintoss/271/fef52836-b08f-49af-b358-05c9f9b83bb6.png",
                            "description": "소모성 재화 입니다.",
                            "displayName": "테스트 상품 - 1",
                            "displayAmount": "1100원",
                            "sku": "ait.0000009586.4788652c.6a01d332fa.1297297638"
                        },
                        {
                            "iconUrl": "https://static.toss.im/appsintoss/271/fef52836-b08f-49af-b358-05c9f9b83bb6.png",
                            "description": "소모성 재화 입니다.",
                            "displayName": "테스트 상품 - 2",
                            "displayAmount": "2200원",
                            "sku": "ait.0000009586.041973a0.2ba689033a.1297313568"
                        }
                    ]
                */
                Hi5.log(data.data)
                break;
            case Hi5.MESSAGE.BUY_ITEM:
                // {status:0, event:{}, msg:''}
                /*
                    {
                        "status": 0,
                        "event": {
                            "type": "success",
                            "data": {
                                "currency": "KRW",
                                "displayAmount": "₩5,000",
                                "amount": 5000,
                                "displayName": "멋쟁이 모자",
                                "fraction": 0,
                                "miniAppIconUrl": "",
                                "orderId": "sample_order_id"
                            }
                        },
                        "msg": ""
                    }
                */
                Hi5.log(data.data);
                Hi5.log("lastProductId--> " + Hi5.lastProduct.pid);
                if (data.data.status == 0 && Hi5.lastProduct ) {
                    switch (Hi5.lastProduct.key) {
                        case 'gold':
                            GlobalFuncHelper.setGold(Hi5.lastProduct.amount);
                            App.view.showMsgTips("코인 " + Hi5.lastProduct.amount + "개 구매 성공");
                            break;

                        case 'ads':
                            StorageHelper.setData(StorageHelperKey.Ads, 1);
                            window['Hi5'].SaveData();
                            App.view.showMsgTips("광고 제거 성공");
                            App.event.emit(EventName.Game.UpdataGold);
                            break;
                        default:
                            break;
                    }
                }
                Hi5.lastProduct = undefined;//   

                
                break;
            case Hi5.MESSAGE.SUBMIT_SCORE:
                // {status:0,event:event, msg:''}
                Hi5.log(data.data)
                break;
            case Hi5.MESSAGE.SHARE_TEXT:
                // {status:0,event:event, msg:''}
                Hi5.log(data.data)
                break;
            case Hi5.MESSAGE.SHARE_APP_LINK:
                // {status:0,event:event, msg:''}
                Hi5.log(data.data)
                break;
            case Hi5.MESSAGE.INVITE_FRIEND_REWARDS:
                //{status:0, reward:{amount: event.data.rewardAmount, unit: event.data.rewardUnit}, msg:''}
                if (data.data.status === 0) {
                    //성공시
                    Hi5.log(data.data.reward)
                } else {
                    Hi5.log(data.data.msg)
                }
                break;

            /** H5 SDK 메인 메뉴 창으로 컨트롤 할 경우에만 이하 이벤트 대응 필요 **/
            case Hi5.MESSAGE.START_GAME:
                // 메인 메뉴에서 [게임 시작] 클릭 햇을때 
                break;
            case Hi5.MESSAGE.RESTART_GAME:
                // 메인 메뉴에서 [다시 시작] 클릭 햇을때 
                break;
            case Hi5.MESSAGE.RANK_DATA:
                // 랭킹정보 요청후 , 랭킹정보 받음.
                break;
            case Hi5.MESSAGE.GAME_SETTINGS:
                // 게임 셋팅 창 호출 받었을떄. 
                break;
            case Hi5.MESSAGE.SOUND:
                // data.data.sound 값이 on,off
                break;
        }
    }

    /** 初始化广告 */
    initAdvertise() {
        // if(this.bannerAds){
        //     Advertise.bannerId = this.bannerAds;
        //     SdkManager.instance.bannerId = this.bannerAds;
        //     ksAdvertise.bannerId = this.bannerAds;
        // }
        // if(this.insert){
        //     Advertise.interstitialId = this.insert;
        //     SdkManager.instance.interstitialId = this.insert;
        //     ksAdvertise.interstitialId = this.insert;
        // }
        // if(this.reward){
        //     Advertise.videoId = this.reward;
        //     SdkManager.instance.videoId = this.reward;
        //     ksAdvertise.videoId = this.reward;
        // }
        // Advertise.customAdId = this.customAd;

    }

    addEvent() {
        input.on(Input.EventType.KEY_UP, this.evtKeyUp, this);
        App.event.on(EventName.Game.LoadMap, this.evtStartGame, this);
    }

    initView() {
        App.view.openView(ViewName.Single.eLoadingView);



        // App.view.openView(ViewName.Single.eGameView);
        // this.scheduleOnce(() => {
        //     console.log(LevelConfig.getDefaultData());
        // }, 2);
    }


    evtKeyUp(key: EventKeyboard) {
        App.event.emit(EventName.Game.EndMove);
    }

    onClick_showBtn() {
        App.view.openView(ViewName.Single.eTest)
    }

    /** 开始游戏 */
    evtStartGame() {
        this.addMap();
    }

    async addMap() {
        let map = await ResLoadHelper.loadModle(ModleNameConst.modle.map);
        this.node.addChild(instantiate(map));
    }
}
