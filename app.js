// app.js
App({
  globalData: {
    userInfo: null,
    isLoggedIn: false,
    baseUrl: 'http://localhost:8000',
    appId: 'wx2761b28abe6161b9'
  },

  onLaunch() {
    // 检查登录状态
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.globalData.userInfo = userInfo;
      this.globalData.isLoggedIn = true;
    }
  },

  // 模拟获取招标数据（备用）
  getMockBidList() {
    return [
      {
        id: 1,
        title: '某市政府信息化建设项目公开招标',
        type: '政府采购',
        region: '北京市',
        budget: '500-800万元',
        deadline: '2026-09-15',
        publisher: '某市人民政府办公室',
        status: '进行中',
        createTime: '2026-08-10',
        tags: ['IT服务', '智慧城市', '政府'],
        description: '本项目旨在建设某市智慧城市管理平台，包括数据采集系统、数据分析平台和可视化展示系统。',
        requirements: ['具备信息系统集成资质', '近三年有类似项目业绩', '具备完善的技术团队']
      }
    ];
  },

  // 微信登录
  async wechatLogin() {
    try {
      const { code } = await wx.login();
      const baseUrl = this.globalData.baseUrl;
      
      return new Promise((resolve, reject) => {
        wx.request({
          url: `${baseUrl}/api/v1/auth/wechat/login`,
          method: 'POST',
          data: { code },
          success: (res) => {
            if (res.statusCode === 200 && res.data) {
              const { access_token, user } = res.data;
              wx.setStorageSync('token', access_token);
              wx.setStorageSync('userInfo', user);
              this.globalData.isLoggedIn = true;
              this.globalData.userInfo = user;
              resolve(res.data);
            } else {
              reject(res.data);
            }
          },
          fail: (err) => reject(err)
        });
      });
    } catch (err) {
      console.error('登录失败:', err);
      throw err;
    }
  }
});
