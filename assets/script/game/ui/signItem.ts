import { _decorator, Component, Label, Node, sys, tween, Vec3 } from 'cc';
import { BaseNodeCmpt } from 'db://assets/script/components/baseNodeCmpt';
import { App } from 'db://assets/script/core/app';
import { StorageHelper, StorageHelperKey } from 'db://assets/script/utils/storageHelper';
import { Advertise } from 'db://assets/script/wx/advertise';
const { ccclass, property } = _decorator;

export interface insigns {
	id : number,//索引
	day : number,//日期
	gold : number,//金币
}

export class signsData {
	 public static data:insigns[] = [
		{id : 1, day : 1, gold : 500, },
		{id : 2, day : 2, gold : 500, },
		{id : 3, day : 3, gold : 500, },
		{id : 4, day : 4, gold : 500, },
		{id : 5, day : 5, gold : 500, },
		{id : 6, day : 6, gold : 500, },
		{id : 7, day : 7, gold : 1000, },
	]
}


@ccclass('SignItem')
export class SignItem extends BaseNodeCmpt {
    @property(Label)
    titleLb: Label = undefined;

    @property(Label)
    goldLb: Label = undefined;
    
    @property(Node)
    signTag: Node = undefined;


    @property(Label)
    titleLb2: Label = undefined;

    @property(Label)
    goldLb2: Label = undefined;

    @property(Node)
    signTag2: Node = undefined;


    @property(Node)
    signTag3: Node = undefined;

    private _data: insigns = null;

    private _isOnload: boolean = false;
    
    private _today: number = 0;

    async onLoad() {
        super.onLoad();
        this._today = this.today();
        this._isOnload = true;
        this.signTag.active = false;
        this.signTag2.active = false;
        this.signTag3.active = false;
        let name = this.node.name;
        let day = name.substring(name.length - 1, name.length);
        this._data = await this.getSignDataById(Number(day));
        if (this._data) {
            this._setInfo();
            this._refreshState();
        }
    }

    /**
     * 签到数据
     * @returns 
     */
    public getSignDataById(id: number): insigns {
        let list = signsData.data;
        for (let i = 0; i < list.length; i++) {
            if (list[i].id == id) {
                return list[i];
            }
        }
        return list[0];
    }


    onEnable() {
        if (this._isOnload) {
            this._isOnload = false;
            return;
        }
        this._refreshState();
    }

    private _setInfo() {
        this.titleLb.string = `${this._getDay(this._data.day)} 일차`;
        this.titleLb2.string = `${this._getDay(this._data.day)} 일차`;
        this.goldLb.string = `x${this._data.gold}`;
        this.goldLb2.string = `x${this._data.gold}`;
    }

    onClick_btn(evt: any/*TouchEvent*/) {
        let time = 0.1;
        App.audio.play('button_click');
        // tween(this.node).to(time, { scale: new Vec3(1.1, 1.1, 1.1) }, { easing: 'circOut' }).call(() => {
        //     tween(this.node).to(time, { scale: new Vec3(1, 1, 1) }, { easing: 'circIn' }).start();
        // }).start();

        if (this.signTag3.active) return;
        // audioManager.playOneShot(Clips.btn_1);
        let sign = StorageHelper.getData(StorageHelperKey.sign,0);
        let signday = StorageHelper.getData(StorageHelperKey.signDay,0);
        if (this._data.day == sign + 1 && signday != this._today) {
            App.view.showMsgTips("획득 완료");

            let count = +StorageHelper.getData(StorageHelperKey.Gold,0);
            StorageHelper.setData(StorageHelperKey.Gold,count+this._data.gold);
            App.event.emit("UpdataGold")
            App.audio.play('coinin');

            StorageHelper.setData(StorageHelperKey.sign, sign + 1);
            StorageHelper.setData(StorageHelperKey.signDay, this._today);
            this._refreshState();
            // Advertise.showInterstitialAds();
            
            window['Hi5'].SaveData();
        }
        else if (this._data.day > sign + 1 ) {//|| signday == this._today
            App.view.showMsgTips("내일 이후에 받을 수 있어요.");
        }
    }

    private _refreshState() {
        let sign = StorageHelper.getData(StorageHelperKey.sign, 0);
        let signday = StorageHelper.getData(StorageHelperKey.signDay, 0);
        this.signTag.active = false;
        this.signTag2.active = false;
        this.signTag3.active = false;
        if (this._data.day <= sign && sign > 0) {
            this.signTag2.active = true;
            this.signTag3.active = true;
        }
        if (this._data.day == sign + 1 && signday != this._today) {
            this.signTag.active = true;
        }
        else {// if (this._data.day > sign + 1 || signday == this._today)
            this.signTag2.active = true;
        }
        // if (sign >= 7 && signday != this._today) {
        //     StorageHelper.setData(StorageHelperKey.sign, 0);
        //     StorageHelper.setData(StorageHelperKey.signDay, 0);
        //     sign = 0;
        // }
    }

    private _getDay(num: number) {
        return num;
        // switch (num) {
        //     case 1: return "一"
        //     case 2: return "二"
        //     case 3: return "三"
        //     case 4: return "四"
        //     case 5: return "五"
        //     case 6: return "六"
        //     case 7: return "七"
        // }
    }

    private today() {
        const currentYear = new Date().getFullYear().toString();
        // 今天减今年的第一天（xxxx年01月01日）
        const hasTimestamp = new Date().getTime() - new Date(currentYear).getTime();
        // 86400000 = 24 * 60 * 60 * 1000
        const hasDays = Math.ceil(hasTimestamp / 86400000) + 1;
        // console.log('今天是%s年中的第%s天', currentYear, hasDays);
        return hasDays;
    }

    onClick_hideBtn(){
        App.audio.play('button_click');
        this.node.active = false;
    }
}


/**
 * 获取当天是一年中的第几天
 */
// export function getDay(): number {
//     const currentYear = new Date().getFullYear().toString();
//     // 今天减今年的第一天（xxxx年01月01日）
//     const hasTimestamp = new Date().getTime() - new Date(currentYear).getTime();
//     // 86400000 = 24 * 60 * 60 * 1000
//     const hasDays = Math.ceil(hasTimestamp / 86400000) + 1;
//     console.log('今天是%s年中的第%s天', currentYear, hasDays);
//     return hasDays;
// }
