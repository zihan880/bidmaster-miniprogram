// 搜索页 - 关键词搜索和高级筛选
const app = getApp()

Page({
  data: {
    keywords: '',
    bidList: [],
    loading: false,
    hasSearched: false,
    filters: {
      category: '全部',
      region: '全部',
      budgetRange: '',
      sortBy: 'deadline'
    },
    categories: ['全部', '政府采购', '企业采购', '教育采购', '医疗采购'],
    regions: ['全部', '北京市', '上海市', '广州市', '深圳市', '杭州市', '成都市'],
    budgetRanges: [
      { label: '不限', value: '' },
      { label: '100万以下', value: '0-100' },
      { label: '100-300万', value: '100-300' },
      { label: '300-500万', value: '300-500' },
      { label: '500万以上', value: '500-' }
    ],
    currentBudgetIndex: 0
  },

  onLoad() {
    this.setData({ bidList: app.getMockBidList() })
  },

  onInput(e) {
    this.setData({ keywords: e.detail.value })
  },

  onSearch() {
    const keywords = this.data.keywords.trim()
    if (!keywords) {
      wx.showToast({ title: '请输入搜索关键词', icon: 'none' })
      return
    }
    this.performSearch()
  },

  performSearch() {
    this.setData({ loading: true, hasSearched: true })
    
    setTimeout(() => {
      let list = app.getMockBidList()
      const keywords = this.data.keywords.trim().toLowerCase()
      
      // 关键词过滤
      if (keywords) {
        list = list.filter(item => 
          item.title.toLowerCase().includes(keywords) ||
          item.description.toLowerCase().includes(keywords) ||
          item.tags.some(tag => tag.toLowerCase().includes(keywords))
        )
      }
      
      // 分类过滤
      if (this.data.filters.category !== '全部') {
        list = list.filter(item => item.type === this.data.filters.category)
      }
      
      // 地区过滤
      if (this.data.filters.region !== '全部') {
        list = list.filter(item => item.region === this.data.filters.region)
      }
      
      // 预算过滤
      if (this.data.filters.budgetRange) {
        const [min, max] = this.data.filters.budgetRange.split('-').map(Number)
        if (max) {
          list = list.filter(item => {
            const budget = parseInt(item.budget.replace(/[^\d]/g, ''))
            return budget >= min && budget <= max
          })
        } else {
          list = list.filter(item => {
            const budget = parseInt(item.budget.replace(/[^\d]/g, ''))
            return budget >= min
          })
        }
      }
      
      // 排序
      const sortBy = this.data.filters.sortBy
      if (sortBy === 'deadline') {
        list.sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
      } else if (sortBy === 'budget') {
        list.sort((a, b) => parseInt(b.budget.replace(/[^\d]/g, '')) - parseInt(a.budget.replace(/[^\d]/g, '')))
      }
      
      this.setData({ bidList: list, loading: false })
    }, 300)
  },

  onFilterChange(e) {
    const filter = e.currentTarget.dataset.filter
    const value = e.currentTarget.dataset.value
    this.setData({ [`filters.${filter}`]: value })
  },

  onCategoryChange(e) {
    this.setData({ 'filters.category': e.detail.value })
  },

  onRegionChange(e) {
    this.setData({ 'filters.region': e.detail.value })
  },

  onBudgetChange(e) {
    const index = e.detail.value
    this.setData({ 
      'filters.budgetRange': this.data.budgetRanges[index].value,
      currentBudgetIndex: index
    })
  },

  onSortChange(e) {
    const sortBy = e.currentTarget.dataset.sort
    this.setData({ 'filters.sortBy': sortBy })
  },

  onClear() {
    this.setData({ keywords: '', hasSearched: false, bidList: [] })
  },

  onBidTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  },

  onSubscribeTap(e) {
    const id = e.currentTarget.dataset.id
    wx.showToast({ title: '订阅成功', icon: 'success' })
  }
})
