// 全局配置
const app = getApp()

Page({
  data: {
    bidList: [],
    loading: true,
    hasMore: true,
    currentCategory: '全部',
    categories: ['全部', '政府采购', '企业采购', '教育采购', '医疗采购']
  },

  onLoad() {
    this.loadBidList()
  },

  onShow() {},

  onPullDownRefresh() {
    this.loadBidList().then(() => {
      wx.stopPullDownRefresh()
    })
  },

  onReachBottom() {
    if (this.data.hasMore && !this.data.loading) {
      this.loadBidList()
    }
  },

  // 从服务器加载招标列表
  loadBidList() {
    return new Promise((resolve) => {
      this.setData({ loading: true })
      
      const baseUrl = app.globalData.baseUrl || 'http://localhost:8000'
      
      wx.request({
        url: `${baseUrl}/api/bids`,
        method: 'GET',
        data: {
          category: this.data.currentCategory === '全部' ? '' : this.data.currentCategory
        },
        success: (res) => {
          if (res.statusCode === 200 && res.data) {
            const bidList = res.data.data || res.data || []
            this.setData({
              bidList,
              loading: false,
              hasMore: bidList.length >= 10
            })
          } else {
            // 如果 API 失败，使用模拟数据
            this.loadMockData()
          }
          resolve()
        },
        fail: () => {
          // API 失败，使用模拟数据
          this.loadMockData()
        }
      })
    })
  },

  // 备用模拟数据
  loadMockData() {
    const bidList = app.getMockBidList()
    this.setData({
      bidList,
      loading: false,
      hasMore: false
    })
  },

  onCategoryTap(e) {
    const category = e.currentTarget.dataset.category
    if (category === this.data.currentCategory) return
    this.setData({ currentCategory: category, loading: true })
    this.loadBidList()
  },

  onBidTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  },

  onSubscribeTap(e) {
    const id = e.currentTarget.dataset.id
    wx.showToast({
      title: '订阅成功',
      icon: 'success'
    })
  },

  onSearchTap() {
    wx.switchTab({
      url: '/pages/search/search'
    })
  }
})
