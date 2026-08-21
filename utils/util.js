// 工具函数

/**
 * 格式化日期
 */
function formatDate(date) {
  if (!date) return ''
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * 格式化时间
 */
function formatTime(date) {
  if (!date) return ''
  const d = new Date(date)
  const hour = String(d.getHours()).padStart(2, '0')
  const minute = String(d.getMinutes()).padStart(2, '0')
  return `${hour}:${minute}`
}

/**
 * 格式化距离截止日期天数
 */
function formatDeadline(deadline) {
  if (!deadline) return ''
  const now = new Date()
  const end = new Date(deadline)
  const diff = Math.ceil((end - now) / (1000 * 60 * 60 * 24))
  if (diff <= 0) return '已截止'
  if (diff === 1) return '截止明天'
  return `截止${diff}天`
}

/**
 * 防抖函数
 */
function debounce(fn, delay = 300) {
  let timer = null
  return function(...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

/**
 * 显示加载提示
 */
function showLoading(title = '加载中...') {
  wx.showLoading({ title, mask: true })
}

/**
 * 隐藏加载提示
 */
function hideLoading() {
  wx.hideLoading()
}

/**
 * 显示Toast提示
 */
function showToast(title, icon = 'none') {
  wx.showToast({ title, icon })
}

/**
 * 判断是否登录
 */
function isLoggedIn() {
  return wx.getStorageSync('isLoggedIn') || false
}

module.exports = {
  formatDate,
  formatTime,
  formatDeadline,
  debounce,
  showLoading,
  hideLoading,
  showToast,
  isLoggedIn
}
