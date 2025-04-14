/**
 *
 * @Description: index
 * @Author: Mr.Li
 * @E-mail:
 * @Date: 10/29/2024 00:30
 */
import request from '@/utils/request';

export function getMeetingMembers(meetingId) {
  return request.get('/meeting/members', { params: { meetingId } });
}

export function login({ userName, password, code, key }) {
  return request.post('/login', { userName, password, code, key });
}

export function getCode() {
  return request.get('/code');
}

export function createMeeting({ title, password }) {
  return request.post('/meeting/create', { title, password });
}

export function joinMeeting({ meetingId, password }) {
  return request.post('/meeting/join', { meetingId, password });
}

export function getUserInfo() {
  return request.get('/user/info');
}

export function getUserDetailedInfo() {
  return request.get('/user/detailedInfo');
}
