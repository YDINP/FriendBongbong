import { _decorator, Node, Vec3, UITransform, Vec2, v3, tween, RigidBody2D, Collider2D, Contact2DType, IPhysics2DContact, size, v2 } from 'cc';
import { EventName } from '../../../const/eventName';
import { LevelConfig } from '../../../const/levelConfig';
import { App } from '../../../core/app';
import { CocosHelper } from '../../../utils/cocosHelper';
import { GlobalFuncHelper } from '../../../utils/globalFuncHelper';
import { ToolsHelper } from '../../../utils/toolsHelper';
import { BaseViewCmpt } from '../../../components/baseViewCmpt';
import { BaseNodeCmpt } from '../../../components/baseNodeCmpt';
import { EmoteStatus } from '../../../const/enumConst';
const { ccclass, property } = _decorator;

@ccclass('gridCmpt')
export class gridCmpt extends BaseNodeCmpt {
    public type:number = 0;
    private eye:Node = null;
    private left:Node = null;
    private right:Node = null;
    private mouth:Node = null;
    private mouth2:Node = null;
    private emoteStatus:EmoteStatus = EmoteStatus.joy;
    public index:number = 0;
    /** 是否已经发生过一次碰撞 */
    public isCollidered:boolean = false;
    private isCanChangeEmote:boolean = true;
    private t:Node = null;
    private isEyesMoving:boolean = false;

    onLoad() {
        super.onLoad();
        this.playMergeAction();
        this.type = +this.node.name;
        this.index = GlobalFuncHelper.getSearchIndex();
        this.eye = this.viewList.get("t/eye");
        this.left = this.viewList.get("t/eye/left");
        this.right = this.viewList.get("t/eye/right");
        this.mouth = this.viewList.get("t/mouth");
        this.mouth2 = this.viewList.get("t/mouth2");
        this.t = this.viewList.get("t");
        this.changeEmote();
        this.schedule(()=>{
            this.handleColliderStatus();
        },8+Math.random()*10);
        this.schedule(()=>{
            this.isCanChangeEmote = true;
        },1);

        App.event.on(EventName.Game.HuanyuanEye,this.evtHuanyuanEye,this);
    }
    async start(){
        let collider = this.node.getComponent(Collider2D);
        if (collider) {
            collider.on(Contact2DType.BEGIN_CONTACT, this.onBeginContact, this);
            collider.on(Contact2DType.END_CONTACT, this.onEndContact, this);
        }
        await ToolsHelper.delayTime(0.2);
    }

    initData(){

    }

    isInside(pos: Vec3): boolean {
        let width = this.node.getComponent(UITransform).width;
        let curPos = this.node.position;
        if (Math.abs(pos.x - curPos.x) <= width / 2 && Math.abs(pos.y - curPos.y) <= width / 2) return true;
        return false;
    }

    onBeginContact (selfCollider: Collider2D, otherCollider: Collider2D, contact: IPhysics2DContact | null) {
        // 只在两个碰撞体开始接触时被调用一次
        let type1 = selfCollider.node.name;
        let type2 = otherCollider.node.name;
        if(type1!=type2){
            if(+type1){
                selfCollider.node.getComponent(gridCmpt).handleColliderOthersToChangeFace();
                this.isCollidered = true;
            }
            if(+type2){
                otherCollider.node.getComponent(gridCmpt).handleColliderOthersToChangeFace();
                this.isCollidered = true;
            }
            return;
        }
        let bool = this.node.getComponent(RigidBody2D).enabled; 
        if(!bool)return;
        this.isCollidered = true;
        selfCollider.node.getComponent(gridCmpt).showRigidBodys(false);
        // otherCollider.node.getComponent(gridCmpt).showRigidBodys(false);
        // console.log(selfCollider.node.name,otherCollider.node.name);
        App.event.emit(EventName.Game.StartMerge,this);
    }
    onEndContact (selfCollider: Collider2D, otherCollider: Collider2D, contact: IPhysics2DContact | null) {
        // 只在两个碰撞体结束接触时被调用一次
        // console.log('onEndContact');
    }

    /** 隐藏和显示刚体组件 */
    async showRigidBodys(bool:boolean){
        this.node.getComponent(RigidBody2D).enabled = bool;
        if(bool){
            this.node.getComponent(RigidBody2D).gravityScale = 8;

            await ToolsHelper.delayTime(1);
            if(!this.isValid)return;
            this.emoteStatus = EmoteStatus.normal;
            this.changeEmote();  
        }
    }

    /** 切换表情状态  */
    changeEmote(){
        if(!this.isValid)return;
        this.left.getChildByName("normal").active = this.emoteStatus == EmoteStatus.normal;
        this.left.getChildByName("joy").active = this.emoteStatus == EmoteStatus.joy;
        this.left.getChildByName("dead").active = this.emoteStatus == EmoteStatus.dead;
        this.right.getChildByName("normal").active = this.emoteStatus == EmoteStatus.normal;
        this.right.getChildByName("joy").active = this.emoteStatus == EmoteStatus.joy;
        this.right.getChildByName("dead").active = this.emoteStatus == EmoteStatus.dead;
        if(this.mouth){
            this.mouth.getChildByName("normal").active = this.emoteStatus == EmoteStatus.normal;
            this.mouth.getChildByName("joy").active = this.emoteStatus == EmoteStatus.joy;
            this.mouth.getChildByName("dead").active = this.emoteStatus == EmoteStatus.dead;
        }
        if(this.mouth2){
            this.mouth2.getChildByName("normal").active = this.emoteStatus == EmoteStatus.normal;
            this.mouth2.getChildByName("joy").active = this.emoteStatus == EmoteStatus.joy;
            this.mouth2.getChildByName("dead").active = this.emoteStatus == EmoteStatus.dead;
        }
    }

    /** 碰撞的时候切换表情控制 */
    handleColliderOthersToChangeFace(){
        if(!this.isCanChangeEmote)return;
        this.isCanChangeEmote = false;
        this.handleColliderStatus();
    }

    async handleColliderStatus(){
        this.emoteStatus = EmoteStatus.joy;
        if(this.isEyesMoving){
            this.emoteStatus = EmoteStatus.normal;
        }
        this.changeEmote();
        await ToolsHelper.delayTime(1);
        this.emoteStatus = EmoteStatus.normal;
        this.changeEmote();
    }

    removeSelf(){
        this.node.destroy();
    }

    refresh(){
        let regid= this.node.getComponent(RigidBody2D);
        let li = this.type*10000
        // console.log(li);
        let force =  v2(Math.random()*li-500,Math.random()*li-500)
        regid.applyForce(force,v2(0,0),true);
    }

    playMergeAction(){
        this.node.scale = v3();
        let scale = 1;
        tween(this.node).to(0.2,{scale:v3(scale,scale,scale)},{easing:'backOut'}).call(()=>{
            if(!this.isValid)return;
            // tween(this.node).to(0.2,{scale:v3(1,1,1)}).start()
        }).start();
    }

    handleEyeMove(angle:number){
        let R = 10;
        if(this.type>4){
            R=20;
        }
        let x = R*Math.cos(angle);
        let y = R*Math.sin(angle);
        this.t.setPosition(x,y);
    }

    evtHuanyuanEye(isRotate:boolean,pp:Vec3){
        if(!this.isValid)return;
        if(isRotate){
            this.isEyesMoving = true;
            let p = this.t.parent.getComponent(UITransform).convertToNodeSpaceAR(pp);
            let pos = this.node.position;
            let ratio = Math.atan2(p.y-pos.y,p.x-pos.x);
            this.handleEyeMove(ratio);
            return;
        }
        tween(this.t).to(0.2,{position:v3()}).call(()=>{
            if(!this.isValid)return;
            this.isEyesMoving = false;
        }).start();
    }
    
}