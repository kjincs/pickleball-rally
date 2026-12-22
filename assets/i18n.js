'use strict';
// Interface copy is kept separate from the permanent edition archive.
const interfaceZH = {
  'Series':'专栏','All stories':'全部故事','Women’s organizations':'女性组织档案','Brand profiles':'品牌档案','Browse all story pages':'浏览全部故事页',
  'Skip to content':'跳转到正文','Loading the latest edit…':'正在加载最新一期…','Rally home':'Rally 首页','Main navigation':'主导航',
  'The edit':'本期精选','The library':'阅读文库','Our approach':'我们的理念','Language':'语言','English':'English',
  'For the love of the game. And everything around it.':'热爱匹克球，也热爱球场内外的生活。',
  'Your daily dose':'每天一点','of':'属于你的','court culture.':'球场文化。',
  'Fresh finds, good stories, and a little courtside inspiration.':'新发现、好故事，还有球场边的灵感。','Pickleball, with a point of view.':'有态度的匹克球阅读。',
  'BROWSE THE EDITIONS':'浏览往期','Choose an edition':'选择期刊','Filter stories':'筛选故事','The whole edit':'全部故事',
  'Style & gear':'穿搭与装备','Style':'穿搭与装备','Community':'人物与社群','News':'新闻','Trends':'新兴趋势','Paddle knowledge':'球拍知识',
  'Search this edition':'搜索本期','Search the edit ↗':'搜索本期 ↗','Human taste. A smarter daily edit.':'读者品味，让每日精选更好。',
  'You read. You react. Rally gets better.':'你阅读，你反馈，Rally 不断进步。',
  'Everyone gets the same edition. Share a score and a thought on GitHub. Your comments shape the next search. Scores are optional.':'每位读者看到相同的期刊。欢迎在 GitHub 留下想法，也可选择评分。你的反馈会影响下一次选题。',
  'Help shape the next edit ↗':'为下一期提供建议 ↗','Good reads, worth keeping':'值得收藏的好故事','A little more':'多一点','court knowledge.':'球场知识。',
  'Explore stories from every edition. Dates and original sources stay attached, so timely news never masquerades as timeless advice.':'探索历期故事。每篇保留日期和原始来源，区分时效新闻与长期参考资料。',
  'Search all stories':'搜索所有故事','Search fashion, community, paddles…':'搜索穿搭、社群、球拍…','Topic':'主题','All topics':'全部主题',
  'Original language':'原文语言','All languages':'全部语言','Reading type':'阅读类型','All types':'全部类型','Evergreen':'背景阅读',
  'A thoughtful edit.':'用心的精选。','A human point of view.':'以人为本的视角。',
  'We care about the people behind the paddles. This is a place for useful discoveries, welcoming communities, and stories that make you want to play.':'我们关心球拍背后的人。这里有实用的新发现、友善的社群，以及让你想上场的故事。',
  'Read the edit':'阅读精选','Short original summaries, a reason to read, and a link to the publisher. Pictures include credited, reusable photos and original illustrations. Context photos are labeled.':'原创简短摘要、推荐理由和原文链接。配图包括附署名、可再利用的照片与原创插画。主题配图均有标注。',
  'Leave your review':'留下反馈','Use your GitHub account to leave a comment in English or Chinese. A 1–5 score and more/less preference are optional. No invitation or username list is needed in this pilot. Feedback is public.':'使用 GitHub 账号以中文或英文留言，也可选择 1–5 分评分和内容偏好。试运行期间无需邀请。反馈公开可见。',
  'Shape the next search':'影响下一次选题','A scheduled Codex task reads public feedback alongside the editorial brief. It looks for new stories, removes repeats, and prepares the next edition.':'定时 Codex 任务结合公开反馈与编辑方针，寻找新故事、排除重复内容并准备下一期。',
  'Build a useful library':'积累实用文库','Previous editions remain available. Reader preferences guide selection; original sources and dates support the reporting.':'历期内容持续保留。读者偏好帮助选题，原始来源与日期为报道提供依据。',
  'AI assists research and summarization; it can make mistakes. Follow the source links for full context. A positive rating measures interest, not factual verification. Product announcements are identified as brand perspectives. Content is editorial, with no paid placement in this pilot.':'AI 辅助研究与摘要，可能出错。请阅读原文了解完整背景。好评表示兴趣，不代表事实核验。产品公告标明品牌观点。试运行期间无付费推广。',
  'PILOT PUBLICATION':'试运行刊物','The daily rhythm':'每日节奏',
  'We look for useful new stories each day. Some editions are shorter when fewer sources meet our standards. Feedback informs future searches. If research cannot be verified, the last successful edition stays visible with its actual date.':'我们每天寻找实用的新故事。符合标准的来源较少时，期刊会更短。反馈影响后续选题。若无法核实研究内容，网站保留最近成功发布的一期及其真实日期。',
  'Read the reviews ↗':'查看读者反馈 ↗','How editions are prepared ↗':'了解期刊制作过程 ↗',
  'rally∙   A fresh perspective on pickleball.':'rally∙   匹克球的新视角。','Independent taste. Shared curiosity.':'独立品味，共同好奇。','A fresh perspective on pickleball.':'匹克球的新视角。',
  'Enable JavaScript to load the editions. Original story links are also available in the repository’s data/editions files.':'请启用 JavaScript 加载期刊。也可在代码仓库的 data/editions 文件中找到原文链接。'
};
const uiTextNodes = [];
const uiWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (uiWalker.nextNode()) {
  const node = uiWalker.currentNode;
  if (node.textContent.trim() && !['SCRIPT','STYLE'].includes(node.parentElement.tagName)) uiTextNodes.push([node,node.textContent]);
}
const uiAttributes = [...document.querySelectorAll('[aria-label], [placeholder]')].flatMap(el =>
  ['aria-label','placeholder'].filter(a => el.hasAttribute(a)).map(a => [el,a,el.getAttribute(a)]));
function translateUI(language) {
  for (const [node, original] of uiTextNodes) {
    const key = original.trim();
    node.textContent = language === 'zh' && interfaceZH[key] ? original.replace(key,interfaceZH[key]) : original;
  }
  for (const [el,attr,original] of uiAttributes) el.setAttribute(attr, language === 'zh' ? interfaceZH[original] || original : original);
}
