const _Hi5 = {
    //
    MESSAGE:{
        //game -> sdk
        INIT_SDK : "INIT_SDK", // 게임 로딩 전 초기화
        LOAD_END : "LOAD_END", // 게임 로딩 끝낫을때 호출 , 초기화
        GAME_START: "GAME_START",
        GAME_END: "GAME_END",
        SHOW_HELP: "SHOW_HELP",
        SAVE_DATA : "SAVE_DATA",
        SHOW_MAIN_MENU: "SHOW_MAIN_MENU",
        // GET_RANK : "GET_RANK",// 링킹 정보 요청.

        //
        DATA_SET_ITEM: "DATA_SET_ITEM",
        ITEM_LIST: "ITEM_LIST",
        BUY_ITEM: "BUY_ITEM",
        LOAD_AD: "LOAD_AD",
        SHOW_AD: "SHOW_AD",
        SUBMIT_SCORE: "SUBMIT_SCORE",
        SHOW_RANK: "SHOW_RANK",
        VIBRATION: "VIBRATION",
        SET_Orientation: "SET_Orientation",
        SHARE_TEXT: "SHARE_TEXT",
        SHARE_APP_LINK: "SHARE_APP_LINK",
        INVITE_FRIEND_REWARDS: "INVITE_FRIEND_REWARDS",
        
        //sdk -> game
        GAME_DATA : "GAME_DATA", // 게임 정보




        //
        START_GAME: "START_GAME", // 게임시작
	    RESTART_GAME: "RESTART_GAME", // 게임 재시작
        SOUND : "SOUND",  // 
        RANK_DATA : "RANK_DATA", 
    	GAME_SETTINGS : "GAME_SETTINGS", 
        
    },
    MainMenuType:{
        GAME_FIRST: "GAME_FIRST",
        GAME_END: "GAME_END",
    },
    GameData:{
        high_score: 0, // 최고 점수. [고정]
        score: 0,    // 현재 점수. [고정]
        // 기타 데이타
    },
    UserData:{},
    PlatFormData:{},
    current_time:0,
    callback: null,

    lastProductId: '',
    lastShowAd: false,

    lastProduct: undefined,
    lastAd: undefined,

    // Init_SDK 으로 한번에 초기화 할수 없는 상황 . 
    // 먼저 저장하는 데이터 구조 초기화 , 다음 onMessage 콜백 함수 초기화 .
    Init_GameData(localGameData) {
        window['Hi5'] = this; 
        this.current_time = Math.round(new Date().getTime() / 1000);
	    for(let key in localGameData){
			this.GameData[key] = localGameData[key];
		}
        setInterval(()=>{
            this.current_time++;//
        },1000);
    },
    Init_OnMessage(callback) {
        this.callback = callback;
        window.addEventListener('message', (event)=>{
            this._OnMessage(event);
        });
         this.PostMessage(this.MESSAGE.INIT_SDK, this.GameData);
    },
    // Hi5Game SDK 초기화
    Init_SDK(callback, localGameData) {
        this.Init_GameData(localGameData);
        this.Init_OnMessage(callback);
    },
    // on message 내부 처리.
    _OnMessage(event) {
        if (!event.data) return;
        if (!event.data.fromhi5action) return;
        // console.log('Message received:', event.data);
        // console.log('Is trusted:', event.isTrusted);
        if(event.data.fromhi5action == this.MESSAGE.GAME_DATA){
            if(event.data.data.game_data){
                this.GameData = event.data.data.game_data;//
            }
            if(event.data.data.user_data){
                this.UserData = event.data.data.user_data;//
            }
            if(event.data.data.platform_data){
                this.PlatFormData = event.data.data.platform_data;//
            }
            if(event.data.data.current_time){
                // 서버 초 단위 타임.
                this.current_time = event.data.data.current_time;//
            }
        }
        this.callback(event.data);
    },
    // localStorage
    getItem(key, defalut=undefined) {
        return this.GameData[key] ?? defalut;
    },
    setItem(key, value, submit=true) {
        console.log({key, value});

        this.GameData[key] = value;
        if(submit){
            this.PostMessage(this.MESSAGE.DATA_SET_ITEM, {key:key, value:value});
        }
    },
    SaveData() {
         this.PostMessage(this.MESSAGE.SAVE_DATA, this.GameData);
    },
    // 서버 기준 초 단위 타임 리턴.
    getTime() {
        return this.current_time;
    },
    //Message_
    LoadEnd() {
        this.PostMessage(this.MESSAGE.LOAD_END, {});
    },

    GameStart() {
        this.PostMessage(this.MESSAGE.GAME_START, {});
    },

    GameEnd() {
        this.PostMessage(this.MESSAGE.GAME_END, {});
    },

    ShowHelp() {
        this.PostMessage(this.MESSAGE.SHOW_HELP, {});
    },
    
    GetRank() {
        this.PostMessage(this.MESSAGE.GET_RANK, {});
    },
    //
    getProductItemList() {
        this.PostMessage(this.MESSAGE.ITEM_LIST, {});
    },
    purchaseProduct(product) {
        if(this.lastProduct) {
            return;
        }
        if(!product.hasOwnProperty('pid')){
            alert('pid not found.');
            return;
        }
        this.lastProduct = product;
        this.PostMessage(this.MESSAGE.BUY_ITEM, {productId:this.lastProduct.pid});
    },
    loadAd(ad) {
        if(this.lastAd) {
            return;
        }
        if(!ad.hasOwnProperty('aid')){
            alert('aid not found.');
            return;
        }
        this.lastShowAd = false;
        this.lastAd = ad;
        this.PostMessage(this.MESSAGE.LOAD_AD, {adGroupId:this.lastAd.aid});
    },
    showAd(ad) {
        if(!ad.hasOwnProperty('aid')){
            alert('aid not found.');
            return;
        }
        this.lastShowAd = false;
        this.lastAd = ad;
        this.PostMessage(this.MESSAGE.SHOW_AD, {adGroupId:this.lastAd.aid});
    },
    submitScore(score) {
        this.PostMessage(this.MESSAGE.SUBMIT_SCORE, {score:score});
    },
    showRank() {
        this.PostMessage(this.MESSAGE.SHOW_RANK, {});
    },
    vibration() {
        this.PostMessage(this.MESSAGE.VIBRATION, {});
    },
    //'portrait' | 'landscape';
    setDeviceOrientation(type='portrait') {
        this.PostMessage(this.MESSAGE.SET_Orientation, {type:type});
    },
    shareText(message='') {
        this.PostMessage(this.MESSAGE.SHARE_TEXT, {message:message});
    },
    shareAppLink(appname='', uri='') {
        this.PostMessage(this.MESSAGE.SHARE_APP_LINK, {appname:appname, uri:uri});
    },
    inviteRewards(id) {
        this.PostMessage(this.MESSAGE.INVITE_FRIEND_REWARDS, {id:id});
    },
    getPlatform(){// 현재 플래새폼 toss , kakao , hi5games 등
        return this.PlatFormData?.platform??'';
    },
    getOS(){// ios | android
        return this.PlatFormData?.os??'';
    },
    getDeviceid(){// string
        return this.PlatFormData?.deviceid??'';
    },
    isSupportVibration(){ // 0 진동지원 안함 , 1 진동 지원 함.
        return this.PlatFormData?.vibration??0;
    },
    getSafeArea(){
        return this.PlatFormData?.SafeArea??{"top":0, "bottom":0};
    },
    //
    ShowMainMenu(mode) {
        setTimeout(()=>{
            const _data = {
                mode: mode, // 게임 어느 시점에서 호출햇는지. 게임시작시 game_start, 게임 끝나고 game_end, 기타 other 
            }
            this.PostMessage(this.MESSAGE.SHOW_MAIN_MENU, _data);
        },100);
    },
    
    //
    PostMessage(action,data) {
        if(window.self != window.top){
            window.parent.postMessage({tohi5action:action,data:data},"*");
        }else{
            window.postMessage({tohi5action:action,data:data},"*");
        }
    },

    log(text){
        //console.log(`%cGAME: %c${JSON.stringify(text)}`,'color: yellow;background:black;','color: white;background:black;')
        console.log(JSON.stringify(text))
    },
    // Hi5Game SDK 통신 End
}

export default _Hi5;