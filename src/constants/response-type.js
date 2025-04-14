export const responseType = {
  400: '错误的请求',
  401: '未授权',
  403: '资源禁止访问',
  404: '资源不存在',
  405: '请求方式错误',
  500: '服务器忙，请稍后再试！',
  501: '服务器不支持当前请求！',
  502: '网关异常',
  503: '服务器忙',
  504: '服务器忙',
  413: '文件大小超出限制',
  ECONNABORTED: '请求超时',
  'Network Error': '网络异常',
  A0204: '首次登录请修改密码',
  A0207: '距上次修改密码超过90天，请修改密码！',
  A0309: '页面已过期',
  A0230: 'token无效或已过期',
}

export const loginResponseType = {
  init_password: 'A0204',
  update_password: 'A0207',
}
