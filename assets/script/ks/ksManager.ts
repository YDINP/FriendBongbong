import { _decorator, Component, Node } from 'cc';
import { StorageHelper } from '../utils/storageHelper';
const { ccclass, property } = _decorator;

@ccclass('ksManager')
class ksManager {
    /** 是否是从侧边了进入的，领取奖励 */
    public isCanGetReward:boolean = false;

    /** 是否从侧边栏进入 */
    onShow(){
         // @ts-ignore
         if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        let that = this;
        console.log("onShow")
        // @ts-ignore
        ks.onShow((result)=>{
            console.log(JSON.stringify(result))
            that.isCanGetReward = result.sidebar_new;
        });  
    }

    /** 侧边了是否可用 */
    isCebianAviable(cb:Function){
        console.log("isCebianAviable")
        // @ts-ignore
        if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            cb(false);
            return;
        }
        let that = this;
        
        // @ts-ignore
        ks.checkSliderBarIsAvailable({
            success: (result) => {
                console.log("侧边栏调用成功");
                console.log(JSON.stringify(result));
                cb(result.available);
            },
            fail: (result) => {
                console.log("侧边栏调用失败");
                console.log(JSON.stringify(result));
                cb(false);
            },
        })
    
    }
    /** 登录 */
    login(){
        console.log("校验登录session  login")
        this.onShow();
        let that = this;
        // @ts-ignore
        if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        console.log("校验登录session")
        // @ts-ignore
        ks.checkSession({  
            success: function() {  
              //登录态有效  
              that.authorize();
            },  
            fail: function() {  
              that.startLogin();
            }  
          })  
          
    }

    /** 登录code */
    getLoginCode(){
        return StorageHelper.getData("loginCode", '');
    }

    /** 侧边栏界面上的open_id */
    getOpenId(){
        
        let openid = StorageHelper.getData("openId");
        if(!openid){
            this.startLogin();
        }
        return openid;
    }

    private open_id:string = "";
    /** 开始登录 */
    public startLogin(){
        let that = this;
         // @ts-ignore
         if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        console.log("开始登录")
        // @ts-ignore
        ks.login({  
            success: function(res) {  
              console.log(res);
              console.log(res.code);
              console.log("res.gameUserld: "+res.gameUserId);
              this.open_id=  res.gameUserld;
              StorageHelper.setData("loginCode",res.code);
              StorageHelper.setData("openId",res.gameUserId);
              that.checkIsAuthorized();
            },  
            fail: function(error) {  
              console.error(error);  
            },  
            complete: function() {  
              console.log("login complete");  
            }  
          })
    }

    /** 检测是否已经授权过了 */
    private checkIsAuthorized(){
        let that = this;
        // @ts-ignore
        if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        console.log("检测是否已经授权过了")
        // @ts-ignore
        ks.getSetting({  
            success: (scope) => {  
                console.log("授权信息")
                console.log(JSON.stringify(scope));
                if(scope.userInfo){
                    that.getUserinfo();
                }
                else{
                    that.authorize();
                }
            },  
            fail: (error) => {  
                console.log("检测是否已经授权过了信息失败: " + JSON.stringify(error));  
            },  
            complete:() => {  
                console.log("检测是否已经授权过了完成"); 
            }  
        });  
        
    }

    /** 开始授权 */
    private authorize(){
        let that = this;
        // @ts-ignore
        if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        console.log("开始授权")
        // @ts-ignore
        ks.authorize({  
            scope: "scope.userInfo",  
            success: () => {  
                console.log("授权获取用户信息成功");  
            },  
            fail: (error) => {  
                console.log("授权获取用户信息失败: " + JSON.stringify(error));  
            },  
            complete:() => {  
                console.log("授权获取用户信息完成");  
                that.getUserinfo();
            }  
        });  
        
    }
    /** 获取玩家基本信息 */
    private getUserinfo(){
        let that = this;
        // @ts-ignore
        if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        console.log("获取玩家基本信息")
        // @ts-ignore
        ks.getUserInfo({  
            success: (result) => {  
                  console.log("获取用户信息成功：" + JSON.stringify(result));  
                  const openid = result.userInfo.openid;
                  const nickId = result.userInfo.nickId;
                  console.log('openid:', openid);
                  console.log('nickId:', nickId);
              },  
              fail: (error) => {  
                  console.log("获取用户信息失败: " + JSON.stringify(error));  
              },  
              complete:() => {  
                  console.log("获取用户信息完成");  
              }  
          });  
          
    }

    /** 获取系统基础信息 */
    getSystemInfo(){
        let that = this;
        // @ts-ignore
        if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        console.log("获取快手基础信息")
        try {  
            // @ts-ignore
            const res = ks.getSystemInfoSync()  
            console.log(res.model)  
            console.log(res.pixelRatio)  
            console.log(res.windowWidth)  
            console.log(res.windowHeight)  
            console.log(res.language)  
            console.log(res.version)  
            console.log(res.platform)  
          } catch (e) {  
            // Do something when catch error  
          }  
          
    }

    /** 分享 */
    shareMessage(){
        let that = this;
        // @ts-ignore
        if (typeof ks === 'undefined') {
            // console.log('非快手小游戏环境，无法创建广告');
            return;
        }
        // @ts-ignore
        ks.getLaunchOptionsSync()
    }

    /** 获取 openid 和 unionid */
    sendGetRequest() {
        console.log("开始请求open_id数据")
        const xhr = new XMLHttpRequest();
        let JSCODE = this.getLoginCode();
        let APPID = "ks713257591179987153";
        let SECRET = "TcvvEuZopYl5EJu_BY8ZDg";
        let authorization_code = 10;
        
        // 替换为实际要请求的 API 地址
        const url = `https://open.kuaishou.com/game/minigame/jscode2session?app_id=${APPID}&app_secret=${SECRET}&js_code=${JSCODE}&grant_type=${authorization_code}`; 

        xhr.open('GET', url, true);
        xhr.onreadystatechange = () => {
            if (xhr.readyState === 4) {
                if (xhr.status === 200) {
                    console.log('请求成功:', xhr.responseText);
                } else {
                    console.error('请求失败，状态码:', xhr.status);
                }
            }
        };

        xhr.send();
    }

    /** 复制文本 */
   async onCopyButtonClick(str:string) {
        const textToCopy = str; // 替换为实际要复制的文本
        // @ts-ignore
        await ks.setClipboardData({
            data: 'hello world',
        });
        // @ts-ignore
        const { data } = await ks.getClipboardData();
        
        console.log("copy-----------")
        console.log(data); // hello world
        

        // @ts-ignore
        if (typeof ks !== 'undefined' && ks.setClipboardData) {
            // @ts-ignore
            ks.setClipboardData({
                data: textToCopy,
                success: () => {
                    console.log('复制成功');
                    // 可以在这里添加提示用户复制成功的逻辑，如弹出提示框
                    // @ts-ignore
                    ks.showToast({  
                        title: '复制成功',  
                        icon: 'success',  
                        duration: 1000  
                      })  
                      
                },
                fail: (err) => {
                    console.error('复制失败:', err);
                    // 可以在这里添加提示用户复制失败的逻辑
                }
            });
        } else {
            console.error('快手小游戏 API 不可用');
        }
    }
}

export let ksMgr = new ksManager();