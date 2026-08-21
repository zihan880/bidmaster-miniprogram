// 个人中心页 - 用户信息和订单管理
const app = getApp()

Page({
  data: {
    userInfo: null,
    isLoggedIn: false,
    orders: [],
    menuList: [
      { icon: '📋', title: '我的订单', desc: '查看订单记录', path: '/pages/orders/orders' },
      { icon: '⭐', title: '我的收藏', desc: '查看收藏内容', path: '/pages/favorites/favorites' },
      { icon: '📊', title: '使用统计', desc: '查看数据统计', path: '' },
      { icon: '⚙️', title: '设置', desc: '个人设置', path: '' },
      { icon: '❓', title: '帮助中心', desc: '常见问题', path: '' },
      { icon: '💬', title: '意见反馈', desc: '提交建议', path: '' }
    ],
    stats: {
      totalBids: 0,
      subscribed: 0,
      favorites: 0,
      notifications: 3
    }
  },

  onLoad() {
    this.checkLogin()
  },

  onShow() {
    this.checkLogin()
  },

  checkLogin() {
    const userInfo = wx.getStorageSync('userInfo')
    const isLoggedIn = wx.getStorageSync('isLoggedIn') || app.globalData.isLoggedIn
    
    if (userInfo && isLoggedIn) {
      this.setData({ userInfo, isLoggedIn: true })
      this.loadOrders()
    } else {
      this.setData({ isLoggedIn: false })
    }
  },

  loadOrders() {
    const orders = wx.getStorageSync('orders') || []
    this.setData({ orders })
  },

  onLoginTap() {
    wx.showModal({
      title: '登录提示',
      content: '微信登录功能即将上线，敬请期待！',
      showCancel: false,
      success: () => {}
    })
  },

  onMenuTap(e) {
    const path = e.currentTarget.dataset.path
    if (!path) {
      wx.showToast({ title: '功能开发中', icon: 'none' })
      return
    }
    
    wx.navigateTo({ url: path })
  },

  onEditProfile() {
    wx.showToast({ title: '编辑资料功能开发中', icon: 'none' })
  },

  onLogout() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('userInfo')
          wx.removeStorageSync('isLoggedIn')
          app.globalData.isLoggedIn = false
          app.globalData.userInfo = null
          this.setData({ userInfo: null, isLoggedIn: false, orders: [] })
          wx.showToast({ title: '已退出登录', icon: 'success' })
        }
      }
    })
  },

  onVersionTap() {
    wx.showToast({ title: '当前版本：v1.0.0', icon: 'none' })
  }
})
