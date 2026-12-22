'use strict';
// Source and reuse details were checked on 2026-11-29. These are contextual
// photographs, never photographs of an article's event or named participants.
const rallyPictures = {
  "courts": {
    "src": "assets/photos/outdoor-courts.jpg",
    "alt": "An aerial view of two outdoor pickleball courts",
    "alt_zh": "两片室外匹克球场的俯视照片",
    "creator": "Wikideas1",
    "source_url": "https://commons.wikimedia.org/wiki/File:Outdoor_pickleball_courts.jpg",
    "license": "CC0 1.0",
    "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "contextual": true
  },
  "balls": {
    "src": "assets/photos/pickleballs-on-court.jpg",
    "alt": "Yellow pickleballs on a blue court with a net and trees behind",
    "alt_zh": "蓝色球场上散落的黄色匹克球，后方可见球网与树木",
    "creator": "Stephen James Hall",
    "source_url": "https://commons.wikimedia.org/wiki/File:Pickleballs_on_Court.jpg",
    "license": "CC0 1.0",
    "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
    "contextual": true
  }
};
const rallyStoryArt = {
  "8b9672dc8c69": {
    "src": "assets/illustrations/8b9672dc8c69.svg",
    "alt": "Final four — original editorial illustration",
    "alt_zh": "决赛四强——原创主题插画",
    "type": "illustration"
  },
  "9817eea9f8d2": {
    "src": "assets/illustrations/9817eea9f8d2.svg",
    "alt": "Youth on court — original editorial illustration",
    "alt_zh": "少年上场——原创主题插画",
    "type": "illustration"
  },
  "976ed214b262": {
    "src": "assets/illustrations/976ed214b262.svg",
    "alt": "Play for good — original editorial illustration",
    "alt_zh": "为公益挥拍——原创主题插画",
    "type": "illustration"
  },
  "c50641a70877": {
    "src": "assets/illustrations/c50641a70877.svg",
    "alt": "A bigger stage — original editorial illustration",
    "alt_zh": "更大的赛场——原创主题插画",
    "type": "illustration"
  },
  "a9799df0915b": {
    "src": "assets/illustrations/a9799df0915b.svg",
    "alt": "The outfit edit — original editorial illustration",
    "alt_zh": "球场衣橱——原创主题插画",
    "type": "illustration"
  },
  "8b506e9f5576": {
    "src": "assets/illustrations/8b506e9f5576.svg",
    "alt": "The paddle reveal — original editorial illustration",
    "alt_zh": "新球拍亮相——原创主题插画",
    "type": "illustration"
  },
  "fb6877299e68": {
    "src": "assets/illustrations/fb6877299e68.svg",
    "alt": "Teams & ratings — original editorial illustration",
    "alt_zh": "队伍与评级——原创主题插画",
    "type": "illustration"
  },
  "1614172fd5b0": {
    "src": "assets/illustrations/1614172fd5b0.svg",
    "alt": "A growing audience — original editorial illustration",
    "alt_zh": "观众与赛场——原创主题插画",
    "type": "illustration"
  },
  "d163aba4777c": {
    "src": "assets/illustrations/d163aba4777c.svg",
    "alt": "Pleats & pinstripes — original editorial illustration",
    "alt_zh": "褶裥与条纹——原创主题插画",
    "type": "illustration"
  },
  "a0c043d3aa9b": {
    "src": "assets/illustrations/a0c043d3aa9b.svg",
    "alt": "A lifetime of play — original editorial illustration",
    "alt_zh": "运动不设年龄——原创主题插画",
    "type": "illustration"
  },
  "867bca6bdb88": {
    "src": "assets/illustrations/867bca6bdb88.svg",
    "alt": "Work, then play — original editorial illustration",
    "alt_zh": "工作之外的赛场——原创主题插画",
    "type": "illustration"
  },
  "d601a2d67228": {
    "src": "assets/illustrations/d601a2d67228.svg",
    "alt": "A personal ritual — original editorial illustration",
    "alt_zh": "个人赛前仪式——原创主题插画",
    "type": "illustration"
  },
  "83e0799ad55a": {
    "src": "assets/illustrations/83e0799ad55a.svg",
    "alt": "After-work doubles — original editorial illustration",
    "alt_zh": "下班后打双打——原创主题插画",
    "type": "illustration"
  },
  "ddb68ab4aa1d": {
    "src": "assets/illustrations/ddb68ab4aa1d.svg",
    "alt": "From campus to court — original editorial illustration",
    "alt_zh": "从校园到球场——原创主题插画",
    "type": "illustration"
  },
  "cf6794f2ab64": {
    "src": "assets/illustrations/cf6794f2ab64.svg",
    "alt": "Five chances to shine — original editorial illustration",
    "alt_zh": "五个项目的舞台——原创主题插画",
    "type": "illustration"
  },
  "5b5e0ce1a28b": {
    "src": "assets/illustrations/5b5e0ce1a28b.svg",
    "alt": "Dink in pink — original editorial illustration",
    "alt_zh": "粉色公益球场——原创主题插画",
    "type": "illustration"
  },
  "59903c77852a": {
    "src": "assets/illustrations/59903c77852a.svg",
    "alt": "Her point of view — original editorial illustration",
    "alt_zh": "她的赛场视角——原创主题插画",
    "type": "illustration"
  },
  "461fb031131a": {
    "src": "assets/illustrations/461fb031131a.svg",
    "alt": "Across the Atlantic — original editorial illustration",
    "alt_zh": "跨越大西洋——原创主题插画",
    "type": "illustration"
  },
  "16d4c13fd746": {
    "src": "assets/illustrations/16d4c13fd746.svg",
    "alt": "Beyond the buzz — original editorial illustration",
    "alt_zh": "热潮背后的生意——原创主题插画",
    "type": "illustration"
  },
  "0374007df2be": {
    "src": "assets/illustrations/0374007df2be.svg",
    "alt": "Reading the ruling — original editorial illustration",
    "alt_zh": "读懂裁定——原创主题插画",
    "type": "illustration"
  },
  "47cc3b7c5ad5": {
    "src": "assets/illustrations/47cc3b7c5ad5.svg",
    "alt": "Small tools, big plans — original editorial illustration",
    "alt_zh": "配件与品牌计划——原创主题插画",
    "type": "illustration"
  },
  "b4e4ba0eaf1b": {
    "src": "assets/illustrations/b4e4ba0eaf1b.svg",
    "alt": "Court meets runway — original editorial illustration",
    "alt_zh": "球场遇上秀场——原创主题插画",
    "type": "illustration"
  },
  "ecf919f168aa": {
    "src": "assets/illustrations/ecf919f168aa.svg",
    "alt": "A shared language — original editorial illustration",
    "alt_zh": "用运动交流——原创主题插画",
    "type": "illustration"
  },
  "45b815ea766f": {
    "src": "assets/illustrations/45b815ea766f.svg",
    "alt": "Around the board table — original editorial illustration",
    "alt_zh": "理事会新成员——原创主题插画",
    "type": "illustration"
  },
  "aafdd610b0a5": {
    "src": "assets/illustrations/aafdd610b0a5.svg",
    "alt": "Behind the league — original editorial illustration",
    "alt_zh": "联盟幕后——原创主题插画",
    "type": "illustration"
  },
  "6b379730ee6a": {
    "src": "assets/illustrations/6b379730ee6a.svg",
    "alt": "Mix, match, move — original editorial illustration",
    "alt_zh": "搭配与运动——原创主题插画",
    "type": "illustration"
  },
  "ba7c43d7f3d1": {
    "src": "assets/illustrations/ba7c43d7f3d1.svg",
    "alt": "Play close to home — original editorial illustration",
    "alt_zh": "家门口的球场——原创主题插画",
    "type": "illustration"
  },
  "9bcd2b3c03a6": {
    "src": "assets/illustrations/9bcd2b3c03a6.svg",
    "alt": "Equipment for access — original editorial illustration",
    "alt_zh": "装备带来机会——原创主题插画",
    "type": "illustration"
  },
  "da6adc76a9b3": {
    "src": "assets/illustrations/da6adc76a9b3.svg",
    "alt": "Patterns in play — original editorial illustration",
    "alt_zh": "球场上的图案——原创主题插画",
    "type": "illustration"
  },
  "f0f36c6e258d": {
    "src": "assets/illustrations/f0f36c6e258d.svg",
    "alt": "Two sports, one athlete — original editorial illustration",
    "alt_zh": "跨界运动人生——原创主题插画",
    "type": "illustration"
  },
  "a7fb5de0ce5d": {
    "src": "assets/illustrations/a7fb5de0ce5d.svg",
    "alt": "A title weekend — original editorial illustration",
    "alt_zh": "冠军周末——原创主题插画",
    "type": "illustration"
  },
  "56d673db58f9": {
    "src": "assets/illustrations/56d673db58f9.svg",
    "alt": "Paths into pickleball — original editorial illustration",
    "alt_zh": "匹克球市场的不同路径——原创主题插画",
    "type": "illustration"
  },
  "26be5f5ceb70": {
    "src": "assets/illustrations/26be5f5ceb70.svg",
    "alt": "The people behind fair play — original editorial illustration",
    "alt_zh": "公平竞赛的守护者——原创主题插画",
    "type": "illustration"
  },
  "21dfdc6c712c": {
    "src": "assets/illustrations/21dfdc6c712c.svg",
    "alt": "A place in the Games — original editorial illustration",
    "alt_zh": "全民健身的舞台——原创主题插画",
    "type": "illustration"
  },
  "b949b87e302e": {
    "src": "assets/illustrations/b949b87e302e.svg",
    "alt": "When plans change — original editorial illustration",
    "alt_zh": "比赛计划有变——原创主题插画",
    "type": "illustration"
  },
  "b230e55b16f3": {
    "src": "assets/illustrations/b230e55b16f3.svg",
    "alt": "Fine-tuning a paddle — original editorial illustration",
    "alt_zh": "调整球拍的细节——原创主题插画",
    "type": "illustration"
  },
  "b357c041fba6": {
    "src": "assets/illustrations/b357c041fba6.svg",
    "alt": "Follow the draw — original editorial illustration",
    "alt_zh": "读懂签表——原创主题插画",
    "type": "illustration"
  },
  "6037a886bdee": {
    "src": "assets/illustrations/6037a886bdee.svg",
    "alt": "A personal design language — original editorial illustration",
    "alt_zh": "个人化的服装设计——原创主题插画",
    "type": "illustration"
  },
  "b38d106f4117": {
    "src": "assets/illustrations/b38d106f4117.svg",
    "alt": "Check the approved list — original editorial illustration",
    "alt_zh": "查看认证清单——原创主题插画",
    "type": "illustration"
  },
  "9a08d95095ab": {
    "src": "assets/illustrations/9a08d95095ab.svg",
    "alt": "Built by women — original editorial illustration",
    "alt_zh": "由女性共同创建——原创主题插画",
    "type": "illustration"
  },
  "0c2bf2a0645a": {
    "src": "assets/illustrations/0c2bf2a0645a.svg",
    "alt": "Music meets the court — original editorial illustration",
    "alt_zh": "音乐遇上球场——原创主题插画",
    "type": "illustration"
  },
  "a9f7f8bc26d7": {
    "src": "assets/illustrations/a9f7f8bc26d7.svg",
    "alt": "A new home team — original editorial illustration",
    "alt_zh": "城市的新队伍——原创主题插画",
    "type": "illustration"
  },
  "6bf03ed6d900": {
    "src": "assets/illustrations/6bf03ed6d900.svg",
    "alt": "Read before investing — original editorial illustration",
    "alt_zh": "投资前先读文件——原创主题插画",
    "type": "illustration"
  },
  "0ce5cff662f7": {
    "src": "assets/illustrations/0ce5cff662f7.svg",
    "alt": "Years behind the game — original editorial illustration",
    "alt_zh": "多年建设与成长——原创主题插画",
    "type": "illustration"
  },
  "8d4a10d54240": {
    "src": "assets/illustrations/8d4a10d54240.svg",
    "alt": "City to courtside — original editorial illustration",
    "alt_zh": "从城市到球场——原创主题插画",
    "type": "illustration"
  },
  "b9caf7117362": {
    "src": "assets/illustrations/b9caf7117362.svg",
    "alt": "A place to belong — original editorial illustration",
    "alt_zh": "找到自己的社群——原创主题插画",
    "type": "illustration"
  },
  "987164a21109": {
    "src": "assets/illustrations/987164a21109.svg",
    "alt": "See you next week — original editorial illustration",
    "alt_zh": "下周球场见——原创主题插画",
    "type": "illustration"
  },
  "6c4d0dc89230": {
    "src": "assets/illustrations/6c4d0dc89230.svg",
    "alt": "A community weekend — original editorial illustration",
    "alt_zh": "社区运动周末——原创主题插画",
    "type": "illustration"
  },
  "649d2964389a": {
    "src": "assets/illustrations/649d2964389a.svg",
    "alt": "One more layer — original editorial illustration",
    "alt_zh": "多搭一层——原创主题插画",
    "type": "illustration"
  },
  "f4ff48041203": {
    "src": "assets/illustrations/f4ff48041203.svg",
    "alt": "Your first game — original editorial illustration",
    "alt_zh": "认识你的第一场球——原创主题插画",
    "type": "illustration"
  },
  "07d8add55bbe": {
    "src": "assets/illustrations/07d8add55bbe.svg",
    "alt": "Every beginner is different — original editorial illustration",
    "alt_zh": "新手各有节奏——原创主题插画",
    "type": "illustration"
  },
  "66e3d17cb43d": {
    "src": "assets/illustrations/66e3d17cb43d.svg",
    "alt": "Doubles with personality — original editorial illustration",
    "alt_zh": "双打穿出个性——原创主题插画",
    "type": "illustration"
  },
  "86060678f962": {
    "src": "assets/illustrations/86060678f962.svg",
    "alt": "The sound of a paddle — original editorial illustration",
    "alt_zh": "球拍与声音——原创主题插画",
    "type": "illustration"
  },
  "6a7e25c721d8": {
    "src": "assets/illustrations/6a7e25c721d8.svg",
    "alt": "Keep playing together — original editorial illustration",
    "alt_zh": "一起长久地运动——原创主题插画",
    "type": "illustration"
  },
  "911636681d03": {
    "src": "assets/illustrations/911636681d03.svg",
    "alt": "Courtside connections — original editorial illustration",
    "alt_zh": "球场上的连接——原创主题插画",
    "type": "illustration"
  },
  "women-participation": {
    "src": "assets/illustrations/women-participation.svg",
    "alt": "Women in the game — original editorial illustration",
    "alt_zh": "女性参与运动——原创主题插画",
    "type": "illustration"
  },
  "court-style": {
    "src": "assets/illustrations/court-style.svg",
    "alt": "The courtside lookbook — original editorial illustration",
    "alt_zh": "球场穿搭灵感——原创主题插画",
    "type": "illustration"
  },
  "women-foundation": {
    "src": "assets/illustrations/women-foundation.svg",
    "alt": "A wider circle — original editorial illustration",
    "alt_zh": "更广阔的女性社群——原创主题插画",
    "type": "illustration"
  },
  "official-news": {
    "src": "assets/illustrations/official-news.svg",
    "alt": "From the official desk — original editorial illustration",
    "alt_zh": "官方消息台——原创主题插画",
    "type": "illustration"
  },
  "guizhou-community": {
    "src": "assets/illustrations/guizhou-community.svg",
    "alt": "From event to habit — original editorial illustration",
    "alt_zh": "从活动到日常——原创主题插画",
    "type": "illustration"
  }
};
function illustrationForStory(s) {
  const image=s.image;
  if(rallyStoryArt[s.id]) return rallyStoryArt[s.id];
  return image && image.type==='illustration' && /^assets\/illustrations\/[A-Za-z0-9_-]+\.svg$/.test(image.src) ? image : null;
}
function pictureForStory(s) {
  if(s.image && s.image.type==='illustration') return null;
  if(s.image) return s.image;
  if(s.id==='8b9672dc8c69') return rallyPictures.courts;
  if(s.id==='9817eea9f8d2') return rallyPictures.balls;
  return null;
}
