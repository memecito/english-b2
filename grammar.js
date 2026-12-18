// Ejercicios de gramática, por tema (mismo formato que ingles-ari: frase
// con hueco "___" + respuesta(s)). El id de cada item tiene que ser
// estable (se usa como clave del sistema Leitner) — no reordenar ni
// borrar ids ya usados, solo añadir nuevos al final.
// Formato tipo Use of English Part 2 (open cloze): una palabra por hueco.
// Contextos de trabajo/tecnología/espacio a propósito (sirven para el
// examen y para las clases de inglés de la empresa).
// Las respuestas se comparan SIN quitar "to"/"the" iniciales (ver norm()
// en index.html) — si una respuesta los lleva, escribirlos en answers.
const GRAMMAR = {
  "relative-clauses": {
    title: "Relative clauses",
    emoji: "🔗",
    topicId: "relative-clauses",
    items: [
      // who / which / that — defining
      { id: "rel1", text: "The engineer ___ fixed the outage works in our Madrid office.", answers: ["who", "that"] },
      { id: "rel2", text: "The server ___ crashed last night has already been replaced.", answers: ["which", "that"] },
      { id: "rel3", text: "The company ___ I work for has offices in five countries.", answers: ["that", "which"] },
      { id: "rel4", text: "The planet ___ they discovered last year might have liquid water.", answers: ["that", "which"] },
      // non-defining: never "that"
      { id: "rel5", text: "Our CTO, ___ joined the company in 2019, is giving the keynote.", answers: ["who"] },
      { id: "rel6", text: "The new VPN, ___ took months to configure, is finally working.", answers: ["which"] },
      { id: "rel7", text: "Mars, ___ is often called the Red Planet, is smaller than Earth.", answers: ["which"] },
      { id: "rel8", text: "The team leader, ___ I spoke to yesterday, agreed to extend the deadline.", answers: ["who", "whom"] },
      // "which" = the whole previous clause (error diagnosticado)
      { id: "rel9", text: "The meeting ran two hours over, ___ meant I missed my train.", answers: ["which"] },
      { id: "rel10", text: "The client approved the budget, ___ made the whole team very happy.", answers: ["which"] },
      { id: "rel11", text: "The deployment failed three times, ___ is why we rolled back.", answers: ["which"] },
      { id: "rel12", text: "He passed the B2 exam on his first attempt, ___ surprised nobody.", answers: ["which"] },
      { id: "rel13", text: "The ticket was closed without a fix, ___ really annoyed the users.", answers: ["which"] },
      // whose
      { id: "rel14", text: "That's the colleague ___ laptop was stolen at the conference.", answers: ["whose"] },
      { id: "rel15", text: "The astronaut, ___ mission lasted a whole year, wrote a book about it.", answers: ["whose"] },
      { id: "rel16", text: "We chose the API ___ documentation was the clearest.", answers: ["whose"] },
      // where / when / why
      { id: "rel17", text: "This is the data centre ___ all our backups are stored.", answers: ["where"] },
      { id: "rel18", text: "The office ___ I had my first job has been turned into flats.", answers: ["where"] },
      { id: "rel19", text: "2019 was the year ___ I started working in DevOps.", answers: ["when", "that"] },
      { id: "rel20", text: "Nobody explained the reason ___ the release was delayed.", answers: ["why", "that"] },
      // what = the thing that
      { id: "rel21", text: "___ I need right now is a clear deadline.", answers: ["what"] },
      { id: "rel22", text: "I don't understand ___ the client is asking for.", answers: ["what"] },
      // formal: preposition + whom/which, quantifier + of whom/which
      { id: "rel23", text: "The person to ___ you should send the report is Ms Patel.", answers: ["whom"] },
      { id: "rel24", text: "There were twelve candidates, most of ___ had cloud experience.", answers: ["whom"] },
      { id: "rel25", text: "We tested three tools, none of ___ worked offline.", answers: ["which"] },
      { id: "rel26", text: "This is the framework on ___ the whole platform is built.", answers: ["which"] },
      // alineado con la clase del trabajo: definiciones, relative adverbs, identificar, non-defining
      { id: "rel27", text: "A load balancer is a device ___ distributes traffic between servers.", answers: ["that", "which"] },
      { id: "rel28", text: "A stakeholder is a person ___ has an interest in a project.", answers: ["who", "that"] },
      { id: "rel29", text: "I clearly remember the day ___ our startup got its first client.", answers: ["when", "that"] },
      { id: "rel30", text: "This is the room ___ the daily stand-up takes place.", answers: ["where"] },
      { id: "rel31", text: "My manager is the woman ___ is sitting next to the window.", answers: ["who", "that"] },
      { id: "rel32", text: "Ms García, ___ I met at the kick-off, is head of Procurement.", answers: ["who", "whom"] },
      { id: "rel33", text: "The cloud budget, ___ is quite limited, will be reviewed in January.", answers: ["which"] },
      { id: "rel34", text: "Do you know the startup ___ founder used to work at NASA?", answers: ["whose"] },
      // practice test 2026-12-04 (Part 2): "of which", "those who", spot the main verb
      { id: "rel35", text: "We have three data centres, the largest of ___ is in Frankfurt.", answers: ["which"] },
      { id: "rel36", text: "The team tested five tools, ___ of which worked with our VPN. (ninguna)", answers: ["none"] },
      { id: "rel37", text: "For those ___ prefer the terminal, there is also a CLI version.", answers: ["who"] },
      { id: "rel38", text: "Kubernetes, an open-source platform created at Google, ___ become the standard for containers. (⚠️ falta el verbo principal)", answers: ["has"] },
      { id: "rel39", text: "Our CTO, a former NASA engineer, ___ joined the company last year and now leads the cloud team. (⚠️ ¿hay ya verbo principal?)", answers: ["who"] }
    ]
  },
  "present-perfect": {
    title: "Present perfect vs past simple",
    emoji: "⏳",
    topicId: "present-perfect",
    items: [
      // tiempo terminado vs conectado con el presente
      { id: "pp1", text: "I ___ (work) here since 2020.", answers: ["have worked", "have been working"] },
      { id: "pp2", text: "We ___ (migrate) the database last weekend.", answers: ["migrated"] },
      { id: "pp3", text: "She ___ (be) our team lead for three years, and she's great.", answers: ["has been"] },
      { id: "pp4", text: "I ___ (start) this job two years ago.", answers: ["started"] },
      { id: "pp5", text: "The server ___ (crash) three times this week — and it's only Wednesday.", answers: ["has crashed"] },
      { id: "pp6", text: "The server ___ (crash) three times last week.", answers: ["crashed"] },
      { id: "pp7", text: "Humans first ___ (land) on the Moon in 1969.", answers: ["landed"] },
      { id: "pp8", text: "Have you ever ___ (use) Terraform in production?", answers: ["used"] },
      { id: "pp9", text: "This is the first time I ___ (give) a presentation in English.", answers: ["have given"] },
      { id: "pp10", text: "It's two years since I last ___ (see) her.", answers: ["saw"] },
      { id: "pp11", text: "I ___ (not see) her for two years.", answers: ["haven't seen", "have not seen"] },
      { id: "pp12", text: "The release is late because we ___ (not finish) the tests yet.", answers: ["haven't finished", "have not finished"] },
      { id: "pp13", text: "I'm exhausted — I ___ (debug) this code all morning.", answers: ["have been debugging"] },
      // for / since / ago
      { id: "pp14", text: "I've lived in Madrid ___ 2015.", answers: ["since"] },
      { id: "pp15", text: "I've lived in Madrid ___ eleven years.", answers: ["for"] },
      { id: "pp16", text: "She left the company three months ___.", answers: ["ago"] },
      { id: "pp17", text: "How long ___ you known your manager?", answers: ["have"] },
      // been / gone
      { id: "pp18", text: "Where's Ana? — She's ___ to the client's office. She'll be back at five.", answers: ["gone"] },
      { id: "pp19", text: "I've ___ to Houston twice, but I've never seen a rocket launch.", answers: ["been"] },
      // just / already / yet
      { id: "pp20", text: "Don't send the invoice — I've ___ sent it.", answers: ["already"] },
      { id: "pp21", text: "Has the client replied ___?", answers: ["yet"] },
      { id: "pp22", text: "I've ___ finished the report, literally two minutes ago.", answers: ["just"] }
    ]
  },
  "verb-patterns": {
    title: "Verb patterns: -ing vs to + infinitive",
    emoji: "🔀",
    topicId: "verb-patterns",
    items: [
      // recommend + -ing (error fosilizado: varias frases a propósito)
      { id: "vp1", text: "I'd recommend ___ (use) a password manager.", answers: ["using"] },
      { id: "vp2", text: "Our consultant recommended ___ (move) the servers to the cloud.", answers: ["moving"] },
      { id: "vp3", text: "I really recommend ___ (read) the documentation first.", answers: ["reading"] },
      // verb + -ing
      { id: "vp4", text: "She suggested ___ (postpone) the meeting until Monday.", answers: ["postponing"] },
      { id: "vp5", text: "You should avoid ___ (deploy) on Fridays.", answers: ["deploying"] },
      { id: "vp6", text: "Have you finished ___ (write) the report?", answers: ["writing"] },
      { id: "vp7", text: "Would you mind ___ (share) your screen?", answers: ["sharing"] },
      { id: "vp8", text: "We're considering ___ (hire) another DevOps engineer.", answers: ["hiring"] },
      { id: "vp9", text: "The engineers kept ___ (try) until the rocket engine finally fired.", answers: ["trying"] },
      // verb + to + infinitive
      { id: "vp10", text: "We decided ___ (migrate) to Kubernetes.", answers: ["to migrate"] },
      { id: "vp11", text: "They refused ___ (sign) the contract.", answers: ["to sign"] },
      { id: "vp12", text: "I can't afford ___ (lose) this client.", answers: ["to lose"] },
      { id: "vp13", text: "We managed ___ (fix) the bug before the demo.", answers: ["to fix"] },
      { id: "vp14", text: "The vendor promised ___ (deliver) the patch this week.", answers: ["to deliver"] },
      // remember / stop
      { id: "vp15", text: "Remember ___ (lock) your laptop before you leave your desk.", answers: ["to lock"] },
      { id: "vp16", text: "I remember ___ (install) this version, but now it's gone.", answers: ["installing"] },
      { id: "vp17", text: "He stopped ___ (smoke) last year and feels much better.", answers: ["smoking"] },
      { id: "vp18", text: "On the way to the office, I stopped ___ (buy) a coffee.", answers: ["to buy"] },
      // preposición + -ing (incluido "to" preposición)
      { id: "vp19", text: "I look forward to ___ (hear) from you.", answers: ["hearing"] },
      { id: "vp20", text: "I'm used to ___ (work) remotely — I've done it for years.", answers: ["working"] },
      { id: "vp21", text: "She's thinking about ___ (take) the B2 exam in December.", answers: ["taking"] },
      { id: "vp22", text: "Never push to production without ___ (test) first.", answers: ["testing"] },
      // ampliación Learnlight: forget / regret / try, verbo + objeto + to, get used to
      { id: "vp23", text: "I'll never forget ___ (see) my first rocket launch live.", answers: ["seeing"] },
      { id: "vp24", text: "I forgot ___ (send) the invoice — I'll do it right now.", answers: ["to send"] },
      { id: "vp25", text: "We regret ___ (inform) you that the event has been cancelled.", answers: ["to inform"] },
      { id: "vp26", text: "I regret ___ (not / learn) English when I was younger.", answers: ["not learning"] },
      { id: "vp27", text: "Try ___ (restart) the router — that usually fixes it.", answers: ["restarting"] },
      { id: "vp28", text: "I tried ___ (open) the file, but it was corrupted.", answers: ["to open"] },
      { id: "vp29", text: "Our manager encouraged us ___ (take) the B2 exam this year.", answers: ["to take"] },
      { id: "vp30", text: "IT warned us ___ (not / click) on suspicious links.", answers: ["not to click"] },
      { id: "vp31", text: "The consultant persuaded the CEO ___ (invest) more in security.", answers: ["to invest"] },
      { id: "vp32", text: "It took me months to get used to ___ (wake) up at 6 a.m.", answers: ["waking"] },
      { id: "vp33", text: "I prefer ___ (work) on hard problems in the morning.", answers: ["working", "to work"] }
    ]
  },
  "word-classes": {
    title: "Word classes: noun, adjective or adverb?",
    emoji: "🔤",
    topicId: "word-classes",
    items: [
      // ¿qué tipo de palabra es? (respuesta en inglés o en español)
      { id: "wc1", text: "It's a WORTHWHILE course. → WORTHWHILE is a(n) ___ (noun / verb / adjective / adverb)", answers: ["adjective", "adjetivo"] },
      { id: "wc2", text: "It's a WASTE of time. → WASTE is a(n) ___ (noun / verb / adjective / adverb)", answers: ["noun", "sustantivo"] },
      { id: "wc3", text: "Don't WASTE time on that ticket. → WASTE is a(n) ___ (noun / verb / adjective / adverb)", answers: ["verb", "verbo"] },
      { id: "wc4", text: "She checked the logs CAREFULLY. → CAREFULLY is a(n) ___ (noun / verb / adjective / adverb)", answers: ["adverb", "adverbio"] },
      { id: "wc5", text: "We need a DAILY backup. → DAILY is a(n) ___ (noun / verb / adjective / adverb) ⚠️ -ly", answers: ["adjective", "adjetivo"] },
      { id: "wc6", text: "Our new colleague is very FRIENDLY. → FRIENDLY is a(n) ___ (noun / verb / adjective / adverb)", answers: ["adjective", "adjetivo"] },
      { id: "wc7", text: "There's no POINT in waiting. → POINT is a(n) ___ (noun / verb / adjective / adverb)", answers: ["noun", "sustantivo"] },
      { id: "wc8", text: "UNFORTUNATELY, the server crashed again. → UNFORTUNATELY is a(n) ___ (noun / verb / adjective / adverb)", answers: ["adverb", "adverbio"] },
      { id: "wc9", text: "The deploy was SUCCESSFUL. → SUCCESSFUL is a(n) ___ (noun / verb / adjective / adverb)", answers: ["adjective", "adjetivo"] },
      { id: "wc10", text: "His SUCCESS surprised everyone. → SUCCESS is a(n) ___ (noun / verb / adjective / adverb)", answers: ["noun", "sustantivo"] },
      { id: "wc11", text: "I hardly ever USE the GUI. → USE is a(n) ___ (noun / verb / adjective / adverb)", answers: ["verb", "verbo"] },
      { id: "wc12", text: "The demo went WELL. → WELL is a(n) ___ (noun / verb / adjective / adverb)", answers: ["adverb", "adverbio"] },
      // elegir la forma correcta
      { id: "wc13", text: "It's ___ arguing with him. (point / pointless)", answers: ["pointless"] },
      { id: "wc14", text: "There's no ___ arguing with him. (point / pointless)", answers: ["point"] },
      { id: "wc15", text: "This monitoring tool is really ___. (use / useful)", answers: ["useful"] },
      { id: "wc16", text: "It's no ___ calling him — he's on holiday. (use / useful)", answers: ["use"] },
      { id: "wc17", text: "The new intern works very ___. (good / well)", answers: ["well"] },
      { id: "wc18", text: "Your idea sounds ___. (good / well) ⚠️ sound + ?", answers: ["good"] },
      { id: "wc19", text: "The exam was ___. (easy / easily)", answers: ["easy"] },
      { id: "wc20", text: "I passed the exam ___. (easy / easily)", answers: ["easily"] },
      { id: "wc21", text: "We have two ___ problems in production. (important / importants)", answers: ["important"] },
      { id: "wc22", text: "The migration was ___ planned. (careful / carefully)", answers: ["carefully"] },
      { id: "wc23", text: "It was an ___ difficult decision. (extreme / extremely)", answers: ["extremely"] },
      { id: "wc24", text: "She works really ___ — she never stops. (hard / hardly)", answers: ["hard"] },
      { id: "wc25", text: "I've ___ slept this week because of the release. (hard / hardly) (casi no)", answers: ["hardly"] },
      { id: "wc26", text: "The documentation is ___ written. (bad / badly)", answers: ["badly"] },
      { id: "wc27", text: "I feel ___ about the delay. (bad / badly)", answers: ["bad"] },
      { id: "wc28", text: "Contributing to open source is a ___ experience. (worth / worthwhile)", answers: ["worthwhile"] },
      // familias de palabras (mini Part 3)
      { id: "wc29", text: "The new feature was a big ___. (SUCCEED)", answers: ["success"] },
      { id: "wc30", text: "The launch was very ___. (SUCCEED)", answers: ["successful"] },
      { id: "wc31", text: "We ___ migrated the database last night. (SUCCEED)", answers: ["successfully"] },
      { id: "wc32", text: "Writing tests that nobody runs is completely ___. (POINT)", answers: ["pointless"] }
    ]
  },
  "word-formation": {
    title: "Word formation (Part 3)",
    emoji: "🧩",
    topicId: "word-formation",
    items: [
      // verbo -> sustantivo (punto débil)
      { id: "wf1", text: "The ___ of the new CRM took three months. (IMPLEMENT)", answers: ["implementation"] },
      { id: "wf2", text: "The ___ of the new servers was delayed by customs. (ARRIVE)", answers: ["arrival"] },
      { id: "wf3", text: "She made the ___ to leave the project. (DECIDE)", answers: ["decision"] },
      { id: "wf4", text: "The launch was delayed, which was a big ___ for the team. (DISAPPOINT)", answers: ["disappointment"] },
      { id: "wf5", text: "The ___ of the space station was a huge international effort. (CONSTRUCT)", answers: ["construction"] },
      { id: "wf6", text: "Write a short ___ of the problem in the ticket. (DESCRIBE)", answers: ["description"] },
      { id: "wf7", text: "After months of ___, we finally signed the contract. (NEGOTIATE)", answers: ["negotiations", "negotiation"] },
      { id: "wf8", text: "Over two million ___ came to the space museum last year. (VISIT)", answers: ["visitors"] },
      // adjetivo -> sustantivo
      { id: "wf9", text: "Security is everyone's ___. (RESPONSIBLE)", answers: ["responsibility"] },
      { id: "wf10", text: "His ___ to learn new tools impressed the interviewers. (WILLING)", answers: ["willingness"] },
      { id: "wf11", text: "Debugging legacy code requires a lot of ___. (PATIENT)", answers: ["patience"] },
      // -> adjetivo
      { id: "wf12", text: "The update was completely ___ — nothing changed after installing it. (USE)", answers: ["useless"] },
      { id: "wf13", text: "Changing the config by hand is ___ — use Terraform instead. (RISK)", answers: ["risky"] },
      { id: "wf14", text: "The new process is much more ___ than the old one. (EFFECT)", answers: ["effective"] },
      // -> adverbio
      { id: "wf15", text: "Please read the instructions ___. (CARE)", answers: ["carefully"] },
      { id: "wf16", text: "Storing passwords in plain text is ___ dangerous. (EXTREME)", answers: ["extremely"] },
      { id: "wf17", text: "The dashboard ___ refreshes every five minutes. (AUTOMATIC)", answers: ["automatically"] },
      { id: "wf18", text: "The rocket travelled ___ fast. (INCREDIBLE)", answers: ["incredibly"] },
      { id: "wf19", text: "The job interview was ___ relaxed. (SURPRISE)", answers: ["surprisingly"] },
      { id: "wf20", text: "We back up the database ___. (REGULAR)", answers: ["regularly"] },
      // prefijos negativos (y dobles cambios)
      { id: "wf21", text: "It's ___ to access production without the VPN. (POSSIBLE)", answers: ["impossible"] },
      { id: "wf22", text: "Sharing credentials on Slack is totally ___. (RESPONSIBLE)", answers: ["irresponsible"] },
      { id: "wf23", text: "Installing pirated software on a work laptop is ___. (LEGAL)", answers: ["illegal"] },
      { id: "wf24", text: "The website will be ___ during the maintenance window. (AVAILABLE)", answers: ["unavailable"] },
      { id: "wf25", text: "The server went down ___, in the middle of the demo. (EXPECT)", answers: ["unexpectedly"] },
      // practice test 2026-12-04 (Part 3): word class from the words around the gap
      { id: "wf26", text: "These new cancer ___ were designed with the help of AI. (TREAT)", answers: ["treatments"] },
      { id: "wf27", text: "The benefits of automation are ___: fewer errors, faster deploys and less stress. (NUMBER)", answers: ["numerous"] },
      { id: "wf28", text: "Sitting at a desk all day is bad for your blood ___. (CIRCULATE)", answers: ["circulation"] },
      { id: "wf29", text: "The ___ of remote work has grown enormously since 2020. (POPULAR)", answers: ["popularity"] },
      { id: "wf30", text: "There is a ___ that the launch will be delayed until spring. (POSSIBLE)", answers: ["possibility"] },
      { id: "wf31", text: "One click on a phishing link can cause a malware ___. (INFECT)", answers: ["infection"] },
      { id: "wf32", text: "The bug affects very few users: the headlines ___ the problem. (ESTIMATE)", answers: ["overestimate", "overestimated"] },
      { id: "wf33", text: "The migration took twice as long as planned: we ___ how complex it was. (ESTIMATE) ⚠️ ✗ sub-", answers: ["underestimated"] },
      { id: "wf34", text: "Eating at your desk is quite ___ if you never clean your keyboard. (HYGIENE)", answers: ["unhygienic"] },
      { id: "wf35", text: "The new robot can work in ___ conditions, such as deep space. (EXTREME → adjetivo, ¡ya es adjetivo!)", answers: ["extreme"] }
    ]
  },
  "unreal-past": {
    title: "Unreal past: wish, if only, would rather",
    emoji: "🌀",
    topicId: "unreal-past",
    items: [
      // wish + past perfect (arrepentimiento)
      { id: "up1", text: "I wish I ___ (study) harder for the exam.", answers: ["had studied"] },
      { id: "up2", text: "If only we ___ (not deploy) on Friday!", answers: ["hadn't deployed", "had not deployed"] },
      { id: "up3", text: "I wish I ___ (not accept) that job offer — the project was a disaster.", answers: ["hadn't accepted", "had not accepted"] },
      { id: "up4", text: "I wish you ___ (tell) me about the change yesterday.", answers: ["had told"] },
      // wish + past simple (presente)
      { id: "up5", text: "I wish I ___ (speak) better English in meetings.", answers: ["spoke", "could speak"] },
      { id: "up6", text: "I wish I ___ (be) on the first mission to Mars.", answers: ["were", "was"] },
      { id: "up7", text: "If only I ___ (have) more time to prepare.", answers: ["had"] },
      { id: "up8", text: "I wish I ___ (can) come to the launch, but I'm on call.", answers: ["could"] },
      // wish + would
      { id: "up9", text: "I wish my colleague ___ (stop) interrupting me.", answers: ["would stop"] },
      { id: "up10", text: "I wish it ___ (stop) raining.", answers: ["would stop"] },
      // it's time / would rather / as if
      { id: "up11", text: "It's time we ___ (update) this legacy system.", answers: ["updated"] },
      { id: "up12", text: "It's high time the company ___ (invest) in security.", answers: ["invested"] },
      { id: "up13", text: "I'd rather you ___ (not share) the password on Slack.", answers: ["didn't share", "did not share"] },
      { id: "up14", text: "I'd rather ___ (work) from home tomorrow.", answers: ["work"] },
      { id: "up15", text: "He talks as if he ___ (invent) the internet.", answers: ["had invented", "invented"] },
      { id: "up16", text: "She looked as if she ___ (see) a ghost.", answers: ["had seen"] },
      // conexión con el 3er condicional
      { id: "up17", text: "If I ___ (know) about the outage, I would have called you.", answers: ["had known"] }
    ]
  },
  "conditionals": {
    title: "Conditionals + unless, in case, if vs because",
    emoji: "🔮",
    topicId: "conditionals",
    items: [
      // zero / first (nunca will en la cláusula if)
      { id: "cd1", text: "If the build ___ (fail), the pipeline stops automatically.", answers: ["fails"] },
      { id: "cd2", text: "If the client ___ (approve) the budget tomorrow, we'll start on Monday.", answers: ["approves"] },
      { id: "cd3", text: "If we don't fix this bug, the users ___ (complain).", answers: ["will complain"] },
      { id: "cd4", text: "I'll call you as soon as the deployment ___ (finish).", answers: ["finishes"] },
      { id: "cd5", text: "If the rocket ___ (launch) on time tomorrow, it will reach the station on Friday.", answers: ["launches"] },
      // second
      { id: "cd6", text: "If I ___ (have) more time, I would learn Rust.", answers: ["had"] },
      { id: "cd7", text: "If I were you, I ___ (ask) for a pay rise.", answers: ["would ask"] },
      { id: "cd8", text: "If humans ___ (live) on Mars, they would need artificial gravity.", answers: ["lived"] },
      { id: "cd9", text: "If I ___ (be) the CTO, I'd ban deployments on Fridays.", answers: ["were", "was"] },
      { id: "cd10", text: "What ___ you do if you lost your job tomorrow?", answers: ["would"] },
      // third
      { id: "cd11", text: "If we ___ (test) the update, we wouldn't have lost the data.", answers: ["had tested"] },
      { id: "cd12", text: "If you had told me about the outage, I ___ (come) in earlier.", answers: ["would have come"] },
      { id: "cd13", text: "The mission ___ (not fail) if the engineers had checked the units.", answers: ["wouldn't have failed", "would not have failed"] },
      // mixed
      { id: "cd14", text: "If I had accepted that job in London, I ___ (live) there now.", answers: ["would be living", "would live"] },
      { id: "cd15", text: "If she ___ (study) harder last year, she would have her B2 certificate now.", answers: ["had studied"] },
      { id: "cd16", text: "If I ___ (not be) so bad at maths, I would have studied engineering.", answers: ["weren't", "were not", "wasn't", "was not"] },
      // unless / as long as / provided / in case
      { id: "cd17", text: "We won't meet the deadline ___ we get more people on the team.", answers: ["unless"] },
      { id: "cd18", text: "You can work from home as ___ as you attend the Monday meeting.", answers: ["long"] },
      { id: "cd19", text: "Take your laptop charger in ___ the meeting runs late.", answers: ["case"] },
      { id: "cd20", text: "You can use the test server, ___ that you don't change the config.", answers: ["provided", "providing"] },
      // if vs because (error diagnosticado)
      { id: "cd21", text: "I'm learning English ___ my company needs it for international clients.", answers: ["because"] },
      { id: "cd22", text: "I'll join the call ___ I finish my other meeting in time.", answers: ["if"] },
      { id: "cd23", text: "She got the job ___ she speaks three languages fluently.", answers: ["because"] },
      { id: "cd24", text: "We'll cancel the launch ___ the weather is bad on Thursday.", answers: ["if"] },
      // ampliación Learnlight: on condition that, so long as, whether
      { id: "cd25", text: "You can use the client data on ___ that it stays anonymous.", answers: ["condition"] },
      { id: "cd26", text: "So ___ as the tests pass, we can deploy tonight.", answers: ["long"] },
      { id: "cd27", text: "Please let me know ___ or not you can attend the workshop.", answers: ["whether"] }
    ]
  },
  "passive": {
    title: "Passive voice + causative",
    emoji: "🔄",
    topicId: "passive",
    items: [
      // pasiva en distintos tiempos
      { id: "ps1", text: "English ___ (speak) in all our international meetings.", answers: ["is spoken"] },
      { id: "ps2", text: "The server ___ (restart) at 3 a.m. last night.", answers: ["was restarted"] },
      { id: "ps3", text: "The new office ___ (build) at the moment, so we're working from home.", answers: ["is being built"] },
      { id: "ps4", text: "All the passwords ___ (change) since the security incident.", answers: ["have been changed"] },
      { id: "ps5", text: "The final report ___ (send) to the client tomorrow.", answers: ["will be sent"] },
      { id: "ps6", text: "By the time I logged in, the ticket ___ (close).", answers: ["had been closed"] },
      { id: "ps7", text: "The tests ___ (run) when the power went off.", answers: ["were being run"] },
      { id: "ps8", text: "The first human ___ (send) into space in 1961.", answers: ["was sent"] },
      { id: "ps9", text: "The meeting ___ (cancel) because the CEO was ill.", answers: ["was cancelled", "was canceled"] },
      { id: "ps10", text: "I ___ (give) access to the production cluster yesterday.", answers: ["was given"] },
      // modales
      { id: "ps11", text: "This bug should ___ (fix) before the release.", answers: ["be fixed"] },
      { id: "ps12", text: "The contract must ___ (sign) by Friday.", answers: ["be signed"] },
      { id: "ps13", text: "The release should ___ (test) more carefully — now we have a bug in production.", answers: ["have been tested"] },
      // by / intransitivos / -ing / need
      { id: "ps14", text: "The data centre was designed ___ a team of Danish engineers.", answers: ["by"] },
      { id: "ps15", text: "The accident ___ (happen) during the night shift.", answers: ["happened"] },
      { id: "ps16", text: "I hate ___ (interrupt) when I'm explaining something.", answers: ["being interrupted"] },
      { id: "ps17", text: "This documentation is out of date. It needs ___ (update).", answers: ["to be updated", "updating"] },
      // reporting passive (se dice que...)
      { id: "ps18", text: "It ___ (say) that the company is going to be sold.", answers: ["is said"] },
      { id: "ps19", text: "The CEO is believed ___ (resign) last week.", answers: ["to have resigned"] },
      { id: "ps20", text: "Mars is thought ___ (have) water under its surface.", answers: ["to have"] },
      { id: "ps21", text: "It ___ (claim) that the research was biased, but nobody has proved it.", answers: ["is claimed", "has been claimed"] },
      // causativa: have/get something done
      { id: "cs1", text: "I'm ___ my laptop repaired — it'll be ready on Monday.", answers: ["having", "getting"] },
      { id: "cs2", text: "We had the office ___ (paint) last month.", answers: ["painted"] },
      { id: "cs3", text: "I need to get my eyes ___ (test) — I can't read the screen.", answers: ["tested"] },
      { id: "cs4", text: "She had her phone ___ (steal) at the conference.", answers: ["stolen"] },
      { id: "cs5", text: "I had my hair ___ (cut) at the hairdresser's yesterday.", answers: ["cut"] },
      { id: "cs6", text: "We're going to ___ our website redesigned by an agency.", answers: ["have", "get"] },
      // causativa activa: have someone do / get someone to do
      { id: "cs7", text: "I'll get IT ___ (reset) my password.", answers: ["to reset"] },
      { id: "cs8", text: "The manager had the intern ___ (check) the logs.", answers: ["check"] },
      // practice test 2026-12-04 (Part 2): modal passive
      { id: "cs9", text: "Extra servers can ___ rented by the hour if traffic grows. (pasiva con modal)", answers: ["be"] }
    ]
  },
  "modals": {
    title: "Modals: obligation, permission, ability, advice",
    emoji: "🧭",
    topicId: "modals",
    items: [
      // obligación / mustn't vs don't have to
      { id: "mo1", text: "You ___ wear a suit — the dress code here is casual.", answers: ["don't have to", "do not have to", "don't need to", "do not need to", "needn't", "need not"] },
      { id: "mo2", text: "You ___ share your password with anyone. It's against company policy.", answers: ["mustn't", "must not", "can't", "cannot"] },
      { id: "mo3", text: "In my last job, I ___ (have to) work every other weekend.", answers: ["had to"] },
      { id: "mo4", text: "Do I ___ to sign this form now, or can I do it tomorrow?", answers: ["have", "need"] },
      { id: "mo5", text: "Astronauts ___ exercise for about two hours a day on the space station.", answers: ["have to", "must", "need to"] },
      { id: "mo6", text: "You ___ (not / bring) your laptop — we had spare ones in the room.", answers: ["needn't have brought", "need not have brought", "didn't need to bring", "did not need to bring"] },
      // permiso / prohibición
      { id: "mo7", text: "Employees ___ allowed to work from home on Fridays.", answers: ["are"] },
      { id: "mo8", text: "___ I use your charger? — Of course, go ahead.", answers: ["can", "could", "may"] },
      { id: "mo9", text: "Visitors ___ not use the lifts during a fire alarm.", answers: ["may", "must"] },
      { id: "mo10", text: "She was ___ to leave early yesterday because she had a doctor's appointment.", answers: ["allowed"] },
      // habilidad
      { id: "mo11", text: "I'm afraid I ___ attend the meeting tomorrow — I'm on a training course.", answers: ["won't be able to", "will not be able to"] },
      { id: "mo12", text: "By next year, I hope I ___ speak English fluently in meetings.", answers: ["will be able to"] },
      { id: "mo13", text: "When I was a teenager, I ___ code for hours without getting tired.", answers: ["could"] },
      { id: "mo14", text: "The server crashed, but we ___ to restore it from the backup.", answers: ["managed", "were able"] },
      { id: "mo15", text: "I ___ (explain) it to him, but I didn't have time.", answers: ["could have explained"] },
      // consejo / crítica
      { id: "mo16", text: "You'd ___ save your work now — the system will restart in two minutes.", answers: ["better"] },
      { id: "mo17", text: "You ___ to inform HR about any changes to your schedule.", answers: ["ought"] },
      { id: "mo18", text: "We ___ (test) the update before deploying it. Now production is broken.", answers: ["should have tested"] },
      { id: "mo19", text: "I ___ (send) that angry email. My manager was really upset.", answers: ["shouldn't have sent", "should not have sent"] },
      // ofrecimientos / sugerencias / peticiones
      { id: "mo20", text: "Would you mind ___ (check) these figures for me?", answers: ["checking"] },
      { id: "mo21", text: "___ I help you with those boxes? — Yes, that's really kind of you.", answers: ["shall", "can"] },
      { id: "mo22", text: "___ we discuss it over lunch? — Sounds great.", answers: ["shall"] },
      { id: "mo23", text: "Do you mind if I open the window? — Not at ___. Go ahead.", answers: ["all"] }
    ]
  },
  "modals-deduction": {
    title: "Modals of deduction: must, might, can't (have)",
    emoji: "🕵️",
    topicId: "modals-deduction",
    items: [
      // presente
      { id: "md1", text: "Her calendar says \"Client call 10–11\" and it's 10:30. She ___ be on the call.", answers: ["must"] },
      { id: "md2", text: "He ___ be the new CTO — he looks about nineteen!", answers: ["can't", "cannot", "couldn't"] },
      { id: "md3", text: "Take an umbrella. It ___ rain later, but the forecast isn't sure.", answers: ["might", "may", "could"] },
      { id: "md4", text: "It's Tuesday at ten and the alarm is ringing. They ___ be testing it again — they always do it at this time.", answers: ["must"] },
      { id: "md5", text: "We ___ have more bugs than we thought — let's run the full test suite to check.", answers: ["might", "may", "could"] },
      { id: "md6", text: "The client ___ be happy about the delay — they wanted it last week.", answers: ["can't", "cannot"] },
      // pasado
      { id: "md7", text: "The office is dark. Everyone ___ have gone home.", answers: ["must"] },
      { id: "md8", text: "She ___ have read my email — I only sent it a minute ago and she's on a plane.", answers: ["can't", "couldn't", "cannot"] },
      { id: "md9", text: "I can't find my badge. I ___ have left it at home, or maybe in the car.", answers: ["might", "may", "could"] },
      { id: "md10", text: "Paul's never late. He ___ have missed the train — it's the only explanation.", answers: ["must"] },
      { id: "md11", text: "The deployment ___ have failed — the logs show no errors at all.", answers: ["can't", "couldn't", "cannot"] },
      { id: "md12", text: "They're not online. They ___ not have seen the message yet.", answers: ["might", "may"] },
      { id: "md13", text: "The signal arrived an hour ago. The rover ___ (land) on Mars by now.", answers: ["must have landed"] },
      { id: "md14", text: "I'm not sure where Marta is. She ___ (go) to lunch.", answers: ["might have gone", "may have gone", "could have gone"] },
      { id: "md15", text: "You ___ (be) exhausted after last night's shift!", answers: ["must have been"] },
      { id: "md16", text: "He ___ (not / write) this code — he doesn't know Python at all.", answers: ["can't have written", "couldn't have written", "cannot have written"] },
      // predicción
      { id: "md17", text: "Look at those dark clouds. It's ___ to rain.", answers: ["going"] },
      { id: "md18", text: "Don't worry about the demo — it ___ go fine. You've practised a lot.", answers: ["will", "should"] }
    ]
  },
  "comparison": {
    title: "Comparison: comparatives, superlatives, as…as",
    emoji: "⚖️",
    topicId: "comparison",
    items: [
      // formación
      { id: "cp1", text: "The new laptop is much ___ (fast) than the old one.", answers: ["faster"] },
      { id: "cp2", text: "This year's budget is ___ (big) than last year's.", answers: ["bigger"] },
      { id: "cp3", text: "For me, debugging is ___ (easy) than writing documentation.", answers: ["easier"] },
      { id: "cp4", text: "The new dashboard is ___ (useful) than the old one.", answers: ["more useful"] },
      { id: "cp5", text: "Our support team is ___ (good) than it was two years ago.", answers: ["better"] },
      { id: "cp6", text: "The traffic was even ___ (bad) today than yesterday.", answers: ["worse"] },
      { id: "cp7", text: "This is the ___ (expensive) cloud provider we've ever used.", answers: ["most expensive"] },
      { id: "cp8", text: "Jupiter is the ___ (large) planet in the solar system.", answers: ["largest"] },
      { id: "cp9", text: "That was the ___ (bad) presentation I've ever given.", answers: ["worst"] },
      { id: "cp10", text: "Could you speak a bit more ___ (slow), please?", answers: ["slowly"] },
      { id: "cp11", text: "She works ___ (hard) than anyone else in the team.", answers: ["harder"] },
      { id: "cp12", text: "The probe travelled ___ (far) than any previous mission.", answers: ["further", "farther"] },
      { id: "cp13", text: "My colleague is two years older than ___ (I).", answers: ["me", "I am"] },
      // modificadores
      { id: "cp14", text: "She's by ___ the best engineer in the team.", answers: ["far"] },
      { id: "cp15", text: "The new version is only a ___ faster — the difference is tiny.", answers: ["bit", "little"] },
      { id: "cp16", text: "The migration was ___ more complicated than we expected — it took twice as long.", answers: ["much", "far", "even", "considerably", "way"] },
      // as...as (error diagnosticado)
      { id: "cp17", text: "I hope you enjoy the conference as much ___ I did.", answers: ["as"] },
      { id: "cp18", text: "The new office isn't ___ big as the old one.", answers: ["as", "so"] },
      { id: "cp19", text: "This server is twice ___ fast as the old one.", answers: ["as"] },
      { id: "cp20", text: "My laptop is the same ___ yours.", answers: ["as"] },
      { id: "cp21", text: "I don't earn ___ much as my manager.", answers: ["as", "so"] },
      { id: "cp22", text: "We received ___ many complaints as last month — no improvement at all.", answers: ["as"] },
      // dobles comparativos
      { id: "cp23", text: "The ___ you practise, the easier it gets.", answers: ["more"] },
      { id: "cp24", text: "The sooner we start, the ___ (early) we'll finish.", answers: ["earlier"] },
      { id: "cp25", text: "Cloud costs are getting higher and ___.", answers: ["higher"] },
      { id: "cp26", text: "English is becoming more and ___ important in my job.", answers: ["more"] },
      // superlativos: ever, one of + plural, in/of
      { id: "cp27", text: "It's the best talk I've ___ seen.", answers: ["ever"] },
      { id: "cp28", text: "She's one of the most talented ___ (developer) in the company.", answers: ["developers"] },
      { id: "cp29", text: "He's the most experienced engineer ___ the department.", answers: ["in"] },
      // less / fewer
      { id: "cp30", text: "We had ___ bugs this sprint than last sprint.", answers: ["fewer"] },
      { id: "cp31", text: "I spend ___ time in meetings now, thank goodness.", answers: ["less"] }
    ]
  },
  "so-such": {
    title: "Linkers: so, so that, so…that, such (a)…that",
    emoji: "🎯",
    topicId: "so-such",
    items: [
      // so = resultado / because = causa
      { id: "ss1", text: "The server was down, ___ we worked offline all morning.", answers: ["so"] },
      { id: "ss2", text: "We worked offline all morning ___ the server was down.", answers: ["because", "as", "since"] },
      // so that = finalidad
      { id: "ss3", text: "I left the office early so ___ I could catch the last train.", answers: ["that"] },
      { id: "ss4", text: "Send me the logs so that I ___ check what went wrong.", answers: ["can", "could"] },
      { id: "ss5", text: "I wrote the password policy down so that I ___ forget it.", answers: ["wouldn't", "won't"] },
      // so + adjetivo / adverbio
      { id: "ss6", text: "The deployment was ___ slow that we cancelled it.", answers: ["so"] },
      { id: "ss7", text: "She types ___ fast that nobody can keep up with her.", answers: ["so"] },
      { id: "ss8", text: "The meeting was so long ___ half the team fell asleep.", answers: ["that"] },
      // so + much / many / few / little
      { id: "ss9", text: "There were so ___ bugs that we postponed the release.", answers: ["many"] },
      { id: "ss10", text: "We had so ___ time that we skipped the tests.", answers: ["little"] },
      { id: "ss11", text: "I've got so ___ work this week that I can't take a day off.", answers: ["much"] },
      // such + a/an + adjetivo + sustantivo
      { id: "ss12", text: "It was ___ a long meeting that I missed lunch.", answers: ["such"] },
      { id: "ss13", text: "It was such ___ long meeting that I missed lunch.", answers: ["a"] },
      { id: "ss14", text: "She's such ___ efficient manager that projects always finish on time.", answers: ["an"] },
      { id: "ss15", text: "They're ___ old computers that they can't run the new IDE.", answers: ["such"] },
      { id: "ss16", text: "She gave me ___ useful advice about the interview.", answers: ["such"] },
      { id: "ss17", text: "We had such a ___ of work that we stayed until nine.", answers: ["lot"] },
      // so vs such: el sustantivo decide
      { id: "ss18", text: "The weather was ___ bad that the launch was postponed.", answers: ["so"] },
      { id: "ss19", text: "It was ___ bad weather that the launch was postponed.", answers: ["such"] },
      { id: "ss20", text: "The new office is ___ modern! I love it.", answers: ["so"] },
      { id: "ss21", text: "It's ___ a modern office! I love it.", answers: ["such"] },
      { id: "ss22", text: "The demo went so well ___ the client signed the contract the same day.", answers: ["that"] }
    ]
  },
  "phrasal-verbs": {
    title: "Phrasal verbs & collocations (take up, have a go, turn up…)",
    emoji: "🧗",
    topicId: "phrasal-verbs",
    items: [
      // take up
      { id: "pv1", text: "I took ___ chess during lockdown and now I play every week.", answers: ["up"] },
      { id: "pv2", text: "My manager has ___ up running — she does a half marathon every year.", answers: ["taken"] },
      { id: "pv3", text: "Climbing looked fun, so I decided to take ___ up.", answers: ["it"] },
      { id: "pv4", text: "Meetings take ___ half of my working day.", answers: ["up"] },
      // have a go
      { id: "pv5", text: "I've never used Terraform, but I'll have ___ go.", answers: ["a"] },
      { id: "pv6", text: "Why don't you have a ___ at fixing the bug yourself?", answers: ["go"] },
      { id: "pv7", text: "She had a go ___ writing the deployment script.", answers: ["at"] },
      // turn up
      { id: "pv8", text: "Only five people turned ___ to the product demo.", answers: ["up"] },
      { id: "pv9", text: "The technician ___ up two hours late. (turn)", answers: ["turned"] },
      // get / be used to
      { id: "pv10", text: "I'm getting used to ___ (work) from home.", answers: ["working"] },
      { id: "pv11", text: "It took me months to get ___ to the new IDE.", answers: ["used"] },
      { id: "pv12", text: "I'm not used ___ getting up so early.", answers: ["to"] },
      { id: "pv13", text: "I ___ to work in a bank, but now I'm a developer.", answers: ["used"] },
      // take risks
      { id: "pv14", text: "Start-ups have to ___ risks to grow.", answers: ["take"] },
      { id: "pv15", text: "Don't take ___ risk — make a backup before you upgrade.", answers: ["a", "the"] },
      // take part in
      { id: "pv16", text: "Our team took ___ in a hackathon last weekend.", answers: ["part"] },
      { id: "pv17", text: "Twenty people took part ___ the workshop.", answers: ["in"] },
      // keep a promise
      { id: "pv18", text: "He promised to fix it by Friday, and he ___ his promise. (keep)", answers: ["kept"] },
      { id: "pv19", text: "Don't ___ a promise you can't keep.", answers: ["make"] },
      { id: "pv20", text: "She was angry because he had ___ his promise. (no la cumplió)", answers: ["broken"] }
    ]
  },
  "get": {
    title: "GET: one verb, many meanings",
    emoji: "🔑",
    topicId: "get",
    items: [
      // get + noun
      { id: "gt1", text: "She ___ a new job at a satellite company last month. (get)", answers: ["got"] },
      { id: "gt2", text: "Did you ___ my email about the release?", answers: ["get", "receive"] },
      { id: "gt3", text: "Are you ___ a new laptop, or are you keeping the old one? (get)", answers: ["getting"] },
      // get + adjective / comparative
      { id: "gt4", text: "It's ___ dark — let's go home. (get)", answers: ["getting"] },
      { id: "gt5", text: "Your English is getting ___ every week. (good)", answers: ["better"] },
      { id: "gt6", text: "Get ___ — the meeting starts in five minutes!", answers: ["ready"] },
      { id: "gt7", text: "They're getting ___ next summer. (casarse)", answers: ["married"] },
      // get + past participle
      { id: "gt8", text: "He got ___ for leaking client data. (fire)", answers: ["fired", "sacked"] },
      { id: "gt9", text: "She got ___ to team lead last year. (promote)", answers: ["promoted"] },
      { id: "gt10", text: "We got ___ on the way to the client's office. (lose)", answers: ["lost"] },
      // get + lugar
      { id: "gt11", text: "What time did you get ___ last night? (a casa)", answers: ["home"] },
      { id: "gt12", text: "How long does it take you to get ___ work?", answers: ["to"] },
      { id: "gt13", text: "Get ___ the bus at the third stop. (bajarse)", answers: ["off"] },
      // phrasal verbs con get
      { id: "gt14", text: "I get ___ well with my new colleagues.", answers: ["on", "along"] },
      { id: "gt15", text: "It took her weeks to get ___ the failed launch. (superar)", answers: ["over"] },
      { id: "gt16", text: "I'll get ___ to you with the figures tomorrow.", answers: ["back"] },
      // causativa y used to
      { id: "gt17", text: "I got the intern ___ check the logs.", answers: ["to"] },
      { id: "gt18", text: "We need to get the server ___ before Monday. (fix)", answers: ["fixed"] },
      { id: "gt19", text: "Are you getting used to ___ a headset all day? (wear)", answers: ["wearing"] },
      { id: "gt20", text: "I've ___ two monitors on my desk. (have got = have)", answers: ["got"] }
    ]
  },
  "nouns-articles": {
    title: "Nouns, quantifiers & articles",
    emoji: "📦",
    topicId: "nouns-articles",
    items: [
      // incontables
      { id: "na1", text: "Can I give you a piece of ___? Back up everything before the upgrade.", answers: ["advice"] },
      { id: "na2", text: "Thanks for all the ___ about the new contract. (information)", answers: ["information"] },
      { id: "na3", text: "The news ___ good: the launch was a success. (be)", answers: ["is"] },
      { id: "na4", text: "We bought some new ___ for the lab. (equipment)", answers: ["equipment"] },
      { id: "na5", text: "Thanks for your ___ on my presentation. (feedback)", answers: ["feedback"] },
      { id: "na6", text: "We've made a lot of ___ this sprint. (progress)", answers: ["progress"] },
      { id: "na7", text: "I've got a lot of ___ this week, so I can't help. (trabajo)", answers: ["work"] },
      { id: "na8", text: "She has a lot of ___ with Kubernetes. (experience)", answers: ["experience"] },
      // números + plural / adjetivos compuestos
      { id: "na9", text: "There are three hundred ___ on the platform. (user)", answers: ["users"] },
      { id: "na10", text: "Hundreds ___ users complained about the outage.", answers: ["of"] },
      { id: "na11", text: "There are three ___ users online right now. (hundred)", answers: ["hundred"] },
      { id: "na12", text: "I signed a two-___ contract. (year)", answers: ["year"] },
      { id: "na13", text: "We had a ten-___ break between sessions. (minute)", answers: ["minute"] },
      { id: "na14", text: "The project lasted two ___. (year)", answers: ["years"] },
      // cuantificadores
      { id: "na15", text: "How ___ bugs did you find in the code review?", answers: ["many"] },
      { id: "na16", text: "How ___ time do we have left before the demo?", answers: ["much"] },
      { id: "na17", text: "Don't worry, I've got a ___ minutes before my next meeting.", answers: ["few"] },
      { id: "na18", text: "Very ___ people came to the demo, which was disappointing.", answers: ["few"] },
      { id: "na19", text: "There's very ___ coffee left, so let's buy some more.", answers: ["little"] },
      { id: "na20", text: "We've got ___ of time — the deadline is next month.", answers: ["plenty", "lots"] },
      { id: "na21", text: "The meeting room isn't big ___ for the whole team.", answers: ["enough"] },
      { id: "na22", text: "There are too ___ meetings in my calendar.", answers: ["many"] },
      { id: "na23", text: "I spend too ___ time answering emails.", answers: ["much"] },
      { id: "na24", text: "___ of the tests passed — every single one failed.", answers: ["none"] },
      // artículos
      { id: "na25", text: "My sister is ___ engineer at a space agency.", answers: ["an"] },
      { id: "na26", text: "I bought a laptop and a monitor. ___ laptop was fine, but the monitor was broken.", answers: ["the"] },
      { id: "na27", text: "___ is too short to work every weekend. (life, en general)", answers: ["life"] },
      { id: "na28", text: "I'm going on ___ next month — two weeks in Portugal.", answers: ["holiday"] },
      { id: "na29", text: "I'll call you ___ week, when I'm back from the conference.", answers: ["next"] },
      { id: "na30", text: "___ who work remotely often feel isolated. (people, en general)", answers: ["people"] },
      // practice test 2026-12-04 (Part 2): fixed phrases with an article
      { id: "na31", text: "The new documentation offers developers ___ wealth of examples. (muchísimos)", answers: ["a"] },
      { id: "na32", text: "Of all our services, ___ most expensive one is the database.", answers: ["the"] }
    ]
  },
  "reported-speech": {
    title: "Reported speech, say/tell, reporting verbs & indirect questions",
    emoji: "🗣️",
    topicId: "reported-speech",
    items: [
      // say / tell
      { id: "rs1", text: "She ___ me that the server was down. (say / tell)", answers: ["told"] },
      { id: "rs2", text: "He ___ that he would be late for the stand-up. (say / tell)", answers: ["said"] },
      { id: "rs3", text: "Please ___ me the truth — did you push to main? (say / tell)", answers: ["tell"] },
      { id: "rs4", text: "She said ___ me that the release was ready.", answers: ["to"] },
      // backshift
      { id: "rs5", text: "'I work in Madrid.' → She said she ___ in Madrid.", answers: ["worked", "works"] },
      { id: "rs6", text: "'I'm fixing the bug.' → He said he ___ fixing the bug.", answers: ["was"] },
      { id: "rs7", text: "'I've finished the report.' → She said she ___ finished the report.", answers: ["had"] },
      { id: "rs8", text: "'We'll deploy on Friday.' → They said they ___ deploy on Friday.", answers: ["would"] },
      { id: "rs9", text: "'I can't access the VPN.' → He said he ___ access the VPN.", answers: ["couldn't"] },
      { id: "rs10", text: "'I may be late.' → She said she ___ be late.", answers: ["might"] },
      // tiempo y lugar
      { id: "rs11", text: "'I saw your email yesterday.' → She said she had seen my email the day ___.", answers: ["before"] },
      { id: "rs12", text: "'I'll call you tomorrow.' → He said he would call me the ___ day.", answers: ["next", "following"] },
      { id: "rs13", text: "'We launched it two years ago.' → They said they had launched it two years ___.", answers: ["before", "earlier"] },
      // preguntas indirectas y reported questions
      { id: "rs14", text: "'Are you coming to the meeting?' → She asked me ___ I was coming to the meeting.", answers: ["if", "whether"] },
      { id: "rs15", text: "'Where do you work?' → He asked me where I ___. (work)", answers: ["worked"] },
      { id: "rs16", text: "'What time does the demo start?' → She asked what time the demo ___. (start)", answers: ["started"] },
      { id: "rs17", text: "Could you tell me where the meeting room ___? (be)", answers: ["is"] },
      { id: "rs18", text: "Do you know ___ the client has signed the contract?", answers: ["if", "whether"] },
      { id: "rs19", text: "Can you tell me how long the migration ___ take?", answers: ["will", "would"] },
      // órdenes y peticiones
      { id: "rs20", text: "'Restart the server.' → My boss told me ___ restart the server.", answers: ["to"] },
      { id: "rs21", text: "'Don't touch production.' → She told us ___ to touch production.", answers: ["not"] },
      { id: "rs22", text: "'Could you send me the logs?' → He asked me ___ send him the logs.", answers: ["to"] },
      // reporting verbs
      { id: "rs23", text: "'I'll help you with the migration.' → She ___ to help me with the migration.", answers: ["offered", "promised"] },
      { id: "rs24", text: "'No, I won't work this weekend.' → He ___ to work this weekend.", answers: ["refused"] },
      { id: "rs25", text: "'I didn't delete the database!' → He denied ___ the database. (delete)", answers: ["deleting"] },
      { id: "rs26", text: "'Yes, I broke the build.' → She admitted ___ the build. (break)", answers: ["breaking"] },
      { id: "rs27", text: "'Why don't we use Terraform?' → He suggested ___ Terraform. (use)", answers: ["using"] },
      { id: "rs28", text: "I'd recommend ___ the documentation first. (read)", answers: ["reading"] },
      { id: "rs29", text: "She recommended ___ we update the libraries.", answers: ["that"] },
      { id: "rs30", text: "'Remember to back up the data.' → He reminded me ___ back up the data.", answers: ["to"] },
      { id: "rs31", text: "'You should take a break.' → The doctor advised me ___ take a break.", answers: ["to"] },
      { id: "rs32", text: "'Sorry I'm late.' → She apologised ___ being late.", answers: ["for"] },
      { id: "rs33", text: "'You leaked the password!' → They accused him ___ leaking the password.", answers: ["of"] },
      { id: "rs34", text: "'Congratulations on your promotion!' → They congratulated her ___ her promotion.", answers: ["on"] },
      { id: "rs35", text: "'I'll pay — no arguments!' → He insisted ___ paying.", answers: ["on"] },
      { id: "rs36", text: "'If you're late again, I'll report you.' → She ___ to report him. (amenazar)", answers: ["threatened"] }
    ]
  },
  "narrative-tenses": {
    title: "Narrative tenses: past continuous, past perfect, used to / would",
    emoji: "📜",
    topicId: "narrative-tenses",
    items: [
      // past continuous
      { id: "nt1", text: "I ___ working on the release when the power went off.", answers: ["was"] },
      { id: "nt2", text: "While we were ___ the app, the server crashed. (test)", answers: ["testing"] },
      { id: "nt3", text: "The server crashed ___ we were testing the app.", answers: ["while", "as", "when"] },
      { id: "nt4", text: "What ___ you doing at ten o'clock last night?", answers: ["were"] },
      { id: "nt5", text: "As I ___ leaving the office, my phone rang. (be)", answers: ["was"] },
      { id: "nt6", text: "The sun was ___ and everyone was in a good mood when the launch began. (shine)", answers: ["shining"] },
      // past perfect
      { id: "nt7", text: "When I got to the office, the meeting had ___ started.", answers: ["already"] },
      { id: "nt8", text: "When I arrived, the meeting ___ already started.", answers: ["had"] },
      { id: "nt9", text: "By the time the fix was ready, the client ___ cancelled the contract.", answers: ["had"] },
      { id: "nt10", text: "I didn't recognise him because he ___ grown a beard.", answers: ["had"] },
      { id: "nt11", text: "It was the first time I had ___ used Linux.", answers: ["ever"] },
      { id: "nt12", text: "She had ___ seen a rocket launch before that day.", answers: ["never"] },
      { id: "nt13", text: "I realised I ___ left my laptop on the train.", answers: ["had"] },
      { id: "nt14", text: "He left the company ___ he had found a better job.", answers: ["after", "because", "once", "when", "as", "since"] },
      // past perfect continuous
      { id: "nt15", text: "I had been ___ for an hour when the bus finally arrived. (wait)", answers: ["waiting"] },
      { id: "nt16", text: "She was exhausted because she had ___ coding all night.", answers: ["been"] },
      { id: "nt17", text: "How long had you been ___ there before you got promoted? (work)", answers: ["working"] },
      { id: "nt18", text: "The roads were wet. It had been ___ all night. (rain)", answers: ["raining"] },
      { id: "nt19", text: "They ___ been working together for ten years when the company closed.", answers: ["had"] },
      // conectores
      { id: "nt20", text: "I waited ___ the server came back online.", answers: ["until", "till"] },
      { id: "nt21", text: "___ the time we arrived, the launch had already happened.", answers: ["by"] },
      // used to / would / past simple
      { id: "nt22", text: "I ___ to work in a bank before I became a developer.", answers: ["used"] },
      { id: "nt23", text: "Did you ___ to play video games when you were a kid?", answers: ["use"] },
      { id: "nt24", text: "I didn't ___ to like coffee, but now I can't live without it.", answers: ["use"] },
      { id: "nt25", text: "When I was a junior, I ___ stay late every Friday to fix bugs.", answers: ["would"] },
      { id: "nt26", text: "We ___ to have an office in Barcelona, but it closed.", answers: ["used"] },
      { id: "nt27", text: "Last year I ___ to Cape Canaveral three times. (go)", answers: ["went"] },
      { id: "nt28", text: "I'm ___ to working late — it doesn't bother me any more.", answers: ["used"] },
      // estados: no continuo
      { id: "nt29", text: "I ___ know the answer, so I asked a colleague. (no sabía)", answers: ["didn't"] },
      { id: "nt30", text: "I read your report yesterday — it ___ excellent. (be)", answers: ["was"] }
    ]
  },
  "futures": {
    title: "Futures: will, going to, present continuous, future continuous & perfect",
    emoji: "🚀",
    topicId: "futures",
    items: [
      // will / going to / presente continuo / presente simple
      { id: "fu1", text: "The build has failed? Don't worry, I ___ have a look at it now.", answers: ["will", "'ll"] },
      { id: "fu2", text: "We've already decided: we're ___ to migrate to Kubernetes next year.", answers: ["going"] },
      { id: "fu3", text: "Look at the error rate! The server is going ___ crash.", answers: ["to"] },
      { id: "fu4", text: "I'm ___ the client on Friday at ten — it's in the calendar. (meet)", answers: ["meeting", "seeing"] },
      { id: "fu5", text: "The launch window ___ at 06:14 tomorrow, according to the schedule. (open)", answers: ["opens"] },
      { id: "fu6", text: "I think AI ___ change the job market a lot in the next ten years.", answers: ["will"] },
      { id: "fu7", text: "___ I open the window? It's quite hot in here. (¿Abro…?)", answers: ["shall", "should"] },
      { id: "fu8", text: "___ we start the meeting? Everyone is here. (¿Empezamos?)", answers: ["shall"] },
      { id: "fu9", text: "It will ___ rain this afternoon, so take a coat. (probablemente)", answers: ["probably"] },
      { id: "fu10", text: "Don't worry, I ___ tell anyone about the new project. I promise. (negativa)", answers: ["won't"] },
      { id: "fu11", text: "My train ___ at 7:45, so I need to leave home at seven. (leave)", answers: ["leaves"] },
      { id: "fu12", text: "What are you ___ this weekend? Any plans? (do)", answers: ["doing"] },
      // oraciones temporales
      { id: "fu13", text: "I'll call you as soon as I ___ at the airport. (arrive)", answers: ["arrive", "land"] },
      { id: "fu14", text: "We won't deploy ___ all the tests pass. (hasta que)", answers: ["until", "till", "unless"] },
      { id: "fu15", text: "Take an umbrella in ___ it rains.", answers: ["case"] },
      { id: "fu16", text: "I'll send you the report as soon as I've ___ the review. (finish)", answers: ["finished"] },
      { id: "fu17", text: "When the new version ___ out, we'll update all the laptops. (come)", answers: ["comes"] },
      { id: "fu18", text: "I don't know when the release ___ be ready. Ask the project manager.", answers: ["will"] },
      // future continuous
      { id: "fu19", text: "This time tomorrow I'll be ___ to Houston. (fly)", answers: ["flying"] },
      { id: "fu20", text: "Don't call me at ten — I'll ___ presenting the results.", answers: ["be"] },
      { id: "fu21", text: "___ you be using the meeting room this afternoon? I'd like to book it.", answers: ["will"] },
      // future perfect
      { id: "fu22", text: "By June I'll have ___ the course. (finish)", answers: ["finished", "completed"] },
      { id: "fu23", text: "By the time you get here, we'll ___ fixed the bug.", answers: ["have"] },
      { id: "fu24", text: "In June I'll have ___ studying English for eight months.", answers: ["been"] },
      { id: "fu25", text: "Please send me the invoice ___ Friday at the latest. (no más tarde de)", answers: ["by"] },
      { id: "fu26", text: "I'm working from home ___ Friday, then I'm back in the office. (hasta)", answers: ["until", "till"] },
      // otras formas
      { id: "fu27", text: "Hurry up! The rocket is ___ to launch. (a punto de)", answers: ["about"] },
      { id: "fu28", text: "The new version is ___ to be released in May. (previsto)", answers: ["due"] },
      { id: "fu29", text: "Without any tests, the project is ___ to fail. (casi seguro)", answers: ["bound", "likely", "sure", "certain"] },
      { id: "fu30", text: "She was on the point ___ resigning when they offered her a promotion.", answers: ["of"] },
      // futuro en el pasado
      { id: "fu31", text: "I was ___ to call you, but I forgot. Sorry!", answers: ["going"] },
      { id: "fu32", text: "\"I'll fix it tomorrow.\" → He said he ___ fix it the next day.", answers: ["would"] }
    ]
  },
  "linkers": {
    title: "Linkers: contrast, purpose, reason, result & addition",
    emoji: "🌉",
    topicId: "linkers",
    items: [
      // contraste
      { id: "lk1", text: "___ the tests passed, the release failed in production. (aunque)", answers: ["although", "though", "even though"] },
      { id: "lk2", text: "___ the delay, we met the deadline. (a pesar de)", answers: ["despite"] },
      { id: "lk3", text: "In spite ___ working late, she didn't finish the report.", answers: ["of"] },
      { id: "lk4", text: "Despite ___ tired, she kept working. (be)", answers: ["being", "feeling"] },
      { id: "lk5", text: "Despite the ___ that it was late, we kept working.", answers: ["fact"] },
      { id: "lk6", text: "The plan was good. ___, nobody followed it. (sin embargo)", answers: ["however", "nevertheless", "nonetheless"] },
      { id: "lk7", text: "Ana prefers Python, ___ Luis uses Go. (mientras que)", answers: ["whereas", "while", "whilst"] },
      { id: "lk8", text: "The talk was long. It was interesting, ___. (al final de la frase = sin embargo)", answers: ["though"] },
      { id: "lk9", text: "I'll go to the conference even ___ it rains. (aunque llueva, hipótesis)", answers: ["if"] },
      { id: "lk10", text: "She went to work even ___ she had a temperature. (aunque tenía, hecho real)", answers: ["though"] },
      { id: "lk11", text: "The tool is powerful. On the ___ hand, it is hard to learn.", answers: ["other"] },
      // finalidad
      { id: "lk12", text: "I came early ___ set up the room. (para)", answers: ["to"] },
      { id: "lk13", text: "I left early so as not ___ miss the train.", answers: ["to"] },
      { id: "lk14", text: "I'll write it down in order ___ to forget it.", answers: ["not"] },
      { id: "lk15", text: "I'll share my screen so ___ everyone can see the code.", answers: ["that"] },
      { id: "lk16", text: "This tool is ___ monitoring servers. (sirve para)", answers: ["for"] },
      { id: "lk17", text: "Save a backup in ___ the disk fails.", answers: ["case"] },
      { id: "lk18", text: "We went out ___ lunch with the new team. (a comer)", answers: ["for"] },
      // causa
      { id: "lk19", text: "___ the server was down, we postponed the demo. (como)", answers: ["as", "since", "because"] },
      { id: "lk20", text: "The launch was cancelled due ___ bad weather.", answers: ["to"] },
      { id: "lk21", text: "The flight was delayed because ___ the storm.", answers: ["of"] },
      { id: "lk22", text: "The meeting was postponed ___ to the manager's illness. (debido a, formal)", answers: ["owing", "due"] },
      // resultado
      { id: "lk23", text: "The tests failed, ___ we rolled back the deployment. (así que)", answers: ["so"] },
      { id: "lk24", text: "Sales fell by 20%. ___ a result, the project was cancelled.", answers: ["as"] },
      { id: "lk25", text: "The interface is confusing. That's ___ users complain. (por eso)", answers: ["why"] },
      { id: "lk26", text: "The budget was cut. ___, the project was delayed. (por lo tanto, formal)", answers: ["therefore", "consequently", "thus", "hence"] },
      // adición
      { id: "lk27", text: "The tool is free. ___, it is open source. (además, formal)", answers: ["moreover", "furthermore", "besides", "additionally"] },
      { id: "lk28", text: "As well as ___ code, she manages the team. (write)", answers: ["writing"] },
      { id: "lk29", text: "In addition ___ the salary, they offer private health insurance.", answers: ["to"] },
      { id: "lk30", text: "What's ___, the new version is twice as fast. (además, informal)", answers: ["more"] }
    ]
  },
  "prepositions": {
    title: "Prepositions: same as Spanish, different, or none",
    emoji: "📍",
    topicId: "prepositions",
    items: [
      // adjetivo + preposición
      { id: "pp1", text: "She's very interested ___ cloud security.", answers: ["in"] },
      { id: "pp2", text: "He's really good ___ explaining complex ideas.", answers: ["at"] },
      { id: "pp3", text: "Are you aware ___ the risks of using public Wi-Fi?", answers: ["of"] },
      { id: "pp4", text: "Who is responsible ___ the backups?", answers: ["for"] },
      { id: "pp5", text: "I'm worried ___ the deadline — we're behind schedule.", answers: ["about"] },
      { id: "pp6", text: "Are you familiar ___ Terraform?", answers: ["with"] },
      { id: "pp7", text: "The new version is very similar ___ the old one.", answers: ["to"] },
      { id: "pp8", text: "This job is very different ___ my last one.", answers: ["from", "to"] },
      { id: "pp9", text: "I'm tired ___ waiting for the build to finish.", answers: ["of"] },
      { id: "pp10", text: "The manager was angry ___ me because I missed the meeting.", answers: ["with"] },
      { id: "pp11", text: "We're very proud ___ what the team has achieved.", answers: ["of"] },
      // verbo + preposición
      { id: "pp12", text: "It depends ___ the budget. (depender de)", answers: ["on", "upon"] },
      { id: "pp13", text: "The team consists ___ six developers and a designer. (consistir en)", answers: ["of"] },
      { id: "pp14", text: "I applied ___ the job last week.", answers: ["for"] },
      { id: "pp15", text: "She finally succeeded ___ fixing the memory leak.", answers: ["in"] },
      { id: "pp16", text: "Many users complained ___ the new interface.", answers: ["about"] },
      { id: "pp17", text: "Could you explain the process ___ me again? (me lo explicas)", answers: ["to"] },
      { id: "pp18", text: "Who's going to pay ___ the dinner? (pagar la cena)", answers: ["for"] },
      { id: "pp19", text: "The firewall protects the network ___ attacks.", answers: ["from", "against"] },
      { id: "pp20", text: "We can't rely ___ a single server. (contar con, fiarse de)", answers: ["on", "upon"] },
      { id: "pp21", text: "They accused him ___ leaking the data.", answers: ["of"] },
      { id: "pp22", text: "I agree ___ you about the new process.", answers: ["with"] },
      { id: "pp23", text: "Let's discuss ___ plan tomorrow. (discutir el plan — ⚠️ sin preposición)", answers: ["the"] },
      { id: "pp24", text: "We arrived ___ the airport two hours early.", answers: ["at"] },
      { id: "pp25", text: "She got married ___ a colleague from the Houston office. (casarse con)", answers: ["to"] },
      // sustantivo + preposición
      { id: "pp26", text: "There has been a sharp increase ___ the price of memory chips.", answers: ["in"] },
      { id: "pp27", text: "What's the reason ___ the delay?", answers: ["for"] },
      { id: "pp28", text: "We still haven't found a solution ___ the problem.", answers: ["to", "for"] },
      { id: "pp29", text: "Remote work has had a big impact ___ productivity.", answers: ["on"] },
      { id: "pp30", text: "What's the difference ___ a container and a virtual machine?", answers: ["between"] },
      // frases preposicionales
      { id: "pp31", text: "Sorry, I didn't delete it ___ purpose. It was an accident.", answers: ["on"] },
      { id: "pp32", text: "I sent the email to the wrong client ___ mistake.", answers: ["by"] },
      { id: "pp33", text: "Ana is ___ charge of the support team.", answers: ["in"] },
      { id: "pp34", text: "If we don't patch the server, our data will be ___ risk.", answers: ["at"] },
      { id: "pp35", text: "This documentation is out ___ date — it describes version 1.", answers: ["of"] },
      { id: "pp36", text: "The train left ___ time, at exactly 8:15. (puntual)", answers: ["on"] },
      { id: "pp37", text: "We got to the gate just ___ time to board the plane. (con el tiempo justo)", answers: ["in"] },
      { id: "pp38", text: "Please book the meeting room ___ advance. (con antelación)", answers: ["in"] },
      { id: "pp39", text: "We tried three different tools and, ___ the end, we chose the first one. (al final, finalmente)", answers: ["in"] },
      { id: "pp40", text: "Everyone is working ___ a lot of pressure this week.", answers: ["under"] },
      // tiempo
      { id: "pp41", text: "The meeting is ___ Monday morning at ten.", answers: ["on"] },
      { id: "pp42", text: "I'm interested ___ learning Kubernetes. (preposición + -ing)", answers: ["in"] },
      // practice test 2026-12-04 (Part 2): fixed phrases
      { id: "pp43", text: "The new fibre link ___ Madrid and Lisbon has halved the latency.", answers: ["between"] },
      { id: "pp44", text: "After the launch, new users signed up ___ their thousands. (a miles)", answers: ["in"] },
      // test en frío del 2026-12-17 y registro de correcciones del usuario
      { id: "pp45", text: "Let's think ___ other options before we decide. (pensar en)", answers: ["about", "of"] },
      { id: "pp46", text: "This is a really good guide ___ Terraform. (guía de)", answers: ["to"] },
      { id: "pp47", text: "I found the release notes ___ the company website.", answers: ["on"] },
      { id: "pp48", text: "She's applying ___ a job at a space agency. (solicitar)", answers: ["for"] },
      { id: "pp49", text: "The first version of Linux was released ___ 1991.", answers: ["in"] },
      { id: "pp50", text: "The outage didn't affect ___ old servers. (afectar a — ⚠️ sin preposición)", answers: ["the"] },
      { id: "pp51", text: "Could you ask the admin ___ the other variables? (pedir)", answers: ["for"] },
      { id: "pp52", text: "I'll push the fix ___ the repository tonight.", answers: ["to"] },
      { id: "pp53", text: "We need to contact ___ vendor today. (contactar con — ⚠️ sin preposición)", answers: ["the"] },
      { id: "pp54", text: "I'm tired ___ fixing the same bug every week.", answers: ["of"] }
    ]
  },
  "no-point-worth": {
    title: "No point, no use, pointless, useless & worth",
    emoji: "🤷",
    topicId: "no-point-worth",
    items: [
      { id: "wp1", text: "There's no ___ in restarting the server: the problem is in the database. (no tiene sentido)", answers: ["point"] },
      { id: "wp2", text: "There's no point in ___ (wait) for the patch. It won't be ready today.", answers: ["waiting"] },
      { id: "wp3", text: "It's no ___ calling him — he's on holiday until Monday.", answers: ["use", "good"] },
      { id: "wp4", text: "It's no use ___ (complain) to the vendor. They never change anything.", answers: ["complaining"] },
      { id: "wp5", text: "What's the point ___ writing tests that nobody runs?", answers: ["of"] },
      { id: "wp6", text: "This book about distributed systems is really worth ___ (read).", answers: ["reading"] },
      { id: "wp7", text: "It's worth ___ (check) the logs before you open a ticket.", answers: ["checking"] },
      { id: "wp8", text: "The course was expensive, but it was definitely ___ it. (valió la pena)", answers: ["worth"] },
      { id: "wp9", text: "Was the certification worth ___ money?", answers: ["the"] },
      { id: "wp10", text: "The old printer isn't worth ___ (repair). (⚠️ significado pasivo)", answers: ["repairing"] },
      { id: "wp11", text: "It ___ worth upgrading the cluster now — wait for the next release. (negativo)", answers: ["isn't", "is not"] },
      { id: "wp12", text: "It's pointless ___ argue with the client about the deadline.", answers: ["to"] },
      { id: "wp13", text: "It's ___ to try to fix it remotely: someone has to go to the data centre. (inútil — adjetivo)", answers: ["useless", "pointless"] },
      { id: "wp14", text: "It's a waste of time ___ (ask) him — he never answers emails.", answers: ["asking", "to ask"] },
      { id: "wp15", text: "Visiting the space museum is well worth the ___. (el esfuerzo)", answers: ["effort", "trip"] },
      { id: "wp16", text: "Contributing to open source is a really ___ experience. (que vale la pena — delante del sustantivo)", answers: ["worthwhile"] },
      { id: "wp17", text: "Part 4 — It isn't worth repairing the printer. (POINT) → There ___ the printer.", answers: ["is no point repairing", "is no point in repairing", "'s no point repairing", "'s no point in repairing"] },
      { id: "wp18", text: "Part 4 — Arguing with the vendor won't help. (USE) → It ___ with the vendor.", answers: ["is no use arguing", "'s no use arguing"] },
      { id: "wp19", text: "Part 4 — I don't think this documentary deserves to be watched. (WORTH) → I don't think this documentary ___.", answers: ["is worth watching"] },
      { id: "wp20", text: "Part 4 — There's no point in asking him for help. (WASTE) → It's ___ him for help.", answers: ["a waste of time asking", "a waste of time to ask"] }
    ]
  },
  "part4": {
    title: "Part 4: key word transformation (fixed expressions, too / enough)",
    emoji: "🔄",
    topicId: "part4",
    items: [
      // too / enough
      { id: "kw1", text: "The server room is ___ hot for anyone to work in. (demasiado)", answers: ["too"] },
      { id: "kw2", text: "The laptop isn't powerful ___ to run the simulation.", answers: ["enough"] },
      { id: "kw3", text: "We don't have ___ time to finish the tests today. (suficiente, delante del sustantivo)", answers: ["enough"] },
      { id: "kw4", text: "The instructions were too complicated ___ me to follow.", answers: ["for"] },
      { id: "kw5", text: "The rack is too heavy for me to ___. (lift, ⚠️ sin repetir el objeto)", answers: ["lift"] },
      { id: "kw6", text: "There are too ___ alerts: nobody reads them any more.", answers: ["many"] },
      { id: "kw7", text: "He speaks English well ___ to give the talk.", answers: ["enough"] },
      { id: "kw8", text: "Part 4 — The office was so noisy that I couldn't concentrate. (TOO) → The office was ___ concentrate.", answers: ["too noisy for me to"] },
      { id: "kw9", text: "Part 4 — The bridge is too weak for heavy lorries. (STRONG) → The bridge ___ for heavy lorries.", answers: ["isn't strong enough", "is not strong enough"] },
      { id: "kw10", text: "Part 4 — The app is too slow to use in production. (ENOUGH) → The app ___ to use in production.", answers: ["isn't fast enough", "is not fast enough", "isn't quick enough", "is not quick enough"] },
      { id: "kw11", text: "Part 4 — The candidate doesn't have enough experience for the job. (TOO) → The candidate ___ for the job.", answers: ["is too inexperienced", "has too little experience"] },
      { id: "kw12", text: "Part 4 — It was such a short meeting that we couldn't decide anything. (TOO) → The meeting ___ to decide anything.", answers: ["was too short for us", "was too short"] },
      // expresiones fijas (5.5)
      { id: "kw13", text: "Part 4 — You should consider the time difference. (ACCOUNT) → You should ___ the time difference.", answers: ["take into account"] },
      { id: "kw14", text: "Part 4 — I'm not planning to change jobs. (INTENTION) → I ___ jobs.", answers: ["have no intention of changing"] },
      { id: "kw15", text: "Part 4 — It was hard for us to find the bug. (DIFFICULTY) → We ___ the bug.", answers: ["had difficulty finding", "had difficulty in finding"] },
      { id: "kw16", text: "Part 4 — You don't have to restart the server. (NEED) → There ___ the server.", answers: ["is no need to restart", "'s no need to restart"] },
      { id: "kw17", text: "Part 4 — The demo was going to start in a moment. (ABOUT) → The demo ___ start.", answers: ["was about to"] },
      { id: "kw18", text: "Part 4 — Who is responsible for the backups? (CHARGE) → Who ___ the backups?", answers: ["is in charge of"] },
      { id: "kw19", text: "Part 4 — Thirty companies participated in the hackathon. (PART) → Thirty companies ___ the hackathon.", answers: ["took part in"] },
      { id: "kw20", text: "Part 4 — You can decide which tool we use. (UP) → It ___ which tool we use.", answers: ["is up to you", "'s up to you"] },
      { id: "kw21", text: "Part 4 — The release will probably be late. (LIKELY) → The release ___ late.", answers: ["is likely to be"] },
      { id: "kw22", text: "Part 4 — We have no more disk space. (RUN) → We ___ disk space.", answers: ["have run out of", "'ve run out of"] },
      { id: "kw23", text: "Part 4 — The manager said the outage was my fault. (BLAMED) → The manager ___ the outage.", answers: ["blamed me for"] },
      { id: "kw24", text: "Part 4 — We had to cancel the launch; there was nothing else we could do. (CHOICE) → We ___ cancel the launch.", answers: ["had no choice but to"] },
      { id: "kw25", text: "Part 4 — It's the first time I've used Terraform. (NEVER) → I ___ Terraform before.", answers: ["have never used", "'ve never used"] },
      { id: "kw26", text: "Part 4 — I spent two hours configuring the VPN. (TOOK) → It ___ configure the VPN.", answers: ["took me two hours to"] },
      { id: "kw27", text: "Part 4 — She managed to fix the memory leak. (SUCCEEDED) → She ___ the memory leak.", answers: ["succeeded in fixing"] },
      { id: "kw28", text: "Part 4 — I still haven't decided about the course. (MIND) → I still haven't ___ about the course.", answers: ["made up my mind"] },
      { id: "kw29", text: "Part 4 — I'm excited about meeting the new team. (LOOKING) → I'm ___ the new team.", answers: ["looking forward to meeting"] },
      { id: "kw30", text: "Part 4 — I can't understand this error message. (SENSE) → I can't ___ this error message.", answers: ["make sense of"] },
      { id: "kw31", text: "Part 4 — Most of the team support remote work. (FAVOUR) → Most of the team ___ remote work.", answers: ["are in favour of", "is in favour of", "are in favor of", "is in favor of"] },
      { id: "kw32", text: "Part 4 — Working at night isn't strange for me any more. (USED) → I ___ at night.", answers: ["am used to working", "'m used to working", "have got used to working", "'ve got used to working"] },
      { id: "kw33", text: "We need to take the budget ___ account.", answers: ["into"] },
      { id: "kw34", text: "I have no intention ___ resigning.", answers: ["of"] },
      { id: "kw35", text: "There's no ___ to print it: I'll read it on screen. (no hace falta)", answers: ["need"] },
      { id: "kw36", text: "We had no choice ___ to roll back the release.", answers: ["but"] },
      // ejercicio en el chat del 2026-12-10
      { id: "kw37", text: "Part 4 — The meeting room is too small for the whole team. (ENOUGH) → The meeting room ___ for the whole team.", answers: ["isn't big enough", "is not big enough", "isn't large enough", "is not large enough"] },
      { id: "kw38", text: "Part 4 — \"I didn't delete the backup,\" said Tom. (DENIED) → Tom ___ the backup.", answers: ["denied deleting", "denied having deleted"] },
      { id: "kw39", text: "Part 4 — I started working here three years ago. (FOR) → I ___ three years.", answers: ["have worked here for", "'ve worked here for", "have been working here for", "'ve been working here for"] },
      { id: "kw40", text: "Part 4 — It's a pity I didn't check the logs before the release. (WISH) → I ___ the logs before the release.", answers: ["wish I had checked", "wish I'd checked"] },
      { id: "kw41", text: "Part 4 — Somebody will install the new servers next week. (BE) → The new servers ___ next week.", answers: ["will be installed"] },
      { id: "kw42", text: "Part 4 — Although the internet connection was slow, we finished the call. (DESPITE) → We finished the call ___ internet connection.", answers: ["despite the slow", "despite a slow", "despite our slow"] },
      { id: "kw43", text: "Part 4 — I'm sure Anna has already left the office: her laptop isn't here. (MUST) → Anna ___ the office already.", answers: ["must have left"] },
      { id: "kw44", text: "Part 4 — I find it hard to understand the new API. (DIFFICULTY) → I ___ the new API.", answers: ["have difficulty understanding", "have difficulty in understanding"] }
    ]
  },
  "verb-lists": {
    title: "Verb lists: which words take -ing and which take to",
    emoji: "📋",
    topicId: "verb-lists",
    items: [
      { id: "vl1", text: "The new intern admitted ___ (break) the build.", answers: ["breaking"] },
      { id: "vl2", text: "I can't help ___ (check) my email at weekends.", answers: ["checking"] },
      { id: "vl3", text: "I can't stand ___ (wait) for slow pipelines.", answers: ["waiting"] },
      { id: "vl4", text: "Our manager delayed ___ (announce) the reorganisation.", answers: ["announcing"] },
      { id: "vl5", text: "The vendor denied ___ (lose) our data.", answers: ["losing"] },
      { id: "vl6", text: "I dislike ___ (work) late on Fridays.", answers: ["working"] },
      { id: "vl7", text: "I really enjoy ___ (solve) tricky bugs.", answers: ["solving"] },
      { id: "vl8", text: "He finally gave up ___ (try) to fix the old printer.", answers: ["trying"] },
      { id: "vl9", text: "Can you imagine ___ (live) on Mars?", answers: ["living"] },
      { id: "vl10", text: "The job involves ___ (travel) to the client's offices.", answers: ["travelling", "traveling"] },
      { id: "vl11", text: "I miss ___ (work) with my old team.", answers: ["working"] },
      { id: "vl12", text: "They postponed ___ (launch) the new app.", answers: ["launching"] },
      { id: "vl13", text: "You should practise ___ (speak) English every day.", answers: ["speaking"] },
      { id: "vl14", text: "We can't risk ___ (deploy) without a backup.", answers: ["deploying"] },
      { id: "vl15", text: "We put off ___ (update) the servers until January.", answers: ["updating"] },
      { id: "vl16", text: "Carry on ___ (work): I'll be back in five minutes.", answers: ["working"] },
      { id: "vl17", text: "I don't feel like ___ (go) to the office today.", answers: ["going"] },
      { id: "vl18", text: "I don't mind ___ (answer) the phone.", answers: ["answering"] },
      { id: "vl19", text: "The client agreed ___ (pay) for the extra hours.", answers: ["to pay"] },
      { id: "vl20", text: "The system appears ___ (be) down.", answers: ["to be"] },
      { id: "vl21", text: "We arranged ___ (meet) the vendor on Monday.", answers: ["to meet"] },
      { id: "vl22", text: "Our team chose ___ (use) Terraform.", answers: ["to use"] },
      { id: "vl23", text: "You deserve ___ (get) a promotion.", answers: ["to get"] },
      { id: "vl24", text: "I expect ___ (finish) the migration this week.", answers: ["to finish"] },
      { id: "vl25", text: "The backup failed ___ (start) last night.", answers: ["to start"] },
      { id: "vl26", text: "I hope ___ (pass) the B2 exam in June.", answers: ["to pass"] },
      { id: "vl27", text: "I'm learning ___ (write) better emails in English.", answers: ["to write"] },
      { id: "vl28", text: "She offered ___ (help) me with the presentation.", answers: ["to help"] },
      { id: "vl29", text: "We're planning ___ (move) to the cloud next year.", answers: ["to move"] },
      { id: "vl30", text: "He pretended ___ (understand) the error message.", answers: ["to understand"] },
      { id: "vl31", text: "The new tool seems ___ (work) well.", answers: ["to work"] },
      { id: "vl32", text: "Developers tend ___ (forget) the documentation.", answers: ["to forget"] },
      { id: "vl33", text: "The client threatened ___ (cancel) the contract.", answers: ["to cancel"] },
      { id: "vl34", text: "We need ___ (update) the certificates before they expire.", answers: ["to update"] },
      { id: "vl35", text: "I'd like ___ (improve) my speaking.", answers: ["to improve"] },
      { id: "vl36", text: "The doctor advised me ___ (rest) more.", answers: ["to rest"] },
      { id: "vl37", text: "The company allows us ___ (work) from home on Fridays.", answers: ["to work"] },
      { id: "vl38", text: "My manager asked me ___ (prepare) the demo.", answers: ["to prepare"] },
      { id: "vl39", text: "The new law forces companies ___ (protect) user data.", answers: ["to protect"] },
      { id: "vl40", text: "They invited me ___ (give) a talk at the conference.", answers: ["to give"] },
      { id: "vl41", text: "Can you remind me ___ (renew) the domain?", answers: ["to renew"] },
      { id: "vl42", text: "Who taught you ___ (program)?", answers: ["to program"] },
      { id: "vl43", text: "She told us ___ (not / touch) the production database.", answers: ["not to touch"] },
      { id: "vl44", text: "I want you ___ (review) my pull request.", answers: ["to review"] },
      { id: "vl45", text: "My manager made me ___ (rewrite) the report. (⚠️ make + persona)", answers: ["rewrite"] },
      { id: "vl46", text: "The admin let us ___ (install) the new IDE. (⚠️ let + persona)", answers: ["install"] },
      { id: "vl47", text: "The server started ___ (fail) after the update. (vale cualquiera de las dos formas)", answers: ["failing", "to fail"] },
      { id: "vl48", text: "We'll continue ___ (support) the old version until June. (vale cualquiera de las dos formas)", answers: ["supporting", "to support"] },
      { id: "vl49", text: "I love ___ (work) with new technologies. (vale cualquiera de las dos formas)", answers: ["working", "to work"] },
      { id: "vl50", text: "I hate ___ (be) on call at weekends. (vale cualquiera de las dos formas)", answers: ["being", "to be"] },
      { id: "vl51", text: "I'll always remember ___ (work) on my first launch. (recuerdo del pasado)", answers: ["working"] },
      { id: "vl52", text: "Don't forget ___ (lock) your screen. (acuérdate de…)", answers: ["to lock"] },
      { id: "vl53", text: "Please stop ___ (send) me reminders: I've done it! (deja de)", answers: ["sending"] },
      { id: "vl54", text: "We stopped ___ (have) lunch and then continued the meeting. (paramos para)", answers: ["to have"] },
      { id: "vl55", text: "After the demo, he went on ___ (explain) the budget. (pasó a…)", answers: ["to explain"] },
      { id: "vl56", text: "He went on ___ (talk) for two hours. (siguió…)", answers: ["talking"] },
      { id: "vl57", text: "Taking the job means ___ (move) to Barcelona. (implica)", answers: ["moving"] },
      { id: "vl58", text: "I meant ___ (call) you, but I forgot. (tenía intención de)", answers: ["to call"] },
      { id: "vl59", text: "The server needs ___ (restart). (= necesita que lo reinicien)", answers: ["restarting", "to be restarted"] },
      { id: "vl60", text: "The team objected to ___ (work) on Saturdays.", answers: ["working"] },
      { id: "vl61", text: "I'm interested in ___ (learn) Go.", answers: ["learning"] },
      { id: "vl62", text: "She's very good at ___ (explain) complex ideas.", answers: ["explaining"] },
      { id: "vl63", text: "He insisted on ___ (check) every line of code.", answers: ["checking"] },
      { id: "vl64", text: "I apologise for ___ (be) late.", answers: ["being"] },
      { id: "vl65", text: "We kept the old server instead of ___ (buy) a new one.", answers: ["buying"] },
      { id: "vl66", text: "Read the error message before ___ (ask) for help.", answers: ["asking"] },
      { id: "vl67", text: "I'm thinking of ___ (change) teams.", answers: ["changing"] },
      { id: "vl68", text: "It's important ___ (test) before every release.", answers: ["to test"] },
      { id: "vl69", text: "Are you willing ___ (work) overtime this week?", answers: ["to work"] },
      { id: "vl70", text: "The new manager is ready ___ (make) changes.", answers: ["to make"] },
      { id: "vl71", text: "We had the chance ___ (visit) the launch site.", answers: ["to visit"] },
      { id: "vl72", text: "I spent the whole morning ___ (fix) the pipeline.", answers: ["fixing"] },
      { id: "vl73", text: "I had trouble ___ (connect) to the VPN.", answers: ["connecting"] },
      { id: "vl74", text: "Their decision ___ (close) the office surprised everyone.", answers: ["to close"] }
    ]
  },
  "past-modals": {
    title: "Past modals: modal + have + participle (must have, should have, could have…)",
    emoji: "🕰️",
    topicId: "past-modals",
    items: [
      { id: "pm1", text: "The lights are off. They ___ (go) home. (seguro que)", answers: ["must have gone"] },
      { id: "pm2", text: "Tom ___ (steal) the laptop: he was with me all evening. (imposible)", answers: ["can't have stolen", "couldn't have stolen", "cannot have stolen"] },
      { id: "pm3", text: "I don't know why she isn't here. She ___ (miss) the bus. (puede que)", answers: ["might have missed", "may have missed", "could have missed"] },
      { id: "pm4", text: "They ___ (not / receive) the invoice yet: the post is slow this week. (puede que no)", answers: ["might not have received", "may not have received"] },
      { id: "pm5", text: "You ___ (tell) me about the meeting! I waited for an hour. (deberías haber)", answers: ["should have told", "ought to have told"] },
      { id: "pm6", text: "We ___ (not / deploy) on Friday. Now we're working all weekend. (no deberíamos haber)", answers: ["shouldn't have deployed", "should not have deployed", "ought not to have deployed"] },
      { id: "pm7", text: "I ___ (finish) earlier, but I helped a colleague with a bug. (podría haber)", answers: ["could have finished"] },
      { id: "pm8", text: "You ___ (buy) a new cable: I had a spare one. (lo compraste y no hacía falta)", answers: ["needn't have bought", "need not have bought"] },
      { id: "pm9", text: "We ___ (wait) long: the bus came after two minutes. (no hizo falta esperar)", answers: ["didn't need to wait", "did not need to wait", "didn't have to wait", "did not have to wait"] },
      { id: "pm10", text: "Yesterday I ___ (work) until ten because of the outage. (obligación en el pasado)", answers: ["had to work"] },
      { id: "pm11", text: "The parcel was sent on Monday. It ___ (arrive) by now. (lo normal es que ya)", answers: ["should have arrived", "ought to have arrived"] },
      { id: "pm12", text: "You ___ (warn) me that the server was down! (reproche: podrías haber)", answers: ["could have warned", "might have warned"] },
      { id: "pm13", text: "If we had tested it, we ___ (find) the bug. (habríamos)", answers: ["would have found"] },
      { id: "pm14", text: "She ___ have forgotten the password: she wrote it down. (no puede ser que)", answers: ["can't", "couldn't", "cannot"] },
      { id: "pm15", text: "Everyone ___ have been tired after the release. (seguro que)", answers: ["must"] },
      { id: "pm16", text: "We should ___ tested it before the demo. (⚠️ nunca «of»)", answers: ["have"] },
      { id: "pm17", text: "Nobody answered. They ___ have been in a meeting, but I'm not sure. (puede que)", answers: ["might", "may", "could"] },
      { id: "pm18", text: "He ___ (be) at the office yesterday: it was closed for the holiday. (imposible)", answers: ["can't have been", "couldn't have been", "cannot have been"] },
      { id: "pm19", text: "Where's my phone? I ___ (leave) it in the meeting room. (quizá)", answers: ["might have left", "may have left", "could have left"] },
      { id: "pm20", text: "Be careful! You ___ (break) the screen. (casi pasa)", answers: ["could have broken", "might have broken"] },
      { id: "pm21", text: "Part 4 — I'm sure Laura sent the report. (MUST) → Laura ___ the report.", answers: ["must have sent"] },
      { id: "pm22", text: "Part 4 — It's impossible that he wrote this code. (CAN'T) → He ___ this code.", answers: ["can't have written", "cannot have written"] },
      { id: "pm23", text: "Part 4 — Perhaps the client didn't read our email. (MAY) → The client ___ our email.", answers: ["may not have read"] },
      { id: "pm24", text: "Part 4 — It was wrong of you to share the password. (SHOULDN'T) → You ___ the password.", answers: ["shouldn't have shared"] },
      { id: "pm25", text: "Part 4 — It wasn't necessary to print the slides, but I did. (NEEDN'T) → I ___ the slides.", answers: ["needn't have printed"] },
      { id: "pm26", text: "Part 4 — It was necessary for us to cancel the launch. (HAD) → We ___ the launch.", answers: ["had to cancel"] },
      { id: "pm27", text: "Part 4 — I was able to help him, but he didn't ask me. (COULD) → I ___ him, but he didn't ask me.", answers: ["could have helped"] },
      { id: "pm28", text: "Part 4 — Why didn't you tell me about the change? (OUGHT) → You ___ me about the change.", answers: ["ought to have told"] },
      { id: "pm29", text: "Part 4 — It's possible that the update caused the error. (MIGHT) → The update ___ the error.", answers: ["might have caused"] },
      { id: "pm30", text: "Part 4 — I expected the parcel to arrive yesterday. (SHOULD) → The parcel ___ yesterday.", answers: ["should have arrived"] }
    ]
  }
};
