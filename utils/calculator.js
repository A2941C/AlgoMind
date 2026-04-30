// 结果计算逻辑
const { PERSONALITY_TYPES } = require('./data.js');

/**
 * 根据用户答案计算性格类型
 * @param {Object} answers - 用户答案 { q1: 'A', q2: 'B', ... }
 * @returns {string} - 性格类型代码
 */
function calculateResult(answers) {
  // 统计各选项数量
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  Object.values(answers).forEach(v => {
    if (counts.hasOwnProperty(v)) {
      counts[v]++;
    }
  });

  // 找出主导选项
  let dominant = 'A';
  let maxCount = counts.A;
  
  if (counts.B > maxCount) {
    dominant = 'B';
    maxCount = counts.B;
  }
  if (counts.C > maxCount) {
    dominant = 'C';
    maxCount = counts.C;
  }
  if (counts.D > maxCount) {
    dominant = 'D';
    maxCount = counts.D;
  }

  // 基础性格映射
  const typeMap = {
    'A': 'hacker',      // 分析型
    'B': 'explorer',    // 直觉型
    'C': 'brawler',     // 行动型
    'D': 'architect'    // 逻辑型
  };

  let resultType = typeMap[dominant];

  // 基于学习风格和思维的二次判断
  const q2 = answers.q2 || '';
  const q3 = answers.q3 || '';
  const q5 = answers.q5 || '';
  const q6 = answers.q6 || '';
  const q8 = answers.q8 || '';
  const q14 = answers.q14 || '';
  
  // 基于竞赛题的二次判断
  const q10 = answers.q10 || '';
  const q11 = answers.q11 || '';
  const q12 = answers.q12 || '';
  const q13 = answers.q13 || '';
  const q15 = answers.q15 || '';

  // 战士型：坚持攻坚
  if (q10 === 'A' || q10 === 'D') {
    resultType = 'warrior';
  }
  
  // 哨兵型：稳健检查
  if (q11 === 'B' || q13 === 'C') {
    resultType = 'sentinel';
  }
  
  // 战术家型：策略规划
  if (q11 === 'D' || q14 === 'C') {
    resultType = 'tactician';
  }
  
  // 魔法师型：灵感直觉
  if (q5 === 'B' || q6 === 'B') {
    resultType = 'wizard';
  }
  
  // 机械师型：动手实践
  if (q2 === 'C' || q3 === 'C') {
    resultType = 'mechanic';
  }
  
  // 工匠型：追求完美
  if (q8 === 'D' || q13 === 'D') {
    resultType = 'craftsman';
  }
  
  // 远见者型：全局视角
  if (q14 === 'D' || q6 === 'D') {
    resultType = 'visionary';
  }
  
  // 游侠型：灵活应变
  if (q12 === 'D' || q15 === 'D') {
    resultType = 'ranger';
  }

  // 获取完整的性格数据
  return PERSONALITY_TYPES[resultType] || PERSONALITY_TYPES.hacker;
}

/**
 * 获取性格类型详情
 * @param {string} typeCode - 性格类型代码
 * @returns {Object} - 性格类型完整数据
 */
function getPersonalityType(typeCode) {
  return PERSONALITY_TYPES[typeCode] || PERSONALITY_TYPES.hacker;
}

module.exports = {
  calculateResult,
  getPersonalityType
};
