// test.js - 测试页面逻辑
const { questions } = require('../../utils/data.js');

Page({
  data: {
    questions: questions,
    currentIndex: 0,
    totalQuestions: questions.length,
    currentQuestion: {},
    selectedAnswer: '',
    answers: {},
    answeredCount: 0,
    progressPercent: 0,
    optionCodes: ['A', 'B', 'C', 'D']
  },
  
  onLoad: function() {
    // 获取题目
    const currentQuestion = questions[0];
    this.setData({
      currentQuestion: currentQuestion,
      totalQuestions: questions.length
    });
  },
  
  // 选择答案
  onSelectOption: function(e) {
    const value = e.currentTarget.dataset.value;
    const currentIndex = this.data.currentIndex;
    const questionId = questions[currentIndex].id;
    
    // 保存答案
    const answers = this.data.answers;
    answers[questionId] = value;
    
    // 更新状态
    const answeredCount = Object.keys(answers).length;
    const progressPercent = (answeredCount / this.data.totalQuestions) * 100;
    
    this.setData({
      answers: answers,
      selectedAnswer: value,
      answeredCount: answeredCount,
      progressPercent: progressPercent
    });
    
    // 自动跳转到下一题
    if (currentIndex < this.data.totalQuestions - 1) {
      setTimeout(() => {
        this.goToNextQuestion(currentIndex + 1);
      }, 300);
    }
  },
  
  // 跳转到下一题
  goToNextQuestion: function(index) {
    const nextQuestion = questions[index];
    this.setData({
      currentIndex: index,
      currentQuestion: nextQuestion,
      selectedAnswer: this.data.answers[nextQuestion.id] || ''
    });
    
    // 滚动到顶部
    wx.pageScrollTo({
      scrollTop: 0,
      duration: 200
    });
  },
  
  // 返回首页
  onBackHome: function() {
    wx.redirectTo({
      url: '/pages/index/index'
    });
  },
  
  // 提交测试
  onSubmit: function() {
    if (this.data.answeredCount !== this.data.totalQuestions) {
      wx.showToast({
        title: '请完成所有题目',
        icon: 'none'
      });
      return;
    }
    
    // 保存答案
    wx.setStorageSync('testAnswers', this.data.answers);
    
    // 计算结果并保存到 globalData
    const calculator = require('../../utils/calculator.js');
    const result = calculator.calculateResult(this.data.answers);
    const app = getApp();
    app.globalData.personalityResult = result;
    
    // 跳转到结果页
    wx.navigateTo({
      url: '/pages/result/result'
    });
  }
});
