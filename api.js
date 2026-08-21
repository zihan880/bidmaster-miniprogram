// API 配置
const BASE_URL = 'https://api.bidmaster.example.com'; // 待替换为实际地址

// 通用请求封装
function request(url, method = 'GET', data = {}) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: BASE_URL + url,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        'Authorization': wx.getStorageSync('token') ? `Bearer ${wx.getStorageSync('token')}` : ''
      },
      success(res) {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else {
          reject(res);
        }
      },
      fail(err) {
        reject(err);
      }
    });
  });
}

// 招标列表
function getBidList(params = {}) {
  return request('/api/bids', 'GET', params);
}

// 招标详情
function getBidDetail(id) {
  return request(`/api/bids/${id}`, 'GET');
}

// 搜索
function searchBids(keyword, params = {}) {
  return request('/api/search', 'GET', { keyword, ...params });
}

// 订阅
function subscribeBid(bidId) {
  return request('/api/subscribe', 'POST', { bid_id: bidId });
}

// 用户登录
function login(code) {
  return request('/api/auth/wechat', 'POST', { code });
}

// 获取用户信息
function getUserInfo() {
  return request('/api/user/info', 'GET');
}

module.exports = {
  request,
  getBidList,
  getBidDetail,
  searchBids,
  subscribeBid,
  login,
  getUserInfo
};
