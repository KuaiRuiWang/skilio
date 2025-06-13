package com.hnuit.YOUR_JWT_SECRETaiagent.constant;

public interface FileConstant {

    /**
     * 文件保存目录
     */
    // "user.dir" 表示用户的工作目录，通常是在启动 JVM 时所在的目录，或者在 IDE 中运行程序时项目的根目录。
    String FILE_SAVE_DIR = System.getProperty("user.dir") + "/tmp";
}
