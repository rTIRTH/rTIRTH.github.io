export const skills = {
  Languages: 'C++:cplusplus,Python:python,Java:java,JavaScript:javascript,SQL',
  Frontend: 'HTML:html5,CSS:css3,React:react,Tailwind CSS',
  Backend: 'Node.js:nodejs,Express:express,Flask:flask,Django:django:plain,FastAPI:fastapi,REST APIs',
  Databases: 'MySQL:mysql,PostgreSQL:postgresql,MongoDB:mongodb',
  'Tools & platforms': 'Git:git,GitHub:github,AWS:amazonwebservices:original-wordmark,Linux:linux,Android:android',
  'AI / ML': 'LLMs,RAG'
}
const heat = (p, u) => `https://coderstatscard.vercel.app/api/card?platform=${p}&username=${u}&type=heatmap&theme=dark`
export const profiles = [
  ['LeetCode','leetcode.com','https://leetcode.com/u/r_Tirth/','352:Solved,1410:Contest rating,235:Active days,176:Max streak','https://leetcard.jacoblin.cool/r_Tirth?theme=dark&ext=heatmap'],
  ['CodeChef','codechef.com','https://www.codechef.com/users/r_tirth','1270:Rating · 1★,142:Solved,2:Contests,#2509:Best rank',heat('codechef','r_tirth')],
  ['Codeforces','codeforces.com','https://codeforces.com/profile/r_Tirth','21:Solved,20:Last month,12:Active days,Unrated:Rating',heat('codeforces','r_Tirth')],
  ['GeeksforGeeks','geeksforgeeks.org','https://www.geeksforgeeks.org/user/tirthrohlmzs/','237:Solved,784:Coding score,142:Day streak,239:Submissions 2026','gfg-heatmap.png'],
  ['HackerRank','hackerrank.com','https://www.hackerrank.com/profile/tirthrohit2006','3★:C++,2★:Python,2★:Problem solving,1★:SQL and C',''],
  ['GitHub','github.com','https://github.com/rTIRTH','8:Public repositories','https://ghchart.rshah.org/2ef2ff/rTIRTH']
]
