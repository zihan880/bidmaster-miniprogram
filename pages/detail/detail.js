// 详情页 - 招标详情和AI分析
const app = getApp()

Page({
  data: {
    bid: null,
    loading: true,
    isSubscribed: false,
    aiAnalysis: null,
    analysisLoading: false
  },

  onLoad(options) {
    const id = options.id
    this.loadBidDetail(id)
  },

  onShow() {
    // 检查订阅状态
    this.checkSubscription()
  },

  loadBidDetail(id) {
    this.setData({ loading: true })
    
    setTimeout(() => {
      const bids = app.getMockBidList()
      const bid = bids.find(item => item.id === parseInt(id))
      
      if (bid) {
        this.setData({
          bid,
          loading: false
        })
        this.loadAIAnalysis(bid)
      } else {
        wx.showToast({ title: '招标信息不存在', icon: 'none' })
        wx.navigateBack()
      }
    }, 500)
  },

  loadAIAnalysis(bid) {
    this.setData({ analysisLoading: true })
    
    setTimeout(() => {
      // 模拟AI分析结果
      const analysis = {
        score: Math.floor(Math.random() * 30) + 70,
        difficulty: Math.random() > 0.5 ? '中等' : '较容易',
        competition: Math.floor(Math.random() * 10) + 5,
        advantages: [
          '公司资质符合要求',
          '类似项目经验丰富',
          '技术方案合理可行'
        ],
        suggestions: [
          '建议突出近年成功案例',
          '加强技术方案细节展示',
          '注意报价策略合理性'
        ],
        summary: '该招标项目竞争程度适中，我司具备一定竞争优势。建议重点关注技术方案的完整性和商务报价的合理性，以提高中标概率。'
      }
      
      this.setData({
        aiAnalysis: analysis,
        analysisLoading: false
      })
    }, 800)
  },

  checkSubscription() {
    const subscriptions = wx.getStorageSync('subscriptions') || []
    if (this.data.bid) {
      const subscribed = subscriptions.some(s => s.id === this.data.bid.id)
      this.setData({ isSubscribed: subscribed })
    }
  },

  onSubscribe() {
    let subscriptions = wx.getStorageSync('subscriptions') || []
    const bid = this.data.bid
    
    if (this.data.isSubscribed) {
      // 取消订阅
      subscriptions = subscriptions.filter(s => s.id !== bid.id)
      this.setData({ isSubscribed: false })
      wx.showToast({ title: '已取消订阅', icon: 'success' })
    } else {
      // 添加订阅
      subscriptions.push({ id: bid.id, keyword: bid.title, createTime: new Date().toISOString() })
      this.setData({ isSubscribed: true })
      wx.showToast({ title: '订阅成功', icon: 'success' })
    }
    
    wx.setStorageSync('subscriptions', subscriptions)
  },

  onCall() {
    wx.makePhoneCall({
      phoneNumber: '400-888-8888'
    })
  },

  onShare() {
    wx.showShareMenu({
      withShareTicket: true
    })
  },

  onSave() {
    wx.showToast({ title: '已保存', icon: 'success' })
  }
})
