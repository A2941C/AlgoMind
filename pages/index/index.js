// index.js - 首页逻辑
Page({
  data: {},
  
  onLoad: function() {
    // 启用分享功能
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
  },
  
  // 分享给朋友
  onShareAppMessage: function() {
    return {
      title: 'AlgoMind - 信奥性格测试',
      desc: '15道题，3分钟，发现你的信奥性格！',
      path: '/pages/index/index'
    };
  },
  
  // 分享到朋友圈
  onShareTimeline: function() {
    return {
      title: 'AlgoMind - 信奥性格测试',
      query: ''
    };
  },
  
  // 开始测试
  onStartTest: function() {
    wx.removeStorageSync('testAnswers');
    wx.navigateTo({
      url: '/pages/test/test'
    });
  }
});
