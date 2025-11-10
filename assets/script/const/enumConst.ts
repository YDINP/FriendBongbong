//----------------------------------------大厅

import { gridCmpt } from "../game/ui/item/gridCmpt";

/** 窗口类型 */
export enum WindowType {
    /** 大厅 */
    eMap = 1,
    /** 窗口 */
    eView,
    /** 弹窗 */
    eTips,
    /** 跑马灯 */
    eMarquee,
    /** 飘字 */
    eToast,
    eNetwork,
}

/** 窗口打开类型 */
export enum WindowOpenType {
    /** 只能展示这个，立即打开 */
    eSingle = 1,
    /** 可以多个同时存在，一个关闭另一个再打开 */
    eMultiple,
}

//-----------------------------------------游戏
/** 语言 */
export const enum Language {
    /** 葡萄牙语 */
    Portuguese = 0,
    /** 英语 */
    English,
    /** 中文 */
    Chinese
}

/** 语言枚举 */
export const LanguageText = {
    "0": "葡萄牙语",
    "1": "英语",
    "2": "中文",
}

export const LanguageKey = {
    "0": "po",
    "1": "en",
    "2": "cn"
}

/** 游戏运行环境 */
export enum PlatFormType {
    android = 1,
    ios,
    web,
}

/** 分享 */
export interface ShareInfo {
    /** 0:链接，1:图片 */
    type: number;
    /** 链接地址 */
    url: string;
    /** 图片地址 */
    imgPath: string;
}

/**
 *  关卡配置
 */
export interface LevelCfgData {
    level: number,
    fruit:number,
    count:number,
}

/** 领取金币类型 */
export enum GoldType {
    /** 分享 */
    share = 0,
    /** 等级 */
    level,
    /** 星级 */
    star,
}

/** 排行数据 */
export interface RankData {
    star?: number,
    id?: number,
    level?: number,
    icon?: string,
    name?: string,
    gold?: number,
    rank?: number,
    time?: string,
}

export interface IStarData {
    star: number,
    gold: number
}

/** 语言枚举 */
export const LanguageEnum = {
    /** 中文 */
    Chinese: "cn",
    /** 英语 */
    English: "en",
    /** 泰国 */
    Thailand: "tai",
};
/** 表情状态 */
export enum EmoteStatus{
    normal = 0,
    joy,
    dead,
}

export interface mapItem{
    index:number,
    list:gridCmpt[]
}

export enum GameModle{
    level = 0,
    unLimit
}