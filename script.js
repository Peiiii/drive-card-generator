// 混合匹配引擎：热门产品预定义 + 关键词匹配 (MVP 10 条驱动力版)

// 10 条精选驱动力数据 (MVP 版)
const DRIVES = [
  {
    id: 1,
    name: "即时反馈",
    name_short: "即时反馈",
    category: "行为心理",
    description: "人们渴望立即看到行为结果",
    keywords: ["进度", "实时", "立即", "秒", "瞬间", "马上"],
    phrases: ["进度追踪", "实时反馈", "立即生效", "秒级响应"],
    weight: 1.3,
    examples: ["进度条", "实时通知", "即时奖励"]
  },
  {
    id: 2,
    name: "社交货币",
    name_short: "社交货币",
    category: "社交心理",
    description: "人们通过分享获得社交价值",
    keywords: ["分享", "炫耀", "晒", "朋友圈", "社交", "身份"],
    phrases: ["晒出你的", "分享给朋友", "朋友圈必备", "身份象征"],
    weight: 1.2,
    examples: ["年度总结", "成就徽章", "专属海报"]
  },
  {
    id: 3,
    name: "稀缺性",
    name_short: "稀缺性",
    category: "行为心理",
    description: "稀缺的东西更有价值",
    keywords: ["限量", "稀缺", "独家", "限定", "稀有"],
    phrases: ["限量供应", "独家首发", "限定版", "仅限前"],
    weight: 1.5,
    examples: ["限量款", "独家内容", "限定配色"]
  },
  {
    id: 4,
    name: "权威背书",
    name_short: "权威背书",
    category: "认知心理",
    description: "人们信任权威和专家",
    keywords: ["专家", "权威", "认证", "官方", "推荐", "获奖"],
    phrases: ["专家推荐", "权威认证", "官方合作", "获奖产品"],
    weight: 1.4,
    examples: ["专家背书", "权威机构认证", "明星推荐"]
  },
  {
    id: 5,
    name: "从众心理",
    name_short: "从众心理",
    category: "社交心理",
    description: "人们倾向于跟随大众选择",
    keywords: ["热门", "流行", "大家都在", "销量", "用户"],
    phrases: ["大家都在用", "销量领先", "热门推荐", "用户首选"],
    weight: 1.2,
    examples: ["销量榜", "热门推荐", "用户评价"]
  },
  {
    id: 6,
    name: "损失厌恶",
    name_short: "损失厌恶",
    category: "行为心理",
    description: "人们对损失的敏感度高于获得",
    keywords: ["限时", "最后", "错过", "截止", "倒计时"],
    phrases: ["限时优惠", "最后机会", "即将截止", "错过等一年"],
    weight: 1.5,
    examples: ["限时折扣", "库存紧张", "早鸟价截止"]
  },
  {
    id: 8,
    name: "承诺一致",
    name_short: "承诺一致",
    category: "行为心理",
    description: "人们倾向于保持言行一致",
    keywords: ["承诺", "目标", "打卡", "坚持", "习惯"],
    phrases: ["公开承诺", "打卡挑战", "目标追踪", "习惯养成"],
    weight: 1.2,
    examples: ["打卡日历", "目标公示", "承诺墙"]
  },
  {
    id: 11,
    name: "好奇心缺口",
    name_short: "好奇心",
    category: "认知心理",
    description: "未知信息激发探索欲望",
    keywords: ["揭秘", "好奇", "未知", "悬念", "惊喜"],
    phrases: ["揭秘", "你不知道的", " surprising", "意想不到的"],
    weight: 1.3,
    examples: ["悬念营销", "盲盒", "剧透警告"]
  },
  {
    id: 19,
    name: "锚定效应",
    name_short: "锚定效应",
    category: "认知心理",
    description: "人们依赖第一个接收到的信息",
    keywords: ["原价", "对比", "参考", "标准", "基准"],
    phrases: ["原价 XX 现价", "相比", "行业标准", "市场均价"],
    weight: 1.3,
    examples: ["价格对比", "前后对比", "参考价位"]
  },
  {
    id: 24,
    name: "峰终定律",
    name_short: "峰终定律",
    category: "体验心理",
    description: "人们记住体验的峰值和结尾",
    keywords: ["惊喜", "结尾", "高潮", "彩蛋", "收官"],
    phrases: ["惊喜彩蛋", "完美收官", "高潮体验", "难忘结尾"],
    weight: 1.3,
    examples: ["惊喜礼物", "结尾彩蛋", "高光时刻"]
  }
];

// 热门产品预定义打分（MVP 版 - 映射到 10 条驱动力）
const HOT_PRODUCTS = {
  "notion": [
    { driveId: 1, score: 85, reason: "进度追踪功能" },
    { driveId: 8, score: 75, reason: "目标打卡机制" },
    { driveId: 19, score: 65, reason: "模板对比效应" }
  ],
  "chatgpt": [
    { driveId: 11, score: 90, reason: "好奇心驱动" },
    { driveId: 1, score: 80, reason: "即时反馈" },
    { driveId: 4, score: 70, reason: "专家级能力" }
  ],
  "tiktok": [
    { driveId: 1, score: 95, reason: "即时反馈" },
    { driveId: 2, score: 85, reason: "社交货币" },
    { driveId: 5, score: 75, reason: "从众心理" }
  ],
  "instagram": [
    { driveId: 2, score: 90, reason: "社交货币" },
    { driveId: 5, score: 80, reason: "从众心理" },
    { driveId: 3, score: 70, reason: "限定滤镜" }
  ],
  "duolingo": [
    { driveId: 1, score: 90, reason: "即时反馈" },
    { driveId: 8, score: 85, reason: "打卡机制" },
    { driveId: 6, score: 75, reason: "连胜保护" }
  ],
  "spotify": [
    { driveId: 2, score: 85, reason: "年度总结分享" },
    { driveId: 1, score: 75, reason: "实时推荐" },
    { driveId: 11, score: 65, reason: "发现每周新歌" }
  ],
  "amazon": [
    { driveId: 3, score: 85, reason: "限量秒杀" },
    { driveId: 6, score: 80, reason: "限时优惠" },
    { driveId: 5, score: 70, reason: "销量排名" }
  ],
  "netflix": [
    { driveId: 11, score: 85, reason: "悬念剧情" },
    { driveId: 24, score: 75, reason: "峰终定律" },
    { driveId: 5, score: 65, reason: "热门推荐" }
  ],
  "airbnb": [
    { driveId: 3, score: 80, reason: "独家房源" },
    { driveId: 4, score: 75, reason: "房东认证" },
    { driveId: 5, score: 65, reason: "用户评价" }
  ],
  "uber": [
    { driveId: 6, score: 85, reason: "高峰定价倒计时" },
    { driveId: 1, score: 80, reason: "实时位置追踪" },
    { driveId: 19, score: 70, reason: "价格对比" }
  ]
};

// 5 步专业打分算法
function calculateScore(input, drive) {
  let score = 0;
  
  // 1. 关键词匹配 (每个 5 分，支持多次计数)
  if (drive.keywords) {
    drive.keywords.forEach(kw => {
      const regex = new RegExp(kw, 'gi');
      const matches = input.match(regex);
      if (matches) {
        score += matches.length * 5;
      }
    });
  }
  
  // 2. 模式匹配 (每个 10 分)
  if (drive.phrases) {
    drive.phrases.forEach(pt => {
      if (input.includes(pt)) {
        score += 10;
      }
    });
  }
  
  // 3. 位置加权 (标题/开头权重 ×1.5)
  const first100Chars = input.substring(0, 100);
  const hasKeywordInStart = drive.keywords?.some(k => 
    first100Chars.toLowerCase().includes(k.toLowerCase())
  );
  if (hasKeywordInStart) {
    score *= 1.5;
  }
  
  // 4. 应用权重系数
  score *= (drive.weight || 1);
  
  // 5. 归一化到 0-100
  return Math.min(100, Math.round(score));
}

// 混合匹配主函数
function analyzeDrives(productName, description) {
  const fullText = (productName + ' ' + description).toLowerCase();
  const results = [];
  
  // Step 1: 检查是否是热门产品
  const hotProductMatch = Object.keys(HOT_PRODUCTS).find(key => 
    productName.toLowerCase().includes(key)
  );
  
  if (hotProductMatch) {
    console.log('🔥 匹配到热门产品:', hotProductMatch);
    const hotScores = HOT_PRODUCTS[hotProductMatch];
    
    hotScores.forEach(item => {
      const drive = DRIVES.find(d => d.id === item.driveId);
      if (drive) {
        results.push({
          ...drive,
          score: item.score,
          matchType: 'hot',
          reason: item.reason
        });
      }
    });
  }
  
  // Step 2: 关键词匹配所有驱动力
  DRIVES.forEach(drive => {
    const score = calculateScore(fullText, drive);
    if (score > 0) {
      const existing = results.find(r => r.id === drive.id);
      if (existing) {
        if (score > existing.score) {
          existing.score = score;
          existing.matchType = 'keyword';
          existing.reason = '关键词匹配';
        }
      } else {
        results.push({
          ...drive,
          score: score,
          matchType: 'keyword',
          reason: '关键词匹配'
        });
      }
    }
  });
  
  // Step 3: 按分数排序，取 Top 3
  results.sort((a, b) => b.score - a.score);
  return results.slice(0, 3);
}

// 渲染结果
function renderResults(results) {
  const container = document.getElementById('results');
  if (!container) return;
  
  if (results.length === 0) {
    container.innerHTML = `
      <div class="result-item">
        <p style="text-align: center; color: #999;">暂无匹配结果，试试其他描述～</p>
      </div>
    `;
    return;
  }
  
  const medals = ['🥇', '🥈', '🥉'];
  
  container.innerHTML = results.map((result, index) => {
    const medal = medals[index] || `#${index + 1}`;
    const topClass = index === 0 ? 'top-1' : index === 1 ? 'top-2' : index === 2 ? 'top-3' : '';
    
    return `
      <div class="result-item ${topClass}">
        <div class="result-header">
          <span class="medal">${medal}</span>
          <span class="drive-name">${result.name}</span>
          <span class="drive-category">${result.category}</span>
        </div>
        <div class="result-body">
          <div class="score-bar">
            <div class="score-fill" style="width: ${Math.min(result.score, 100)}%"></div>
          </div>
          <div class="score-info">
            <span class="score">${result.score} 分</span>
            <span class="match-type">${result.matchType === 'hot' ? '🔥 热门产品' : '🔑 关键词'}</span>
          </div>
          ${result.reason ? `<p class="reason">💡 ${result.reason}</p>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// 生成卡片
async function generateCard() {
  const resultsContainer = document.getElementById('results');
  if (!resultsContainer || resultsContainer.children.length === 0) {
    alert('请先生成分析结果再下载卡片～');
    return;
  }
  
  try {
    const canvas = await html2canvas(resultsContainer, {
      backgroundColor: '#1a1a2e',
      scale: 2
    });
    
    const link = document.createElement('a');
    link.download = `驱动力分析-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    
    console.log('✅ 卡片生成成功');
  } catch (error) {
    console.error('❌ 卡片生成失败:', error);
    alert('卡片生成失败，请重试～');
  }
}

// 主函数：处理用户输入
function handleAnalyze() {
  const productName = document.getElementById('productName')?.value || '';
  const description = document.getElementById('description')?.value || '';
  
  if (!productName && !description) {
    alert('请输入产品名或描述～');
    return;
  }
  
  console.log('🔍 分析输入:', { productName, description });
  const results = analyzeDrives(productName, description);
  console.log('✅ 匹配结果:', results);
  
  renderResults(results);
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  const analyzeBtn = document.getElementById('analyzeBtn');
  if (analyzeBtn) {
    analyzeBtn.addEventListener('click', handleAnalyze);
  }
  
  const downloadBtn = document.getElementById('downloadBtn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', generateCard);
  }
  
  console.log('🦊 混合匹配引擎已就绪！(MVP 10 条驱动力版)');
  console.log('📊 已加载驱动力:', DRIVES.length, '条');
  console.log('🔥 热门产品:', Object.keys(HOT_PRODUCTS).length, '个');
});
