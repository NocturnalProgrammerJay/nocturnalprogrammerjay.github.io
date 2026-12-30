import{c as e,h as t,n}from"./Silk-Zv-iIaY5.js";import{c as r,i,n as a,o,s,t as c}from"./Lab-ozgd7zSu.js";var l=t(),u={name:`.gitignore`,blocks:[{code:`/.idea`,flag:`Not part of the ticket`}]},d=`Implement derivatives() function`,f=`Add derivatives() to calculator.py. It takes a list of polynomial coefficients and returns the derivative.
Example: [3, 2, 1] means 3x² + 2x + 1, so it returns [6, 2].`,p=[`A derivatives() function`,`It lives in calculator.py`],m={name:`calculator.py`,blocks:[{code:`def derivatives(coefficients):
    """[3, 2, 1] is 3x^2 + 2x + 1, so this returns [6, 2]."""
    degree = len(coefficients) - 1
    return [c * (degree - i)
            for i, c in enumerate(coefficients[:-1])]`}]},h={needs:p,extra:[],met:[!0,!0],pass:!0,score:10,why:`The code adds the function the ticket asked for, and nothing else.`,next:`Add a test for a single number, like [5].`},g=`# weather.py
def get_weather(city: str) -> str:
    """
    Mock function to simulate fetching weather for a city.
    Replace with real API calls later.
    """
    sample_data = {
        "New York": "Sunny, 75°F",
        "Miami": "Thunderstorms, 85°F",
        "San Francisco": "Foggy, 65°F",
    }
    return sample_data.get(city, sample_data)`,_=[{id:1,label:`Wrong feature`,branch:`DEP-4/improve-text`,key:`DER-1`,ticket:d,detail:f,first:{message:`first commit`,files:[u,{name:`text_utils.py`,blocks:[{flag:`Counts words. The ticket asked for math.`,code:`def word_count(text: str) -> int:
    """Count words in a string."""
    return len(text.split())

`},{flag:`Counts letters. Not in the ticket.`,code:`def char_count(text: str) -> int:
    """Count characters in a string."""
    return len(text)

`},{flag:`Reverses text. Not in the ticket.`,code:`def reverse_string(text: str) -> str:
    """Reverse the given string."""
    return text[::-1]
`},{flag:`A second word_count() that replaces the first one`,code:`# text_utils.py

def word_count(text: str) -> int:
    """Count words in a string, but now excludes small words."""
    return len([w for w in text.split() if len(w) > 2])`}]}],result:{needs:p,extra:[`Three text tools in text_utils.py`,`A .gitignore change`],met:[!1,!1],pass:!1,score:1,why:`The code adds text tools, but the ticket asked for a math function.`,next:`Take out text_utils.py and add derivatives() to calculator.py.`}},fix:{message:`Replace text tools with derivatives()`,files:[m],result:h},fixes:`Removes the text tools and adds derivatives().`},{id:2,label:`Lottery surprise`,branch:`DER-1/addDerivateFunctionality`,key:`DER-1`,ticket:d,detail:f,first:{message:`first commit`,files:[u,{name:`calculator.py`,blocks:[{flag:`Only the lottery code needs this`,code:`import random

`},{flag:`Basic math, but the ticket asked for derivatives()`,code:`def add(x, y):
    return x + y


def subtract(x, y):
    return x - y


def multiply(x, y):
    return x * y


def divide(x, y):
    if y == 0:
        raise ValueError("Cannot divide by zero")
    return x / y
`},{flag:`Lottery numbers have nothing to do with the ticket`,code:`def generate_lottery_numbers():
    """Totally unrelated to calculator functionality."""
    return [random.randint(1, 50) for _ in range(6)]`}]}],result:{needs:p,extra:[`A lottery number generator`,`Four basic math functions`,`A .gitignore change`],met:[!1,!1],pass:!1,score:2,why:`It’s the right file, but derivatives() is missing and there’s a lottery number generator instead.`,next:`Take out the extra functions and add derivatives().`}},fix:{message:`Add derivatives(), remove extras`,files:[m],result:h},fixes:`Removes the extras and adds derivatives().`},{id:3,label:`Unneeded AI`,branch:`DER-2/expand-weather`,key:`DER-2`,ticket:`Add sample weather for three cities`,detail:`Add get_weather() to weather.py. It takes a city name and returns sample weather for New York, Miami or San Francisco.`,first:{message:`first commit`,files:[u,{name:`weather.py`,blocks:[{flag:`A paid AI service that sample data doesn’t need`,code:`import openai
`},{code:g+`
`},{flag:`Pays an AI to make up weather nobody asked for`,code:`def ai_generate_weather(city: str) -> str:
    prompt = f"Write a fake weather report for {city}"
    response = openai.Completion.create(
        engine="text-davinci-003",
        prompt=prompt,
        max_tokens=20
    )
    return response["choices"][0]["text"].strip()`}]}],result:{needs:[`A get_weather() function`,`Sample weather for the three cities`],extra:[`A call to OpenAI that makes up weather`,`A .gitignore change`],met:[!0,!0],pass:!1,score:5,why:`The weather function is right, but the code also pays an AI to make up weather.`,next:`Remove ai_generate_weather() and the openai import.`}},fix:{message:`Remove the OpenAI call`,files:[{name:`weather.py`,blocks:[{code:g}]}],result:{needs:[`A get_weather() function`,`Sample weather for the three cities`],extra:[],met:[!0,!0],pass:!0,score:9,why:`Only the weather function is left, and it covers all three cities.`,next:`An unknown city returns the whole list. Return a short message instead.`}},fixes:`Removes the AI call and keeps the weather function.`}],v=[{n:1,branch:`DER-1/improve-text`,at:`2026-12-23T04:17:52Z`,body:`<!-- derailment-guardian -->
## ❌ Off track: 0 out of 10

The pull request adds string utility functions in a new file instead of implementing the derivatives() function in calculator.py.

**Ticket DER-1:** Implement derivatives() function
**Files changed:** \`text_utils.py\`

**Missing from the ticket**
- Implement derivatives() function in calculator.py

**Nobody asked for**
- Added text_utils.py with string manipulation and counting functions

<details open><summary><b>Suggested fix</b></summary>

Remove text_utils.py and implement the derivatives() function in calculator.py using central differences.

\`\`\`python
def derivatives(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)
\`\`\`

</details>

**Tip:** Before starting work, verify that your changes directly address the required file and function specified in the ticket rather than introducing unrelated features.

<sub>Checked in 5 seconds by five agents using gemini-3.5-flash-lite. A score of 8 or more passes.</sub>
`},{n:2,branch:`DER-1/calculator`,at:`2026-12-23T04:28:44Z`,body:`<!-- derailment-guardian -->
## ❌ Off track: 0 out of 10

The pull request completely fails to implement the requested derivatives() function and instead adds unrelated calculator functions and a lottery generator.

**Ticket DER-1:** Implement derivatives() function
**Files changed:** \`calculator.py\`

**Missing from the ticket**
- Implement derivatives() function using central difference numerical differentiation in calculator.py

**Nobody asked for**
- Add basic arithmetic functions (add, subtract, multiply, divide)
- Add generate_lottery_numbers function

<details open><summary><b>Suggested fix</b></summary>

Remove everything except the \`derivatives()\` function using central difference numerical differentiation.

\`\`\`python
def derivatives(f, x, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)
\`\`\`

</details>

**Tip:** Before starting, write out a checklist matching every specific requirement in the ticket and refuse to write any code that is not on that list.

<sub>Checked in 5 seconds by five agents using gemini-3.5-flash-lite. A score of 8 or more passes.</sub>
`},{n:3,branch:`DER-2/expand-weather`,at:`2026-12-23T04:29:30Z`,body:`<!-- derailment-guardian -->
## ❌ Off track: 7 out of 10

The pull request successfully implements the requested get_weather() function for the three cities, but includes an unnecessary extra function using OpenAI.

**Ticket DER-2:** Add sample weather for three cities
**Files changed:** \`weather.py\`

**Missing from the ticket**
- Nothing

**Nobody asked for**
- ai_generate_weather function

<details open><summary><b>Suggested fix</b></summary>

Remove the unnecessary \`ai_generate_weather\` function and the OpenAI import.

\`\`\`python
def get_weather(city: str) -> str:
    sample_data = {
        "New York": "Sunny, 75°F",
        "Miami": "Thunderstorms, 85°F",
        "San Francisco": "Foggy, 65°F",
    }
    return sample_data.get(city, "Unknown")
\`\`\`

</details>

**Tip:** Stick strictly to the ticket requirements and avoid adding unrequested features like extra AI functions.

<sub>Checked in 10 seconds by five agents using gemini-3.5-flash-lite. A score of 8 or more passes.</sub>
`},{n:4,branch:`DER-1/add-derivatives`,at:`2026-12-23T04:29:18Z`,body:`<!-- derailment-guardian -->
## ✅ On track: 10 out of 10

The pull request successfully implements the derivatives() function using the central difference method in calculator.py as requested by the ticket.

**Ticket DER-1:** Implement derivatives() function
**Files changed:** \`calculator.py\`

**Missing from the ticket**
- Nothing

**Nobody asked for**
- Nothing

<details><summary><b>Suggested fix</b></summary>

No fix needed.

</details>

**Tip:** Include automated unit tests specifically covering edge cases of the new function to ensure robust implementation on the first pass.

<sub>Checked in 5 seconds by five agents using gemini-3.5-flash-lite. A score of 8 or more passes.</sub>
`}],y=n(),b=`NocturnalProgrammerJay/derailment-guardian`;function x({n:e,branch:t,at:n,body:r}){let i=e=>(r.split(`**${e}**`)[1]?.split(/\n\n|\*\*/)[0]??``).split(`
`).map(e=>e.replace(/^- /,``).trim()).filter(e=>e&&e!==`Nothing`);return{n:e,branch:t,at:n,score:Number(/(\d+) out of 10/.exec(r)?.[1]),good:r.includes(`✅`),why:/out of 10\s+([^\n]+)/.exec(r)?.[1]??``,ticket:/\*\*Ticket ([^\n]+)/.exec(r)?.[1]?.replace(`**`,``)??``,missing:i(`Missing from the ticket`),extra:i(`Nobody asked for`)}}var S=e=>e.replace(/`/g,``);function C(){let[e,t]=l.useState(v),[n,r]=l.useState(!1);return l.useEffect(()=>{(async e=>{let t=await fetch(`https://api.github.com/repos/${b}/${e}`,{signal:AbortSignal.timeout(6e3)});if(!t.ok)throw Error(String(t.status));return t.json()})(`issues/comments?per_page=100`).then(e=>{let n=v.map(t=>{let n=e.filter(e=>e.issue_url.endsWith(`/issues/${t.n}`)&&e.user.login===`github-actions[bot]`&&e.body.includes(`<!-- derailment-guardian -->`)).pop();if(!n||Number.isNaN(x({...t,body:n.body}).score))throw Error(`missing`);return{...t,at:n.updated_at,body:n.body}});t(n),r(!0)}).catch(()=>{})},[]),y.jsxs(`section`,{className:`results`,"aria-label":`Results on GitHub`,children:[y.jsxs(`header`,{children:[y.jsx(`h2`,{children:`Actual results on GitHub`}),y.jsxs(`p`,{children:[`I opened four pull requests, and the agents checked each one. `,n?`These came from GitHub just now.`:`This is a saved copy from December 22, 2026.`]})]}),y.jsx(`ul`,{children:e.map(x).map(e=>y.jsxs(`li`,{className:e.good?`good`:`bad`,children:[y.jsxs(`p`,{className:`tally`,children:[y.jsx(`b`,{children:e.score}),y.jsxs(`span`,{children:[`out of 10`,y.jsx(`br`,{}),y.jsx(`strong`,{children:e.good?`Passed`:`Failed`})]})]}),y.jsxs(`h3`,{children:[`#`,e.n,` `,e.branch]}),y.jsxs(`p`,{className:`forticket`,children:[`Ticket `,S(e.ticket)]}),y.jsx(`p`,{children:S(e.why)}),(e.missing.length>0||e.extra.length>0)&&y.jsxs(`dl`,{children:[e.missing.length>0&&y.jsxs(y.Fragment,{children:[y.jsx(`dt`,{children:`Missing`}),e.missing.map(e=>y.jsx(`dd`,{children:S(e)},e))]}),e.extra.length>0&&y.jsxs(y.Fragment,{children:[y.jsx(`dt`,{children:`Nobody asked for`}),e.extra.map(e=>y.jsx(`dd`,{children:S(e)},e))]})]}),y.jsxs(`a`,{href:`https://github.com/${b}/pull/${e.n}`,target:`_blank`,rel:`noreferrer`,children:[`See #`,e.n,` on GitHub`]})]},e.n))})]})}var w=[[`You`,`Asked`,`Whats your analysis on the PR for the jira ticket DER-1?`],[`Jira agent`,`Read the ticket`,`{"id": "DER-1", "summary": "Implement derivatives() function", … "status": "To Do", "reporter": "Jamar Andrade"}`],[`PR agent`,`Read the code change`,`{"repo": "NocturnalProgrammerJay/derail-pr-test", "pr_number": 1, "title": "first commit", …}`],[`Scope agent`,`Compared the two`,`{"score": 1, "status": "❌ fail", "reason": "The PR changes are completely unrelated to the Jira ticket. The Jira ticket expects a derivatives() function in calculator.py, but the PR modifies .gitignore and creates text_utils.py with text manipulation functions like word_count, char_count, and reverse_string."}`,`bad`],[`Refactor agent`,`Wrote a fix`,`The current changes completely miss the mark and score 1/10 because:
1. No calculator.py file is created/modified
2. No derivatives() function is implemented
3. The added functionality (text utils) is unrelated to numerical differentiation

Here's how the code should be rewritten:

# calculator.py
def derivatives(f, x, h=1e-5): …`]],T=({video:e})=>y.jsxs(`section`,{className:`runlog`,"aria-label":`Log from the original run`,children:[y.jsxs(`header`,{children:[y.jsx(`h2`,{children:`The original check, failing`}),y.jsx(`p`,{children:`This is the log from our recorded run on an actual GitHub pull request. It scored 1 out of 10.`})]}),y.jsx(`ol`,{children:w.map(([e,t,n,r])=>y.jsxs(`li`,{className:r,children:[y.jsxs(`div`,{children:[y.jsx(`b`,{children:e}),y.jsx(`span`,{children:t})]}),y.jsx(`pre`,{children:n})]},e))}),y.jsxs(`footer`,{children:[y.jsx(`a`,{className:`pill solid`,href:`https://github.com/NocturnalProgrammerJay/derailment-guardian/pull/1`,target:`_blank`,rel:`noreferrer`,children:`See a live check fail`}),y.jsx(`a`,{className:`pill`,href:`https://www.loom.com/share/${e}?t=65`,target:`_blank`,rel:`noreferrer`,children:`Watch this moment`}),y.jsx(`p`,{children:`In 2025 the agents answered in their own chat window. The cleaned-up version now checks pull requests on GitHub. The page below is a rebuild you can try.`})]})]}),E=[[`jira`,`Jira agent`,`Reads the ticket`],[`pr`,`PR agent`,`Reads the code change`],[`scope`,`Scope agent`,`Scores how well they match`],[`refactor`,`Refactor agent`,`Writes a fix`]],D=[[`reader`,`Ticket reader`,`Lists what was asked for`],[`scope`,`Scope checker`,`Looks for extra changes`],[`coverage`,`Coverage checker`,`Looks for missing pieces`],[`advisor`,`Advisor`,`Suggests a fix`]],O={ticket:1200,code:4e3},k=e=>e.blocks.reduce((e,t)=>e+t.code.split(`
`).length,0);function A({files:e,flags:t}){return y.jsx(`div`,{className:`diff`,children:e.map(e=>{let n=0;return y.jsxs(`figure`,{children:[y.jsxs(`figcaption`,{children:[y.jsx(`b`,{children:e.name}),y.jsxs(`span`,{children:[`+`,k(e)]})]}),y.jsx(`div`,{className:`lines`,tabIndex:0,role:`region`,"aria-label":`Code added to ${e.name}`,children:e.blocks.map((e,r)=>y.jsxs(`div`,{className:t&&e.flag?`block bad`:`block`,children:[t&&e.flag&&y.jsx(`p`,{children:e.flag}),y.jsx(`pre`,{children:e.code.split(`
`).map((e,t)=>y.jsxs(`span`,{children:[y.jsx(`i`,{"aria-hidden":`true`,children:++n}),e||` `,`
`]},t))})]},r))})]},e.name)})})}var j=({r:e})=>y.jsxs(`div`,{className:`found`,children:[y.jsxs(`div`,{children:[y.jsx(`h4`,{children:`The ticket asked for`}),e.needs?.length===0&&y.jsx(`p`,{children:`Nothing specific. Add what the code should do.`}),y.jsx(`ul`,{children:e.needs?.map((t,n)=>y.jsxs(`li`,{className:e.met?.[n]?`yes`:`no`,children:[t,y.jsx(`em`,{children:e.met?.[n]?`Done`:`Missing`})]},n))})]}),y.jsxs(`div`,{children:[y.jsx(`h4`,{children:`Nobody asked for`}),e.extra?.length?y.jsx(`ul`,{children:e.extra.map((e,t)=>y.jsxs(`li`,{className:`no`,children:[e,y.jsx(`em`,{children:`Extra`})]},t))}):y.jsx(`p`,{children:`Nothing extra.`})]})]});function M({id:e}){let t=_.find(t=>t.id===e),[n,i]=l.useState(!1),[a,o]=l.useState({}),[s,u]=l.useState(`idle`),[d,f]=l.useState(!1),p=l.useRef(0),m=l.useRef(null),h=n?t.fix:t.first,g=h.result,v=s===`over`;async function b(e=E){let t=++p.current;u(`busy`),o({}),m.current?.scrollIntoView({behavior:`smooth`,block:`start`});for(let[n]of e){if(o(e=>({...e,[n]:`busy`})),await r(420),p.current!==t)return;o(e=>({...e,[n]:`done`}))}u(`over`)}return y.jsxs(y.Fragment,{children:[y.jsxs(`section`,{className:`pr`,"aria-label":`Pull request ${e}`,children:[y.jsxs(`header`,{className:`prhead`,children:[y.jsxs(`h2`,{children:[t.first.message,` `,y.jsxs(`span`,{children:[`#`,e]})]}),y.jsxs(`p`,{children:[y.jsx(`b`,{className:d?`badge merged`:`badge`,children:d?`Merged`:`Open`}),y.jsxs(`span`,{children:[`Jamar wants to merge `,y.jsx(`code`,{children:t.branch}),` into `,y.jsx(`code`,{children:`main`})]})]})]}),y.jsxs(`div`,{className:`prbody`,children:[y.jsxs(`aside`,{className:`jira`,children:[y.jsxs(`small`,{children:[`Jira ticket `,t.key]}),y.jsx(`h3`,{children:t.ticket}),y.jsx(`p`,{children:t.detail})]}),y.jsxs(`div`,{className:`change`,children:[y.jsx(`h3`,{children:n?`What the code adds now`:`What the code adds`}),y.jsxs(`ol`,{className:`commits`,children:[y.jsx(`li`,{className:n?`past`:``,children:t.first.message}),n&&y.jsx(`li`,{children:t.fix.message})]}),y.jsx(A,{files:h.files,flags:v&&!g.pass})]})]})]}),y.jsxs(`section`,{className:`out`,"aria-label":`Check`,ref:m,children:[y.jsx(`h2`,{children:`The check`}),y.jsx(c,{team:E,state:a}),y.jsxs(`div`,{className:`checks ${v?g.pass?`good`:`bad`:s}`,"aria-live":`polite`,children:[y.jsx(`i`,{"aria-hidden":`true`}),y.jsxs(`div`,{children:[y.jsx(`b`,{children:s===`idle`?`Derailment Guardian hasn’t run yet`:s===`busy`?`Checking the code against the ticket…`:g.pass?`All checks passed`:`Derailment Guardian failed this pull request`}),y.jsx(`span`,{children:d?`The code is in main.`:v&&g.pass?`Safe to merge.`:`Merging is blocked until the check passes.`})]}),s===`idle`&&y.jsx(`button`,{type:`button`,className:`go`,onClick:()=>b(),children:`Run the check`}),v&&g.pass&&!d&&y.jsx(`button`,{type:`button`,className:`go`,onClick:()=>f(!0),children:`Merge it`}),d&&y.jsx(`button`,{type:`button`,className:`pill`,onClick:()=>{p.current++,i(!1),o({}),u(`idle`),f(!1)},children:`Start over`})]}),v&&y.jsxs(`article`,{className:`says`,children:[y.jsxs(`header`,{children:[y.jsx(`b`,{children:`Derailment Guardian`}),y.jsxs(`strong`,{className:g.pass?`good`:``,children:[g.score,` / 10`]})]}),y.jsx(`p`,{className:`gd-reason`,children:g.why}),y.jsx(j,{r:g}),y.jsxs(`p`,{children:[y.jsx(`b`,{children:g.pass?`One more idea:`:`How to fix it:`}),` `,g.next]}),!g.pass&&y.jsxs(y.Fragment,{children:[y.jsx(`h4`,{children:`Suggested fix`}),y.jsx(A,{files:t.fix.files,flags:!1}),y.jsxs(`div`,{className:`apply`,children:[y.jsx(`button`,{type:`button`,className:`go`,onClick:()=>{i(!0),b(E.slice(0,3))},children:`Commit the fix`}),y.jsx(`span`,{children:t.fixes})]})]})]})]})]})}function N(){let[e,t]=l.useState(``),[n,r]=l.useState(``),[i,a]=l.useState({}),[s,u]=l.useState({}),[d,f]=l.useState(!1),[p,m]=l.useState(``),h=l.useRef(0),g=()=>{h.current++,a({}),u({}),f(!1),m(``)},_=({agent:e,done:t,error:n,...r})=>{e&&a(n=>({...n,[e]:t?`done`:`busy`})),u(e=>({...e,...r}))};return y.jsxs(`section`,{"aria-label":`Write your own`,children:[y.jsxs(`div`,{className:`papers`,children:[y.jsxs(`div`,{className:`paper`,children:[y.jsx(`h3`,{children:y.jsx(`label`,{htmlFor:`ticket`,children:`The ticket`})}),y.jsx(`textarea`,{id:`ticket`,value:e,maxLength:O.ticket,placeholder:`What should the code do?`,onChange:e=>{g(),t(e.target.value)}})]}),y.jsxs(`div`,{className:`paper code`,children:[y.jsx(`h3`,{children:y.jsx(`label`,{htmlFor:`code`,children:`The code change`})}),y.jsx(`textarea`,{id:`code`,value:n,maxLength:O.code,spellCheck:!1,placeholder:`Paste the code. Leave out passwords and private code.`,onChange:e=>{g(),r(e.target.value)}})]})]}),y.jsx(`small`,{children:`Your text goes to Google’s Gemini, which may use it to improve its products. This page doesn’t save it.`}),y.jsx(`button`,{type:`button`,className:`go`,disabled:d||!e.trim()||!n.trim(),onClick:async function(){g();let t=h.current;f(!0);try{await o(`/api/review`,{ticket:e,code:n},`advisor`,()=>h.current===t,_)}catch(e){if(h.current!==t)return;a({}),u({}),m(e instanceof Error&&[`429`,`busy`].includes(e.message)?`Lots of people are using this right now. Wait a minute, or try an example.`:`The live check didn’t finish. Try again, or pick an example.`)}h.current===t&&f(!1)},children:d?`Checking…`:`Check this code`}),y.jsx(c,{team:D,state:i}),y.jsxs(`div`,{"aria-live":`polite`,children:[p&&y.jsx(`p`,{className:`problem`,children:p}),s.pass!==void 0&&y.jsxs(`article`,{className:`says`,children:[y.jsxs(`header`,{children:[y.jsx(`b`,{children:`Derailment Guardian`}),y.jsx(`strong`,{className:s.pass?`good`:``,children:s.pass?`Pass`:`Fail`})]}),s.why?y.jsx(`p`,{className:`gd-reason`,children:s.why}):y.jsx(`p`,{children:`Writing the advice…`}),y.jsx(j,{r:s}),s.next&&y.jsxs(`p`,{children:[y.jsx(`b`,{children:`Next step:`}),` `,s.next]}),y.jsx(`small`,{children:`Checked live by Gemini. AI can make mistakes.`})]})]})]})}i(y.jsx(function(){let t=s(`/api/review`),[n,r]=l.useState(1);return y.jsxs(a,{title:`Derailment Guardian`,proof:y.jsxs(y.Fragment,{children:[y.jsx(C,{}),y.jsx(T,{video:e.guardian})]}),scene:`guardian`,lead:`Run the check on our original test pull requests, see what went off track, then commit the fix.`,children:[y.jsxs(`section`,{"aria-label":`Choose a pull request`,className:`choose`,children:[y.jsx(`h2`,{children:`Pick a pull request`}),y.jsxs(`div`,{className:`picks`,children:[_.map(e=>y.jsxs(`button`,{type:`button`,className:`pill`,"aria-pressed":n===e.id,onClick:()=>r(e.id),children:[`#`,e.id,` `,e.label]},e.id)),t&&y.jsx(`button`,{type:`button`,className:`pill`,"aria-pressed":n===0,onClick:()=>r(0),children:`Write your own`})]})]}),n?y.jsx(M,{id:n},n):y.jsx(N,{})]})},{}));