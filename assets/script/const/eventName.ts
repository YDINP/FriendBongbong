
/**
 * 游戏事件ID定义
 */
export namespace EventName {
    /** game */
    export enum Game {
        /** 移动 */
        Move = "Move",
        /** 停止移动 */
        EndMove = "EndMove",
        /** 点击到的方块 */
        TouchTile = "TouchTile",
        /** 复活 */
        ReAlive = "ReAlive",
        /** 开始合成 */
        StartMerge = "StartMerge",
        /** 下一关 */
        NextLevel = "NextLevel",
        /** 加载地图 */
        LoadMap = "LoadMap",
        /** 返回主页 */
        BackHome = "BackHome",
        /** 添加星星分数 */
        AddStarScore = "AddStarScore",
        /** 刷新金币 */
        UpdataGold = "UpdataGold",
        /** 刷新网格 */
        ToolRefreshGrid = "ToolRefreshGrid",
        /** 提示道具 */
        RefreshTools = "RefreshTools",
        /** 跳过道具 */
        ToolReturn = "ToolReturn",
        /** 刷新道具数量数据 */
        ToolCountRefresh = "ToolCountRefresh",
        /** 分享 */
        Share = "Share",
        /** 布阵结束 */
        LayoutFinish = "LayoutFinish",
        /** 点击到方块做出回应 */
        ClickedTile = "ClickedTile",
        /** 链接服务器成功 */
        Connected = "Connected",

        /** 触摸事件 */
        TouchStart = "TouchStart",
        TouchMove = "TouchMove",
        TouchEnd = "TouchEnd",
        RemoveFlower = "RemoveFlower",
        AddScore = "AddScore",
        HuanyuanEye = "HuanyuanEye",




        /** 全局倒计时 */
        TIMER_DOWN = "TIMER_DOWN",

        // 접속 보상 2배 광고 보기 성공.
        reward_Login_Success = "reward_Login_Success",
        
        // 망치 보상 광고 보기 성공.
        reward_Tips_Success = "reward_Tips_Success",
        
        // 흔들기 보상 광고 보기 성공.
        reward_Refresh_Success = "reward_Refresh_Success",

    }

    export enum UI {
        /** 旋转 */
        RotateTile = "RotateTile",
        /** 移动摄像机 */
        MoveCarmera = "MoveCarmera",
    }
}
