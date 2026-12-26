// Public-domain paintings. Sources are linked from each detail view.
const gallery = {
  opinion: ["雾海上的旅人","Wanderer above the Sea of Fog","Caspar David Friedrich","约 1817","旅人站在山巅，眼前的山峰半藏在雾里。写观点时，先交代你站在哪里，再挑一件你看得最清楚的事来写。","50% 48%","https://commons.wikimedia.org/wiki/File%3ACaspar_David_Friedrich_032_%28The_wanderer_above_the_sea_of_fog%29.jpg"],
  light: ["忏悔的抹大拉","The Repentant Magdalen","Georges de La Tour","约 1635–1640","画面的大半留在暗处，一束烛光引导视线。让步句也可以这样安排重心，用较短的从句承认对方的理由，把自己的判断留在主句。","52% 47%","https://www.nga.gov/artworks/54386-repentant-magdalen"],
  cause: ["夕阳下的播种者","The Sower","Vincent van Gogh","1888","画里能看见播种，看不见收成。试着把两者之间缺少的步骤写出来，读者就能跟上你的因果推理。","60% 52%","https://commons.wikimedia.org/wiki/File:The_Sower.jpg"],
  example: ["铁路","The Railway","Édouard Manet","1873","女孩扶着铁栏杆，列车藏在蒸汽里。一个看得见的动作，就能把抽象的“好奇心”写成具体的例子。","48% 51%","https://www.nga.gov/artworks/43624-railway"],
  write: ["写信的女子","A Lady Writing","Johannes Vermeer","约 1665","执笔的人抬头看向画外。写邮件前也可以先想一想，读信的人是谁？对方读完后，需要知道什么、做什么？","49% 54%","https://www.nga.gov/artworks/46437-lady-writing"],
  build: ["方托马斯","Fantômas","Juan Gris","1915","报纸、棋盘、桌面被拆成几何形，彼此拼合。组句时可以先拼出主语和谓语，再把修饰语放回它所描述的词旁边。","50% 52%","https://www.nga.gov/artworks/56101-fantomas"],
  talk: ["雅典学院","The School of Athens","Raphael","1509–1511","画面中央，两位哲学家指向不同的方向。参与学术讨论时，先辨认同学的分歧，再补充自己的理由或例子。","50% 50%","https://commons.wikimedia.org/wiki/File:Raphael-School-of-Athens.jpg"],
  read: ["读书的少女","Young Girl Reading","Jean Honoré Fragonard","约 1769","目光停在一页书上。记一个表达时，也留意它在句子里和哪些词一起出现。","51% 47%","https://www.nga.gov/artworks/46303-young-girl-reading"],
  reason: ["持天平的女子","Woman Holding a Balance","Johannes Vermeer","约 1664","天平的两端要互相平衡。比较两个选择时，也要用同一把尺子，例如两者各自能节省多少时间。","53% 41%","https://www.nga.gov/artworks/1236-woman-holding-balance"],
  study: ["画家的工作室","A Painter’s Studio","Louis-Léopold Boilly","约 1800","画架、画布和习作聚在同一个房间。把学习过程写进例子时，试着说清学生做了什么，又得到了怎样的反馈。","50% 50%","https://www.nga.gov/artworks/12199-painters-studio"],
  contrast: ["拉克瓦纳山谷","The Lackawanna Valley","George Inness","约 1856","山谷里有列车和工厂，近处也留下了树桩。讨论技术带来的变化，既可以写谁获得便利，也可以写代价由谁承担。","55% 48%","https://www.nga.gov/artworks/30776-lackawanna-valley"],
  team: ["泛舟","The Boating Party","Mary Cassatt","1893–1894","同一条船上的人各有角色。写团队协作时，试着从一个人的动作写到其他人如何配合。","43% 48%","https://www.nga.gov/artworks/46569-boating-party"],
  sea: ["顺风","Breezing Up (A Fair Wind)","Winslow Homer","1873–1876","帆船在风浪中前行。遇到计划变动，先说明限制，再给收件人一个可以直接接受的替代方案。","44% 56%","https://www.nga.gov/artworks/30228-breezing-fair-wind"],
  city: ["阳光下的意大利人大道","Boulevard des Italiens, Morning, Sunlight","Camille Pissarro","1897","同一条街上有行人、马车和商铺。讨论公共政策时，可以选一个群体，描述政策如何改变他们的一天。","47% 55%","https://www.nga.gov/artworks/46673-boulevard-des-italiens-morning-sunlight"],
  nature: ["日本桥","The Japanese Footbridge","Claude Monet","1899","桥连接池塘的两岸。一句衔接自然的话也要兼顾两端，接住前文的已知信息，再引出新的观点。","50% 51%","https://www.nga.gov/artworks/74796-japanese-footbridge"]
}
const topicArt = {
  提出观点:'opinion', 让步转折:'light', 因果论证:'cause', 举例展开:'example', 邮件表达:'write',
  句子重组:'build', 邮件写作:'write', 学术讨论:'talk', 词汇积累:'read',
  观点与比较:'reason', 衔接与因果:'nature', 研究与学习:'study', 科技与社会:'contrast', 校园与合作:'team', 邮件与请求:'write'
}
