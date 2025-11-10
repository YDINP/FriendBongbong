import { SingletonClass } from "./singletonClass";

import { ToolsHelper } from "../utils/toolsHelper";
import { AssetManager, Material, Node, sys } from "cc";

/**
 * 平台管理
 */
export class PlatformManager extends SingletonClass<PlatformManager> {

    public async onInit() {
    }

    /** 获取当期运行环境 */
    public getPlatform() {
    }

}