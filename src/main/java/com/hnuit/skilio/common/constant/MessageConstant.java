package com.hnuit.skilio.common.constant;

/**
 * 信息提示常量类
 */
public class MessageConstant {
    public  static  final  String ALREADY_EXISTS="用户已存在";
    public static final String PASSWORD_ERROR = "密码错误";
    public static final String ACCOUNT_NOT_FOUND = "账号不存在";
    public static final String ACCOUNT_LOCKED = "账号被锁定";
    public static final String UNKNOWN_ERROR = "未知错误";
    public static final String USER_NOT_LOGIN = "用户未登录";
    public static final String CATEGORY_BE_RELATED_BY_SETMEAL = "当前分类关联了套餐,不能删除";
    public static final String CATEGORY_BE_RELATED_BY_DISH = "当前分类关联了菜品,不能删除";
    public static final String SHOPPING_CART_IS_NULL = "购物车数据为空，不能下单";
    public static final String ADDRESS_BOOK_IS_NULL = "用户地址为空，不能下单";
    public static final String LOGIN_FAILED = "登录失败";
    public static final String UPLOAD_FAILED = "文件上传失败";
    public static final String SETMEAL_ENABLE_FAILED = "套餐内包含未启售菜品，无法启售";
    public static final String PASSWORD_EDIT_FAILED = "密码修改失败";
    public static final String DISH_ON_SALE = "起售中的菜品不能删除";
    public static final String SETMEAL_ON_SALE = "起售中的套餐不能删除";
    public static final String DISH_BE_RELATED_BY_SETMEAL = "当前菜品关联了套餐,不能删除";
    public static final String ORDER_STATUS_ERROR = "订单状态错误";
    public static final String ORDER_NOT_FOUND = "订单不存在";
    
    // 用户相关
    public static final String USER_NOT_FOUND = "用户不存在";
    public static final String OLD_PASSWORD_ERROR = "旧密码错误";
    public static final String UPDATE_FAILED = "更新失败";
    
    // 验证码相关
    public static final String VERIFICATION_CODE_NOT_FOUND = "验证码不存在";
    public static final String VERIFICATION_CODE_EXPIRED = "验证码已过期";
    public static final String VERIFICATION_CODE_ERROR = "验证码错误";
    public static final String VERIFICATION_CODE_EMAIL_MISMATCH = "验证码邮箱不匹配";
    
    // 文件相关
    public static final String ILLEGAL_FILE_TYPE = "非法文件类型";
    public static final String ILLEGAL_VIDEO_FORMAT = "非法视频格式";
    public static final String VIDEO_UPLOAD_FAILED = "视频上传失败";
    public static final String GET_DATE_FAILED = "获取日期失败";
    public static final String CREATE_FOLDER_FAILED = "创建文件夹失败";
    public static final String LIST_FOLDER_FAILED = "获取文件夹内容失败";
    public static final String UPLOAD_TO_FOLDER_FAILED = "上传文件到指定文件夹失败";
    public static final String DELETE_FILE_FAILED = "删除文件或文件夹失败";
    public static final String GET_FILE_INFO_FAILED = "获取文件信息失败";
    public static final String MOVE_FILE_FAILED = "移动文件失败";
    public static final String COPY_FILE_FAILED = "复制文件失败";
    public static final String FILE_NOT_FOUND = "文件不存在";
    public static final String RENAME_FILE_FAILED = "重命名文件失败";
    public static final String GET_DOWNLOAD_URL_FAILED = "获取文件下载URL失败";
    
    // 邮件相关
    public static final String EMAIL_SEND_FAILED = "邮件发送失败";
    
    // Bean操作相关
    public static final String BEAN_COPY_FAILED = "属性拷贝失败";
    
    // 认证相关
    public static final String TOKEN_INVALID = "token无效，请重新登录";
}
