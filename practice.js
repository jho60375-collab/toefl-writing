// Original exercises, grouped by grammar focus. Prefix and punctuation stay fixed.
// Segments are stored in sentence order and shuffled by the interface.
const grammarSets = [
  ['疑问与语序','build',[
    ['The guest lecture starts this afternoon.','Do','you|know|where|the speaker|will be|giving|the talk','?','间接问句的语序','Do you know 后的从句要用陈述语序。where 后面先放 the speaker，再放 will be giving。'],
    ['I want to join the orchestra.','','When|does|the music club|hold|its next|audition','?','一般现在时提问','用 when 询问时间。主语是第三人称单数，疑问句用 does，hold 恢复原形。'],
    ['I missed the announcement about the field trip.','Could','you|tell me|whether|the bus|leaves|before eight','?','确认出发时间','Could you tell me 后可用 whether 引导表示“是否”的从句，后接主语和陈述式谓语。'],
    ['Several students have already chosen their topics.','','How many|of them|have|submitted|their research|proposals','?','对主语提问','How many of them 是完整主语，后面直接用 have submitted。'],
    ['The library changed its weekend hours.','I','wonder|what time|it|closes|on|Saturdays','.','嵌入式问句','I wonder 后用 what time it closes。整体是陈述句，句末用句号。'],
    ['The tutor gave us an extra practice sheet.','','Which|of the exercises|did|you|find|most challenging','?','询问具体选择','Which of the exercises 是提前的宾语。did 后依次放主语和动词原形，最后放宾语补足语。'],
    ['We may need a larger classroom.','Has','anyone|checked|how many|chairs|the room|can hold','?','数量与从句','外层用 Has anyone checked。内层是 how many chairs 后接陈述语序 the room can hold。'],
    ['Mia decided to change her major.','','What|made|her|choose|environmental science','?','使役动词','what 作主语时不用 did。make 的过去式是 made，后接宾语和不带 to 的动词原形。'],
    ['I cannot find the form on the website.','Would','you|mind|showing me|how|to access|it','?','委婉地请求帮助','mind 后用动名词 showing。how to access it 表示操作方法。'],
    ['Our group has a meeting tomorrow.','','Who|is|responsible|for|booking|the room','?','介词后的动词','be responsible for 表示“负责”。for 是介词，后接 booking。']
  ]],
  ['从句与修饰','nature',[
    ['Which article did you cite?','The','article|that|our professor|recommended|was|especially helpful','.','限定性定语从句','that our professor recommended 修饰 article。整个主语结束后才出现主要谓语 was。'],
    ['Why did the club move its meeting online?','We','changed|the format|because|several members|could not|travel','.','说明原因','because 后接一个完整分句。could not 后用动词原形。'],
    ['Is there somewhere quiet to rehearse?','There is','a room|on campus|where|we|can practice|after class','.','地点关系副词','where 引导的从句描述 room，后面是 we can practice after class。'],
    ['Did all the volunteers finish the training?','Those','who|arrived|early|completed|both sessions|before lunch','.','指代一群人','Those who arrived early 组成主语。completed 是主句谓语，both sessions 是宾语。'],
    ['Will you sign up for the workshop?','I will','register|as soon as|the department|announces|the final|schedule','.','时间状语从句','主句用 will，as soon as 引导的将来时间从句用一般现在时 announces。'],
    ['The seminar was crowded.','Even though','we|arrived|on time,|we|could not find|two seats|together','.','让步从句','Even though 引出的让步从句结束后加逗号，随后接主句。两个 we 可以互换。'],
    ['How did you choose a lab partner?','I wanted','someone|whose|interests|were|similar|to mine','.','表示所属关系','whose 指代 someone 的。interests 是复数，搭配 were，similar 后接 to。'],
    ['Which part of the class did you enjoy?','','What|I enjoyed|most|was|the chance|to work|in teams','.','主语从句','What I enjoyed most 作整体主语，接单数谓语 was，再接具体内容。'],
    ['Why did you bring a spare battery?','I brought','one|so that|we|could record|the entire|interview','.','表达目的','so that 后接完整的目的状语从句。could record 表示当时希望能够做到的事。'],
    ['The class visited a local bakery.','The owner','explained|how|the bread|was made|without|a machine','.','从句中的被动语态','面包是被制作的对象，所以在 how 后使用 the bread was made。']
  ]],
  ['时态与搭配','reason',[
    ['Have you used this database before?','I','have|been using|it|since|my first|semester','.','持续到现在的动作','have been using 强调持续使用。since 后接开始的时间。'],
    ['The show was sold out when we arrived.','By the time','we|got there,|the last ticket|had|already|been sold','.','过去完成时的被动语态','售票发生在到达之前，用 had been sold。already 通常放在 had 后。'],
    ['Does the lab still need an assistant?','The position','was|filled|by|a graduate student|last week','.','一般过去时的被动语态','主语 position 接受动作，用 was filled，by 引出执行者。'],
    ['I have a conflict on Friday.','Our advisor','suggested|moving|the meeting|to|Monday morning','.','建议做某事','suggest 后直接接动名词。move something to a new time 表示改期。'],
    ['The assignment seems difficult.','It','took|me|two hours|to finish|the first|section','.','说明花费的时间','It took + 人 + 时长 + to do 表示某人做一件事花了多久。'],
    ['Can first-year students check out cameras?','Students','are|required|to complete|a safety course|before|borrowing equipment','.','规则与要求','be required to do 表示被要求做某事。before 后接动名词短语。'],
    ['Could you travel to the conference this year?','I','would|have attended|if|I|had received|funding','.','过去未实现的条件','主句用 would have done，if 从句用 had done，表示与过去事实相反的假设。'],
    ['The new printer saves us time.','This machine','is|much|faster|than|the one|we used|last year','.','加强比较级','much 修饰比较级 faster，than 后的 the one 指代旧打印机。'],
    ['When can I pick up my certificate?','It','will|be ready|as soon as|your payment|has|been processed','.','将来与完成时','主句用 will be ready。时间从句强调支付处理完成，用 has been processed。'],
    ['What did the internship teach you?','I learned','how|to divide|a large project|into|smaller|tasks','.','动词与介词搭配','learn how to do 表示学会方法，divide A into B 表示把 A 分成 B。']
  ]]
]
const sentences = grammarSets.flatMap(([category,art,items],set)=>items.map(([context,prefix,segments,end,title,tip],n)=>({
  id:'s'+(set*10+n+1),type:'sentence',category,art,context,prefix,parts:segments.split('|'),end,title,tip
})))

const emails = [
  ['请求改期','调整小组汇报时间','sea','Professor Hart','Presentation schedule',
    'Your group is scheduled to present its project on Monday. A required field trip has just been announced for the same morning. Write to your professor.',
    ['Explain the conflict.','Suggest a new presentation time.','Explain how you will keep the project on track.'],
    '先确认原定时间，再说明冲突。提供一个新时间和一个不耽误进度的承诺。',
    `Dear Professor Hart,

Our group is scheduled to present on Monday morning, but the biology department has just announced a required field trip at that time. Two of us are enrolled in that course.

Could we present at the beginning of Wednesday’s class instead? I have checked with the whole group, and everyone is available then. We will still send you our slides and the project summary by the original deadline on Monday so that you can review our work on schedule.

Thank you for considering our request.

Best regards,
Alex`],
  ['说明问题','修复阅览室照明','light','Library Services','Reading room lights',
    'Several lights in a library reading room have stopped working. Write to the library staff about the problem.',
    ['Identify the location and the problem.','Describe how it affects students.','Request a repair and suggest a temporary solution.'],
    '写出对方能定位问题的细节，例如楼层和桌号。说明影响后，同时提出临时办法和长期解决办法。',
    `Dear Library Services Team,

I am writing about the reading room on the second floor of the west wing. The lights above desks 12 through 18 have been out since Tuesday evening.

Students have been moving to the few desks near the windows, which are already full by midafternoon. After sunset, the entire row is too dark for reading printed notes.

Could you arrange for the lights to be repaired this week? In the meantime, it would help if students could borrow desk lamps at the front desk.

Thank you for your help.

Sincerely,
Alex`],
  ['寻求信息','咨询暑期实验室岗位','study','Dr. Patel','Summer research opportunity',
    'You saw a brief notice about a summer position in a university lab that studies local rivers. Write to the director to learn more.',
    ['Introduce yourself and explain your interest.','Describe one relevant skill.','Ask about eligibility and the application process.'],
    '用一个项目经历证明技能。结尾把资格和申请方式分开问，方便对方逐项回复。',
    `Dear Dr. Patel,

I am a first-year geography student, and I saw your notice about summer research on local rivers. I grew up near the East River and would love to understand how land use affects water quality.

In my mapping course, I learned to organize field observations in a spreadsheet and display them on a digital map. I could help your team track changes at different sampling sites.

Are first-year students eligible for the position? If so, could you let me know which materials I should submit and when they are due?

Best regards,
Alex`],
  ['提出建议','让新同学更容易加入','team','Jamie','Helping new club members',
    'You attended the first meeting of the photography club. Several new members left before the group activity began. Email the club president.',
    ['Mention something you enjoyed.','Describe one difficulty newcomers faced.','Propose a change and offer to help.'],
    '先肯定一个真实细节，再客观描述观察到的问题。避免替别人猜测动机。',
    `Hi Jamie,

I really enjoyed seeing everyone’s street photographs on Thursday. The short explanations of how each shot was taken gave me some ideas for my own work.

I noticed that the teams for the outdoor activity had already formed before the meeting. Several newcomers were still looking for partners when the groups headed out.

Could we set aside five minutes next time to pair new members with returning ones? I would be happy to welcome people at the door and make a list of anyone who needs a partner.

Thanks,
Alex`],
  ['致谢与跟进','感谢求职面试指导','write','Ms. Chen','Interview practice',
    'A career counselor recently helped you prepare for a job interview. You have now completed the interview. Write to the counselor.',
    ['Thank the counselor for specific advice.','Explain how you used it.','Ask for advice about a next step.'],
    '感谢要具体到某条建议。用面试中的一个片段展示它的作用，再提出明确的后续问题。',
    `Dear Ms. Chen,

Thank you for suggesting that I prepare a short example of how I solved a problem with a teammate. That advice was especially useful during yesterday’s interview.

When the manager asked about a disagreement at work, I explained how my partner and I divided a difficult task based on our strengths. Having practiced the story helped me keep my answer clear and brief.

The manager said I should hear back next week. Would you recommend sending a thank-you note today, and is there anything specific I should include?

Kind regards,
Alex`],
  ['请求改期','调整志愿服务班次','city','Morgan','Saturday volunteer shift',
    'You signed up to help at a neighborhood book fair on Saturday morning. Your work schedule has changed. Email the volunteer coordinator.',
    ['Explain why you cannot work the original shift.','Offer two alternative times.','Ask how to confirm the change.'],
    '列清原班次和可替代的两个时段。询问下一步要联系谁或更新哪张表。',
    `Hi Morgan,

I am sorry for the short notice, but my supervisor has moved my work shift to Saturday morning. I can no longer help set up the book fair from 8 to 10 as planned.

I could cover the information desk from 2 to 4 on Saturday afternoon, or I could help pack up the remaining books after 5. I am comfortable doing either job.

Could you let me know which shift would be more useful and whether I should update the online sign-up sheet myself?

Thanks for understanding,
Alex`],
  ['说明问题','提交系统没有回执','contrast','Admissions Office','Missing confirmation',
    'You submitted an application for a summer program before the deadline, but you never received a confirmation. Write to the admissions office.',
    ['Identify your application and when you submitted it.','Explain what happened after submission.','Ask the office to check and suggest a way to resend the materials.'],
    '给出项目名称、提交时间和页面反馈。先请对方核查，再说明可行的补交方法。',
    `Dear Admissions Team,

My name is Alex Lin, and I submitted my application for the Summer Design Program at about 4 p.m. on May 8, a day before the deadline.

The website displayed a blank page after I clicked Submit. I checked both my inbox and my spam folder this morning, but I still have no confirmation email.

Could you check whether my application reached your office? If it did not, may I email you the completed form and my portfolio as PDF attachments today?

Thank you for your time.

Sincerely,
Alex Lin`],
  ['提出建议','给社区花园招募志愿者','nature','Taylor','Garden volunteers',
    'A community garden needs more volunteers during the final weeks of summer. Write to the garden manager with an idea for recruiting students.',
    ['Explain why students might be interested.','Describe a specific way to reach them.','Offer to organize part of the activity.'],
    '把目标人群、发布渠道和你愿意负责的工作连起来，避免只写“加强宣传”。',
    `Hi Taylor,

I heard the garden needs volunteers in August. Many students who stay on campus over the summer are looking for a way to meet people while spending time outdoors.

Could we invite them to a one-hour gardening session on a Saturday morning? The residence halls send out a weekly newsletter, and I think a short invitation with a sign-up link would reach the right people.

I can write the invitation and bring a few classmates to show newcomers how to water the vegetable beds.

Best,
Alex`]
].map(([category,title,art,to,subject,prompt,points,tip,sample],i)=>({
  id:'e'+(i+1),type:'email',category,title,art,to,subject,prompt,points,tip,sample,minutes:7
}))

const discussions = [
  ['教育方式','大学应该录制每一堂课吗？','study',
    'Our university is considering recording every lecture and making the recordings available to enrolled students. Would this policy improve learning? Why or why not?',
    'Maya','Recordings let students revisit difficult explanations. This is especially useful when the lecturer speaks quickly.',
    'Leo','If recordings are available, students might stop coming to class. Fewer people in the room means fewer questions and discussions.',
    '可以区分“听讲”和“课堂互动”。想象一名学生如何用录像准备下一次面对面的交流。',
    `I support recording lectures, especially in courses where each new topic depends on the previous one. Maya is right that students can replay difficult sections, but I think the real benefit comes in the next class. A student who misses one step in a statistics problem can watch that step again at home and arrive with a precise question. Without the recording, the student may not even know where the confusion began. Leo’s concern about attendance makes sense. I would therefore reserve part of each class for a short group problem that builds on the lecture. Students would have a reason to attend as well as a useful way to prepare.`],
  ['科技与社会','写作课能否使用自动纠错？','contrast',
    'Some instructors let students use automated grammar tools on first drafts. Others ask students to revise on their own first. Which approach better develops writing skills?',
    'Nadia','Immediate suggestions save time. Students can spend more energy organizing their ideas when a tool helps with basic errors.',
    'Eric','Students may accept every change without understanding it. They need practice noticing mistakes on their own.',
    '把争议从“能不能用”变成“哪一步用”。用一个具体错误说明你的顺序怎样帮助学习。',
    `I would ask students to revise their first drafts independently and then turn on a grammar tool. Eric points out that accepting a suggestion is easy. Explaining why it works is much harder. In my writing group, we underline sentences that sound awkward before checking them with software. Last week, I marked a sentence because its subject seemed too far from the verb. The tool found a problem with agreement in that very sentence. Comparing my observation with the correction gave me a rule I could apply later. This sequence still offers the efficiency Nadia values, and it gives students a chance to exercise their own judgment first.`],
  ['城市生活','一条公交线还是更多停车位？','city',
    'A growing town can either add a bus route to the college or expand the campus parking lot. Which investment would better serve the community?',
    'Evan','The parking lot fills up before nine. More spaces would immediately help students who drive in from distant towns.',
    'Lina','A new bus route could serve students and local residents. It might also reduce the traffic around the campus entrance.',
    '明确你的判断标准。选取一个受影响的人，描述他一天的路线和两种方案的差异。',
    `I would fund the bus route if it connected the college with the main shopping district. Lina mentions that residents could benefit, and the timing of their trips is important. Students might fill a bus heading toward campus in the morning, while employees leaving an overnight shift at the college hospital could take the same bus back downtown. The vehicle would serve two groups on a single round trip. Evan is right that some commuters live too far away to use the bus. However, if students who live along the route start riding it, those commuters could find more spaces in the existing lot without new construction.`],
  ['环境保护','如何减少食堂浪费？','nature',
    'Our campus cafeteria wants to reduce food waste. Should it offer smaller portions with free second servings, or run a campaign showing the environmental cost of waste?',
    'Ana','A campaign could change habits beyond the cafeteria. People who learn about waste may also shop more carefully at home.',
    'Sam','Serving less food at first is a simple way to prevent waste, especially when students are trying an unfamiliar dish.',
    '除了选择方案，补充一个容易被忽略的实施条件，再说明如何观察成效。',
    `Smaller portions would be my first choice, as long as students could get a second serving without waiting in the main line. Sam makes a good point about unfamiliar food. I once took a full bowl of a soup that was much spicier than I expected and left most of it untouched. A small bowl would have let me try it first. The separate line matters because students often have only a few minutes between classes. If getting more food takes too long, they will ask for large portions just in case. The cafeteria could weigh leftovers for a week before and after the change to see whether the policy works.`],
  ['团队合作','小组作业应该怎样评分？','team',
    'When students complete a group project, should everyone receive the same grade, or should the instructor assign individual grades? Explain how your approach would affect teamwork.',
    'Kai','A shared grade gives people a reason to help one another. The final product matters more than who did each task.',
    'Rose','Some members do very little. Individual grades would encourage them to take responsibility for their share of the work.',
    '可以提出组合方案。给出一个实际分工的例子，再解释这种评分方式如何影响成员行为。',
    `I would give each student an individual grade based partly on the shared result and partly on a brief explanation of their work. Rose is right that a single group grade can hide differences in effort. Yet counting how many slides each person made would also be unfair. In a recent project, one classmate spent hours checking our sources and found a mistake that changed our conclusion. She produced only one slide, but her contribution improved the entire presentation. A short conversation with each student would make that kind of work visible. Keeping a shared component would also preserve the incentive to help teammates that Kai describes.`],
  ['工作方式','新人适合完全远程办公吗？','sea',
    'A company is deciding whether new employees should work entirely from home during their first month. What arrangement would you recommend?',
    'Hana','Working from home saves commuting time. New employees can use that time to go through training materials at their own pace.',
    'Noah','New employees have many small questions. It is easier to ask someone sitting nearby than to schedule a formal call.',
    '抓住“第一个月”这个限定。把新人的典型任务分成适合独立完成的和需要交流的两类。',
    `I would bring new employees into the office twice a week and let them work from home on the other days. Noah focuses on asking questions, but beginners often do not yet know what to ask. Sitting beside an experienced colleague can reveal small decisions that a training manual leaves out. For example, a new designer might watch a teammate check an older file before changing a layout and learn why that check matters. The next day, the designer could practice the same process at home without interruptions. This arrangement gives new hires the quiet time Hana values and a chance to observe how experienced people actually work.`],
  ['文化与艺术','博物馆应当取消门票吗？','example',
    'Our city museum depends on ticket sales for some of its funding. Should it offer free admission every day, or keep charging and use the money to improve exhibits?',
    'Grace','Free admission would let families visit regularly. People could return to see one gallery at a time instead of rushing through everything.',
    'Omar','Well-designed exhibits require money. If the museum loses ticket income, it may have to cancel programs for schools.',
    '区分门票对不同参观者的影响。说明你的办法怎样兼顾可及性与维护成本。',
    `I would keep a modest admission fee for visitors but give local residents a free annual pass. Grace makes a strong case for repeated visits. A child who lives nearby could spend half an hour sketching one statue and come back a week later to finish the drawing. Paying for two full visits would make that project expensive. Tourists, by contrast, are more likely to plan a single longer visit and may be willing to pay for it. The museum could use that revenue to protect the school programs Omar mentions. Before expanding the pass, I would compare attendance and ticket income over one semester.`],
  ['时间管理','课程之间应留出多长的休息？','reason',
    'Should a university add ten minutes to the breaks between classes if doing so would make the school day end later? What would students gain or lose?',
    'Iris','Longer breaks would give students time to walk across campus, get a snack and arrive ready to concentrate.',
    'Ben','Some students have jobs or family responsibilities after class. Even a slightly later finish could create serious problems for them.',
    '找出休息不足的真正原因。除了延长时间，还可以从教室安排等角度提出有针对性的做法。',
    `I would keep the current breaks and change how the university assigns classrooms. Iris is right that crossing campus in ten minutes can be difficult. However, that problem is concentrated in a few pairs of courses. Last term, nearly everyone in my chemistry lecture hurried to the same distant building for a required lab. Moving just the lecture to a room near the lab would have solved the problem for an entire class. The university already knows which courses students take together and could use that information when preparing the timetable. This approach would also protect the evening commitments Ben describes without asking students to miss the end of a lecture.`]
].map(([category,title,art,prompt,name1,post1,name2,post2,tip,sample],i)=>({
  id:'d'+(i+1),type:'discuss',category,title,art,prompt,posts:[[name1,post1],[name2,post2]],tip,sample,minutes:10,
  points:['明确回应老师的问题','用理由或具体例子支持自己的观点','用自己的话为讨论补充一个新角度']
}))

const collections={imitate:lessons, sentence:sentences, email:emails, discuss:discussions}
const questions=Object.values(collections).flat()
const byId=Object.fromEntries(questions.map(q=>[q.id,q]))
