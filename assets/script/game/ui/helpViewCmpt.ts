import { _decorator, Component, Node } from 'cc';
import { BaseViewCmpt } from '../../components/baseViewCmpt';
import { App } from '../../core/app';
const { ccclass, property } = _decorator;

@ccclass('helpViewCmpt')
export class helpViewCmpt extends BaseViewCmpt {
    protected onLoad(): void {
        super.onLoad();
    }
    loadExtraData(...args: any[]): void {
        
    }
    onClick_okBtn(){
        App.audio.play('button_click');
        this.onClick_closeBtn();
    }
}

