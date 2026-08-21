// 订阅页 - 订阅管理和推送设置
const app = getApp()

Page({
  data: {
    subscriptions: [],
    isLoading: true,
    pushEnabled: true,
    pushTime: '09:00',
    pushDays: ['周一', '周三', '周五']
  },

  onLoad() {
    this.loadSubscriptions()
  },

  onShow() {
    this.checkLogin()
  },

  checkLogin() {
    if (!app.globalData.isLoggedIn) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      })
      setTimeout(() => {
        wx.switchTab({ url: '/pages/profile/profile' })
      }, 1500)
    }
  },

  loadSubscriptions() {
    this.setData({ isLoading: true })
    
    setTimeout(() => {
      const saved = wx.getStorageSync('subscriptions') || []
      this.setData({ 
        subscriptions: saved.length > 0 ? saved : app.getMockSubscriptions(),
        isLoading: false 
      })
    }, 500)
  },

  onPushSwitch(e) {
    this.setData({ pushEnabled: e.detail.value })
    wx.setStorageSync('pushEnabled', e.detail.value)
    wx.showToast({ 
      title: e.detail.value ? '推送已开启' : '推送已关闭', 
      icon: 'success' 
    })
  },

  onTimeChange(e) {
    this.setData({ pushTime: e.detail.value })
    wx.setStorageSync('pushTime', e.detail.value)
  },

  onDayTap(e) {
    const day = e.currentTarget.dataset.day
    let days = this.data.pushDays
    
    if (days.includes(day)) {
      days = days.filter(d => d !== day)
    } else {
      if (days.length >= 3) {
        wx.showToast({ title: '最多选择3天', icon: 'none' })
        return
      }
      days.push(day)
    }
    
    this.setData({ pushDays: days })
  },

  onRemoveSubscription(e) {
    const id = e.currentTarget.dataset.id
    let subscriptions = this.data.subscriptions.filter(s => s.id !== id)
    
    wx.setStorageSync('subscriptions', subscriptions)
    this.setData({ subscriptions })
    wx.showToast({ title: '已取消订阅', icon: 'success' })
  },

  onAddSubscription() {
    wx.navigateTo({ url: '/pages/search/search' })
  },

  onRefresh() {
    this.loadSubscriptions()
  },

  onClearAll() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有订阅吗？',
      success: (res) => {
        if (res.confirm) {
          wx.setStorageSync('subscriptions', [])
          this.setData({ subscriptions: [] })
          wx.showToast({ title: '已清空', icon: 'success' })
        }
      }
    })
  },

  onBackTap(e) {
    const from = e.currentTarget.dataset.from
    if (from === 'modal') {
      wx.navigateBack()
    } else {
      wx.switchTab({ url: '/pages/index/index' })
    }
  }
})
