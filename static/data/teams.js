const rivalries = [
  {a:"Brazil", b:"Argentina", w:22, d:18, l:20},
  {a:"Germany", b:"Netherlands", w:16, d:12, l:9},
  {a:"England", b:"Germany", w:14, d:8, l:16},
  {a:"Argentina", b:"England", w:6, d:2, l:5},
];

// attack rating, defense rating (higher defense = fewer conceded, i.e. stronger)
const teams = [
  {name:"Brazil", atk:92, def:78, cluster:"Elite"},
  {name:"Germany", atk:88, def:85, cluster:"Elite"},
  {name:"Argentina", atk:89, def:80, cluster:"Elite"},
  {name:"France", atk:90, def:82, cluster:"Elite"},
  {name:"Spain", atk:87, def:70, cluster:"Attackers"},
  {name:"Netherlands", atk:86, def:68, cluster:"Attackers"},
  {name:"Portugal", atk:84, def:66, cluster:"Attackers"},
  {name:"Belgium", atk:83, def:65, cluster:"Attackers"},
  {name:"Italy", atk:68, def:88, cluster:"Grinders"},
  {name:"Uruguay", atk:65, def:84, cluster:"Grinders"},
  {name:"Croatia", atk:70, def:80, cluster:"Grinders"},
  {name:"England", atk:74, def:76, cluster:"Grinders"},
  {name:"Switzerland", atk:64, def:78, cluster:"Grinders"},
  {name:"Japan", atk:58, def:60, cluster:"Developing"},
  {name:"Morocco", atk:56, def:64, cluster:"Developing"},
  {name:"Ghana", atk:55, def:52, cluster:"Developing"},
  {name:"USA", atk:57, def:58, cluster:"Developing"},
  {name:"Norway", atk:66, def:54, cluster:"Attackers"},
  {name:"Senegal", atk:60, def:57, cluster:"Developing"},
  {name:"Canada", atk:54, def:56, cluster:"Developing"},
  {name:"Colombia", atk:68, def:59, cluster:"Attackers"},
];

const clusterColors = { Elite:"#d8b463", Attackers:"#6fd99a", Grinders:"#7aa7d6", Developing:"#8fa79a" };

