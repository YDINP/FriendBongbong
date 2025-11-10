import { _decorator, input, Input, Vec2, geometry, Camera, PhysicsSystem, EventTouch, v3 } from 'cc';
import { BaseNodeCmpt } from '../../components/baseNodeCmpt';
import { EventName } from '../../const/eventName';
import { App } from '../../core/app';
const { ccclass, property } = _decorator;
/**
 * 射线碰撞检测
 */
@ccclass('screenRayCmpt')
export class screenRayCmpt extends BaseNodeCmpt {
    private isCanDo: boolean = false;
    onLoad() {
        super.onLoad();
    }
    start() {
        this.node.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this);
        this.node.on(Input.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.on(Input.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
    }

    onTouchStart(event: EventTouch) {
        if (this.isCanDo) return;
        this.isCanDo = true;
        App.event.emit(EventName.Game.TouchStart, event.getUILocation(),event.getDeltaX());
    }

    onTouchMove(event: EventTouch) {
        if (!this.isCanDo) {
            this.isCanDo = true;
            return;
        }
        App.event.emit(EventName.Game.TouchMove, event.getUILocation(),event.getDeltaX());
    }

    onTouchEnd(event: EventTouch) {
        this.isCanDo = false;
        App.event.emit(EventName.Game.TouchEnd, event.getUILocation(),event.getDeltaX());
    }

}