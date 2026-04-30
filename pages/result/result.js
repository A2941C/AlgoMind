// pages/result/result.js
const app = getApp();
const personalities = require('../../utils/data').personalities;

Page({
  data: {
    personality: null,
    imageUrl: '',
    showPreview: false,
    previewImage: '',
    showShareModal: false,
  },

  onLoad(options) {
    // 获取测试结果
    const resultData = app.globalData.personalityResult;
    if (resultData) {
      this.setData({
        personality: resultData
      });
    } else {
      wx.navigateBack();
    }
  },

  // 分享给朋友
  onShareAppMessage() {
    return {
      title: `我是「${this.data.personality.name}」型人格，快来测试你的性格！`,
      path: '/pages/index/index',
      imageUrl: this.data.imageUrl || ''
    };
  },

  // 分享到朋友圈
  onShare() {
    wx.showModal({
      title: '分享到朋友圈',
      content: '请点击右上角「...」→「分享到朋友圈」',
      showCancel: false
    });
  },

  // 保存结果图片
  onSaveImage() {
    wx.showLoading({ title: '正在生成...' });

    const query = wx.createSelectorQuery();
    query.select('#shareCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        if (res[0]) {
          const canvas = res[0].node;
          const ctx = canvas.getContext('2d');
          const dpr = wx.getSystemInfoSync().pixelRatio;
          const width = 320;
          const margin = 15;
          const contentWidth = width - margin * 2;

          const p = this.data.personality;
          let y = 0;

          // 先计算所需高度
          y = 18; // 初始顶部
          y += 45 + 42; // 图标上方间距 + 图标高度
          y += 35 + 18; // 名称 + 标语
          y += 18; // 描述前间距
          y += this.calcTextHeight(ctx, (p.desc || '').substring(0, 65), contentWidth, 14);
          y += 10; // 优势领域标题前间距
          y += 14; // 标题
          y += this.calcTextHeight(ctx, (p.advantages || []).slice(0, 4).join('  •  '), contentWidth, 14);
          y += 10; // 学习建议标题前间距
          y += 14; // 标题
          y += this.calcTextHeight(ctx, (p.advice || '').substring(0, 55), contentWidth, 14);
          y += 10; // 鼓励语标题前间距
          y += 14; // 标题
          y += this.calcTextHeight(ctx, (p.encourage || '').substring(0, 65), contentWidth, 14);
          y += 20; // 版权前间距
          y += 12; // 版权
          y += 15; // 底部装饰条 + 边距

          const height = Math.ceil(y);

          canvas.width = width * dpr;
          canvas.height = height * dpr;
          ctx.scale(dpr, dpr);

          // 背景
          ctx.fillStyle = '#f8fff8';
          ctx.fillRect(0, 0, width, height);

          // 顶部装饰条
          ctx.fillStyle = '#4d6a53';
          ctx.fillRect(0, 0, width, 5);

          y = 18;

          // 类型标签
          ctx.fillStyle = '#4d6a53';
          ctx.font = '9px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('你的性格类型', width / 2, y);

          y += 45;
          // 图标 (emoji基线在底部，需要预留足够空间)
          ctx.font = '42px sans-serif';
          ctx.fillText(p.icon || '🔓', width / 2, y);

          y += 35;
          // 性格名称
          ctx.fillStyle = '#4d6a53';
          ctx.font = 'bold 20px sans-serif';
          ctx.fillText(p.name || '', width / 2, y);

          y += 18;
          // 标语
          ctx.fillStyle = '#1e2a22';
          ctx.font = '10px sans-serif';
          ctx.fillText(p.tagline || '', width / 2, y);

          y += 18;
          // 性格描述
          ctx.fillStyle = '#304034';
          ctx.font = '10px sans-serif';
          ctx.textAlign = 'left';
          y = this.drawText(ctx, (p.desc || '').substring(0, 65), margin, y, contentWidth, 14);

          y += 10;
          // 优势领域标题
          ctx.fillStyle = '#4d6a53';
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText('💪 优势领域', margin, y);

          y += 14;
          ctx.fillStyle = '#4d6a53';
          ctx.font = '10px sans-serif';
          y = this.drawText(ctx, (p.advantages || []).slice(0, 4).join('  •  '), margin, y, contentWidth, 14);

          y += 10;
          // 学习建议标题
          ctx.fillStyle = '#4d6a53';
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText('💡 学习建议', margin, y);

          y += 14;
          ctx.fillStyle = '#304034';
          ctx.font = '10px sans-serif';
          y = this.drawText(ctx, (p.advice || '').substring(0, 55), margin, y, contentWidth, 14);

          y += 10;
          // 鼓励语标题
          ctx.fillStyle = '#c17f24';
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText('🌟 鼓励语', margin, y);

          y += 14;
          ctx.fillStyle = '#8b6914';
          ctx.font = '10px sans-serif';
          y = this.drawText(ctx, (p.encourage || '').substring(0, 65), margin, y, contentWidth, 14);

          y += 20;
          // 底部版权
          ctx.fillStyle = '#a0b0a8';
          ctx.font = '9px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('designed by 李磊 & AI', width / 2, y);

          // 底部装饰条
          ctx.fillStyle = '#4d6a53';
          ctx.fillRect(0, height - 5, width, 5);

          // 生成图片并保存
          setTimeout(() => {
            wx.canvasToTempFilePath({
              canvas,
              success: (res) => {
                wx.saveImageToPhotosAlbum({
                  filePath: res.tempFilePath,
                  success: () => {
                    wx.hideLoading();
                    wx.showModal({
                      title: '保存成功',
                      content: '图片已保存到相册，可前往查看或分享',
                      showCancel: false
                    });
                  },
                  fail: (err) => {
                    wx.hideLoading();
                    if (err.errMsg && err.errMsg.includes('auth')) {
                      wx.showModal({
                        title: '需要授权',
                        content: '请授权保存图片到相册',
                        success: (res) => {
                          if (res.confirm) {
                            wx.openSetting();
                          }
                        }
                      });
                    } else {
                      wx.showToast({ title: '保存失败', icon: 'none' });
                    }
                  }
                });
              },
              fail: () => {
                wx.hideLoading();
                wx.showToast({ title: '生成失败', icon: 'none' });
              }
            });
          }, 500);
        } else {
          wx.hideLoading();
          wx.showToast({ title: '生成失败', icon: 'none' });
        }
      });
  },

  // 计算文本高度
  calcTextHeight(ctx, text, maxWidth, lineHeight) {
    if (!text) return 0;
    const words = text.split('');
    let line = '';
    let lines = 1;

    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i];
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && i > 0) {
        lines++;
        line = words[i];
      } else {
        line = testLine;
      }
    }
    return lines * lineHeight;
  },

  // 绘制换行文本，返回下一个Y位置
  drawText(ctx, text, x, y, maxWidth, lineHeight) {
    if (!text) return y;
    const words = text.split('');
    let line = '';
    let tempY = y;

    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i];
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && i > 0) {
        ctx.fillText(line, x, tempY);
        line = words[i];
        tempY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, tempY);
    return tempY + lineHeight;
  },

  // 重新测试
  onRestart() {
    wx.showModal({
      title: '重新测试',
      content: '确定要重新开始测试吗？',
      success: (res) => {
        if (res.confirm) {
          app.globalData.answers = {};
          app.globalData.personalityResult = null;
          wx.navigateBack();
        }
      }
    });
  },
});
