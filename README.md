## 注意事项
<p>开发环境：后端 jdk1.8，前端 node16.20.0</p>
<p>
本项目只提供视频会议功能，项目采用的是static静态变量存储的数据，数据库、Redis接入需要开发者自行实现
</p>
<p>账号：admin 密码：admin123456</p>
<p style="color: red">
前端项目中将/vite.config.js#51行改成自己本地的ip地址，这样其他设备访问的时候
才能正常调用后端接口，访问前端页面的时候请使用https + 本地ip访问，请不要使用localhost或127.0.0.1打开页面，
前后端项目启动后，手机和电脑连接同一个wifi访问 https://电脑的ip:5173/，如果找不到ip请看npm run dev启动时打印的访问地址
<br/>
</p>
<p>
如果部署到互联网需要在服务器安装coturn服务（文档最后有安装方式），一定要配置https证书，没有https是不能使用webrtc接口的。
</p>

```js
// 项目中配置coturn服务，/src/views/meeting/Main/hooks/use-event.js#18行
const serverConfig = {
  iceServers: [
    { urls: 'stun:你的域名:3478' },
    {
      urls: 'turn:你的域名:3478',
      username: 'admin',
      credential: '123456',
    },
  ],
};
const pc = new RTCPeerConnection(serverConfig);
```

## 后端

springboot直接启动，不需要数据库、redis，缓存和数据库这些需要开发者自己根据实际需求实现

### 项目结构

```
  |-- common                     公共资源
  |   |-- controller             公共接口
  |   |-- filter                 全局过滤器
  |   |   |-- AuthFilter.class   验证token权限，放行白名单  
  |   |-- pojo                    
  |-- config                     springboot 项目配置
  |-- meeting                    会议模块
  |   |-- controller             会议接口
  |   |-- pojo                   
  |-- socket                     websocket
  |   |-- pojo 
  |   |   |-- Websocket.class    websocket消息相关
  |-- utils                      工具类
```

### 接口

#### 登录接口 POST

- url

```
/api/login
```

- 入参

```json5

{
  "userName": "",
  "password": "",
  // 验证码
  "code": "",
  // 验证码标识
  "key": ""
}

```

- 响应

```json5
{
  "code": "200",
  "message": "success",
  "result": "token"
}
```

#### 验证码接口 GET

- url

```
/api/code
```

- 响应

```json5
{
  "code": "200",
  "message": "success",
  "result": {
    // 验证码
    "img": "base64",
    // 验证码标识
    "key": "key"
  }
}
```

#### 获取会议成员 GET

- url

```
/api/meeting/members?meetingId=111
```

- 响应

```json5
{
  "code": "200",
  "message": "success",
  "result": [
    {
      id: "id",
      // socket连接的唯一标识，通过该标识发送指令给指定用户
      uuid: "uuid",
      name: "name",
      avatar: "avatar"
    }
  ]
}
```

#### 创建会议 POST

- url

```
/api/meeting/create
```

- 入参

```json5
{
  // 会议名称
  "title": "title",
  // 会议密码
  "password": "password"
}
```

- 响应

```json5
{
  "code": "200",
  "message": "success",
  "result": {
    // 会议ID
    "meetingId": "meetingId",
    // 会议密钥
    "ticket": "ticket"
  }
}
```

#### 加入会议 POST
首页加入会议的按钮触发，这个接口只是用来下发密钥，用户加入会议需要在Ready页面使用socket发送JOIN事件
- url

```
/api/meeting/create
```

- 入参

```json5
{
  // 会议ID
  "meetingId": "meetingId",
  // 会议密码
  "password": "password"
}
```

- 响应

```json5
{
  "code": "200",
  "message": "success",
  // 密码正确会有会议密钥，如果用户没有输入密码则没有密钥，需要等到管理员通过才会下发密钥
  "result": "ticket"
}
```


## websocket监听消息
服务端监听客户发送的消息

### PING

- 无入参

### OFFER
监听客户端发送的OFFER
- 入参

```json5
{
  "code": "OFFER",
  "data": {
    "targetId": "targetId",
    "description": {
      "sdp": "sdp",
      "type": "offer"
    }
  }
}
```

### ANSWER
监听客户端发送的ANSWER
- 入参

```json5
{
  "code": "ANSWER",
  "data": {
    "targetId": "targetId",
    "description": {
      "sdp": "sdp",
      "type": "answer"
    }
  }
}
```

### CANDIDATE
监听客户端发送的CANDIDATE
- 入参

```json5
{
  "code": "CANDIDATE",
  "data": {
    "targetId": "targetId",
    // 以下数据从webrtc接口获取
    "candidate": {
      "candidate": "candidate",
      "sdpMLineIndex": "sdpMLineIndex",
      "sdpMid": "sdpMid",
      "usernameFragment": "usernameFragment"
    }
  }
}
```
### JOIN
在/src/main/Ready页面【加入会议】按钮触发
监听客户端申请加入会议
- 入参

```json5
{
  "code": "JOIN",
  "data": {
    "meetingId": "meetingId",
    "name": "name",
    "avatar": "avatar",
    // 会议密钥
    "ticket": "ticket"
  }
}
```
### JOIN_REJECT
监听会议管理员拒绝入会申请
- 入参

```json5
{
  "code": "JOIN_REJECT",
  "data": {
    "targetId": "targetId",
    "meetingId": "meetingId"
  }
}
```

### JOIN_RESOLVE
监听会议管理员通过入会申请
- 入参

```json5
{
  "code": "JOIN_RESOLVE",
  "data": {
    "targetId": "targetId",
    "meetingId": "meetingId"
  }
}
```

### ENTER
监听客户端进入会议事件
- 入参

```json5
{
  "code": "ENTER",
  "data": {
    "meetingId": "meetingId",
    "name": "name",
    "avatar": "avatar",
    "ticket": "ticket",
  }
}
```
### HANGUP
监听客户端挂断事件
- 入参

```json5
{}
```

## websocket下发消息
服务端下发的消息在客户端监听
### PONG

- 无入参

### OFFER
将用户发送的offer转发给会议的其他成员
- 入参

```json5
{
  "code": "OFFER",
  "data": {
    "fromId": "fromId",
    "description": {
      "sdp": "sdp",
      "type": "offer"
    }
  }
}
```

### ANSWER
将用户发送的answer转发给会议的其他成员
- 入参

```json5
{
  "code": "ANSWER",
  "data": {
    "fromId": "fromId",
    "description": {
      "sdp": "sdp",
      "type": "answer"
    }
  }
}
```
### CANDIDATE
将用户发送的candidate转发给会议的其他成员
- 入参

```json5
{
  "code": "CANDIDATE",
  "data": {
    "fromId": "fromId",
    // 传递发送方的candidate给目标用户
    "candidate": {
      "candidate": "candidate",
      "sdpMLineIndex": "sdpMLineIndex",
      "sdpMid": "sdpMid",
      "usernameFragment": "usernameFragment"
    }
  }
}
```
### JOIN_CONFIRM
用户进入会议没有输入密码时，需要下发消息给会议管理员确认，会议管理员确认通过后才能进入会议
- 入参

```json5
{
  "code": "JOIN_CONFIRM",
  "data": {
    "fromName": "fromName",
    "fromAvatar": "fromAvatar",
    "fromId": "fromId",
    "meetingId": "meetingId"
  }
}
```
### JOIN_REJECT
管理员拒绝了用户的入会申请、管理员不在线、会议的ticket密钥失效都会下发此消息
- 入参

```json5
{
  "code": "JOIN_REJECT",
  "data": {
    "message": "会议发起人拒绝了您的请求",
    "meetingId": "meetingId"
  }
}
```

### JOIN_RESOLVE
用户发送JOIN携带ticket进入会议，ticket校验通过会下发此消息，会议管理员通过了用户的入会申请会下发此消息并携带ticket给用户
- 入参

```json5
{
  "code": "JOIN_RESOLVE",
  "data": {
    "fromId": "fromId",
    "meetingId": "meetingId",
    "ticket": "ticket"
  }
}
```
### ENTER
用户接收到JOIN_RESOLVE会触发页面跳转进入会议页面，进入会议页面发送ENTER给其他成员，服务端负责将ENTER下发给其他成员
- 入参

```json5
{
  "code": "ENTER",
  "data": {
    "name": "name",
    "avatar": "avatar",
    "fromId": "fromId",
    "meetingId": "meetingId"
  }
}
```
### HANGUP
服务端接收客户端的HANGUP挂断事件，并将该事件下发给其他成员
- 入参

```json5
{
  "code": "HANGUP",
  "data": {
    "fromId": "fromId",
    "meetingId": "meetingId"
  }
}
```
### HANGUP_SUCCESS
服务端接收客户端的HANGUP挂断事件，通知客户端挂断成功，只通知挂断发起人
- 入参

```json5
{
  "code": "HANGUP_SUCCESS",
  "data": {}
}
```
## 登录模块

本项目只有在用户创建会议的时候强制要求登录，未登录的情况下可以根据会议id进入会议，登录成功后后台会下发token，
这个token只用来记录用户的登录状态，里面保存了用户的基础信息

## 会议模块

#### 创建会议

用户登录后创建会议，创建人是会议发起人（会议管理员）</br>
情景一：创建人设置了会议密码用户加入会议时如果时如果输入了正确的会议密码 + 会议ID直接进入会议，不需要管理员确认。
如果用户没有输入密码，会向管理员发出入会申请，需要管理员同意才能进入会议<br/>
情景二：创建人没有设置会议密码，用户申请加入会议时只能等待管理员的确认，用户不能直接进入会议。此时如果管理员没有在会议中，或者管理不是登录状态
其他成员都无法进入会议，因为系统判定管理员离线，无法下发入会申请给管理员。

#### 加入会议

用户输入会议ID + 密码进入会议，系统校验通过后会下发ticket（会议门票），每个会议的门票都时唯一的，用户在发送socket指令时会传递ticket
如果ticket没有校验通过会自动掉线。会议的ticket和用户登录的token都是使用jwt签发。开发者可根据实际需求改成其他方式。见server/utils/JWTUtil.java

#### 会议ID

会议ID为9位数的纯数字，生成规则见server/utils/MeetingUtil.java #21行，开发者根据实际需求调整生成方式，保证唯一即可

## websocket通信指令设计

|       指令        |   客户端    | 说明                                                     |   服务端    | 说明                                                                                      |
|:---------------:|:--------:|--------------------------------------------------------|:--------:|-----------------------------------------------------------------------------------------|
| CONNECT_SUCCESS |    监听    |                                                        |    发送    | socket连接成功后推送给客户端                                                                       |
|      PING       |    发送    | 客户端保持socket连接                                          | 监听 \| 发送 | 接收到PING后下发PONG给客户端                                                                      |
|      PONG       |    监听    |                                                        |    发送    | 接收到PING后下发PONG给客户端                                                                      | 
|      OFFER      | 发送 \| 监听 | 入会后发送OFFER给其他成员</br>监听服务端下发的OFFER，收到OFFER后发送ANSWER     | 监听 \| 发送 | 服务端将接收的OFFER转发给其他成员                                                                     |
|     ANSWER      | 发送 \| 监听 | 收到OFFER后发送ANSWER</br>监听服务端下发的ANSWER设置远端的SDP描述信息        | 监听 \| 发送 | 服务端接收到ANSWER后转发给其他成员                                                                    |
|    CANDIDATE    | 发送 \| 监听 | 交换候选地址                                                 | 监听 \| 发送 | 服务端接收到CANDIDATE后转发给其他成员                                                                 |
|      JOIN       |    发送    | 用户申请加入会议                                               |    监听    | 服务端接收到JOIN后，校验用户提交的ticket，ticket校验通过直接下发JOIN_RESOLVE，如果用户没有ticket，通知管理员确认下发JOIN_CONFIRM |
|  JOIN_CONFIRM   |    监听    | 管理员监听入会申请确认事件                                          |    发送    | 通知管理员确认用户入会信息                                                                           |
|  JOIN_RESOLVE   | 发送 \| 监听 | 管理员通过入会申请发送JOIN_RESOLVE给申请人</br>监听入会通过触发页面跳转           | 监听 \| 发送 | 服务端接收到JOIN_RESOLVE表示管理员通过入会申请，将JOIN_RESOLVE转发给申请人                                       |
|   JOIN_REJECT   | 发送 \| 监听 | 发送JOIN_REJECT表示拒绝用户入会申请</br>监听JOIN_REJECT事件弹窗提示用户拒绝的原因 | 监听 \| 发送 | 管理员拒绝、管理员离线、会议ticket过期或有误、会议ID不存在、会议密码错误                                                |
|      ENTER      | 发送 \| 监听 | 申请人进入会议页面后发送ENTER</br>会议其他成员监听新成员入会                    | 监听 \| 发送 | 将用户进入会议的消息转发给其他成员                                                                       |
|     HANGUP      | 发送 \| 监听 | 发起挂断</br>会议其他人监听成员挂断                                   | 监听 \| 发送 | 将用户挂断的消息转发给其他成员                                                                         |
| HANGUP_SUCCESS  |    监听    | 发起挂断成功                                                 |    发送    | 接收到用户HANGUP事件后通知用户挂断成功，只通知挂断发起人                                                         |

<font style="color: red">*JOIN相关的事件表示用户申请加入会议，ENTER是用户拿到了会议ticket进入到会议</font>

## 前端

### 命令行

```bash
# 安装项目依赖，node v16.20.0
npm install
# 启动项目
npm run dev
# 打包项目
npm run build
```

### 配置请求代理

```js
export default defineConfig(({command, mode, ssrBuild}) => {
  return {
    server: {
      open: true,
      port: 9527,
      host: '0.0.0.0',
      // 这里必要用ssl证书，https访问项目
      https: {
        key: fs.readFileSync('cert/liguangtao.cn.key'),
        cert: fs.readFileSync('cert/liguangtao.cn.pem'),
      },
      proxy: {
        '/api': {
          // 这里用本地的ip地址，不要用127.0.0.1，localhost，要不然两台电脑|手机通话的时候访问不到接口
          target: 'http://10.10.16.201:9090',
          changeOrigin: true,
          // 开启websocket代理
          ws: true,
        },
      },
    },
  }
})
```

### 项目结构说明

```
|-- public 公共资源
|-- src
| |-- api 接口
| |-- assets 图片资源
| | |-- icons svg图标
| |-- components 公共业务组件
| | |-- copy-text 复制到剪切板
| | |-- loading 加载动画
| | |-- message 重写的Message弹窗
| | |-- svg-icon svg 图标
| |-- constants 常量
| |-- hooks 钩子函数
| | |-- use-copy 文本复制
| | |-- use-storage 缓存
| |-- plugins 插件
| | |-- element-plus 自定义导入element-plus
| | |-- icon 注册svg图标
| | |-- storage 注册缓存接口
| |-- router 路由
| |-- styles 样式
| |-- utils 工具
| | |-- global 全局变量
| | |-- request axios请求库
| | |-- socket websocket封装
| | |-- storage localstorage缓存封装
| |-- views 页面
| | |-- home 首页
| | |-- login 登录
| | |-- meeting 会议
| | |-- Confirm 会议准备页面
| | |-- MAIN 会议页面

```

### 依赖库

| 库名称          | 用途说明      | 源代码                                     |
|--------------|-----------|-----------------------------------------|
| vue3         |           | https://cn.vuejs.org/                   |
| vue-router   |           | https://router.vuejs.org/zh/            |
| vite         |           | https://vitejs.cn/                      |
| element-plus |           | https://element-plus.org/zh-CN/         |
| axios        |           | http://www.axios-js.com/                |
| dayjs        |           | https://dayjs.fenxianglu.cn/            |
| clipboard    | 将文本复制到剪切板 | https://www.npmjs.com/package/clipboard |

### 辅助工具

| 库名称                     | 用途说明       | 源代码                                                   |
|-------------------------|------------|-------------------------------------------------------|
| eslint                  |            | https://eslint.bootcss.com/                           |
| prettier                |            | https://prettier.io/                                  |
| vite-plugin-compression | 打包输出gzip文件 |                                                       |
| vite-plugin-svg-icons   | svg图标集成    |                                                       |
| unplugin-auto-import    | 自动导入       | https://www.npmjs.com/package/unplugin-auto-import    |
| unplugin-vue-components | vue3自动导入   | https://www.npmjs.com/package/unplugin-vue-components |

## 安装coturn服务，让应用可以在互联网使用
### 安装依赖
```bash
yum install -y make gcc cc gcc-c++ wget openssl-devel libevent libevent-devel openssl 
```
### 安装coturn
```bash
yum install coturn
```

### 修改配置 /etc/turnserver.conf
```bash
# 先备份默认配置
mv ./turnserver.conf ./turnserver.conf.bak
```
```bash
# 生成ssl证书
openssl req -x509 -newkey rsa:1024 -keyout /etc/coturn/turn.key -out /etc/coturn/turn.pem -days 9999 -nodes
```
创建一个新的配置文件turnserver.conf
```bash
# turnserver.conf
listening-port=3478
listening-ip=0.0.0.0
# 公网ip地址
relay-ip=42.0.0.213
# 公网ip地址
external-ip=42.0.0.213
# 账号:密码
user=admin:123456
# 准备一个域名
realm=domain.cn
min-port=49152
max-port=65535
cli-password=qwerty
# 下面这个是用openssl生成的私钥和公钥
cert=/etc/coturn/turn.pem
pkey=/etc/coturn/turn.key
```

### 添加账号密码
```bash
# 这里要和上面的配置保持一致，账号、密码、域名
turnadmin -a -u admin -p 123456 -r domain.cn
```
### 配置防火墙
```bash
# 开放防火墙端口，云主机还需要到对应的云平台开放端口
firewall-cmd --zone=public --add-port=3478/udp --permanent
firewall-cmd --zone=public --add-port=3478/tcp --permanent
```
### 启动 | 停止服务
```bash
# 启动服务
turnserver -v -a -o -c
# 停止服务
ps -ef | grep turnserver 
kill -9 xxxx 
```
