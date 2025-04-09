package com.hnuit.skilio.server.web.wxUser.service;

import com.hnuit.skilio.common.result.Result;
import com.hnuit.skilio.server.web.wxUser.pojo.vo.ChatLastMessageVO;

import java.util.List;

public interface ChatDomainService {



    List<ChatLastMessageVO> getChatSessionsList();
}
