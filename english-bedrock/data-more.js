// Bedrock English by TH.E: added layers of practice (P1 to adult). Original material © Christine Sebastian / Thinking Hack Education. All rights reserved, no copying.
// Authoring note: the key is always written first (a:0); the page shuffles options on screen.
// Item types: MCQ {q,o,a,e}; typed {t:1,q,acc:[accepted answers],e}; self-check {s:1,q,model,check:[...]}.
// Optional: p = passage (shown above), hl = text in the passage to highlight, pic = picture key, vis = visual text key, say = words read aloud.
(function(){
const M=(q,o,e,x)=>Object.assign({q,o,a:0,e},x||{});
const T=(q,acc,e,x)=>Object.assign({t:1,q,acc,e},x||{});
const S=(q,model,check,x)=>Object.assign({s:1,q,model,check},x||{});
const lv=n=>LEVELS.find(L=>L.name===n);
const add=(n,arr)=>{const L=lv(n);arr.forEach(t=>L.topics.push(t))};

/* ---------- PEBBLE: P1–P2 early layer ---------- */
const P='Early reading';
add('Pebble',[
{skill:P,big:1,title:"First sounds",explain:"Say the word out loud. Listen to the very first sound. Tap the letter that makes that sound. Grown-ups: tap <b>Read aloud</b> so your child can hear the word.",qs:[
 M("What sound does it start with?",["c","d","s"],"Cat starts with the c sound: c-at.",{pic:'cat',say:"Cat. What sound does cat start with?"}),
 M("What sound does it start with?",["d","b","p"],"Dog starts with the d sound: d-og.",{pic:'dog',say:"Dog. What sound does dog start with?"}),
 M("What sound does it start with?",["s","m","n"],"Sun starts with the s sound: s-un.",{pic:'sun',say:"Sun. What sound does sun start with?"}),
 M("What sound does it start with?",["f","v","h"],"Fish starts with the f sound: f-ish.",{pic:'fish',say:"Fish. What sound does fish start with?"}),
 M("What sound does it start with?",["b","d","p"],"Bus starts with the b sound: b-us.",{pic:'bus',say:"Bus. What sound does bus start with?"}),
 M("What sound does it start with?",["a","e","o"],"Apple starts with the a sound: a-pple.",{pic:'apple',say:"Apple. What sound does apple start with?"}),
 M("What sound does it start with?",["t","d","l"],"Tree starts with the t sound: t-ree.",{pic:'tree',say:"Tree. What sound does tree start with?"}),
 M("Which word rhymes with cat?",["hat","cup","sun"],"Cat and hat both end in -at.",{say:"Which word rhymes with cat? Hat, cup or sun?"}),
 M("Which word rhymes with sun?",["run","sit","cap"],"Sun and run both end in -un.",{say:"Which word rhymes with sun? Run, sit or cap?"}),
 M("Which word rhymes with dog?",["log","dig","bed"],"Dog and log both end in -og.",{say:"Which word rhymes with dog? Log, dig or bed?"})]},
{skill:P,big:1,title:"Sight words: spell it right",explain:"Some words do not sound the way they are spelt. We learn them by sight. Look carefully at each letter.",qs:[
 M("Which is spelt right?",["said","sed","siad"],"'Said' is a tricky word: s-a-i-d.",{say:"said"}),
 M("Which is spelt right?",["they","thay","tey"],"'They' is spelt t-h-e-y.",{say:"they"}),
 M("Which is spelt right?",["was","wos","woz"],"'Was' is spelt w-a-s, even though it sounds like 'woz'.",{say:"was"}),
 M("Which is spelt right?",["come","cum","kom"],"'Come' is spelt c-o-m-e.",{say:"come"}),
 M("Which is spelt right?",["what","wot","wat"],"'What' starts with w-h.",{say:"what"}),
 M("Which is spelt right?",["here","heer","hir"],"'Here' is spelt h-e-r-e.",{say:"here, as in come here"}),
 M("Which is spelt right?",["friend","frend","freind"],"'Friend' has an i before the e: f-r-i-e-n-d.",{say:"friend"}),
 M("Which is spelt right?",["school","skool","schol"],"'School' is spelt s-c-h-o-o-l.",{say:"school"}),
 M("Which is spelt right?",["there","thare","ther"],"'There' is spelt t-h-e-r-e.",{say:"there, as in over there"}),
 M("Which is spelt right?",["because","becos","becuase"],"'Because' is spelt b-e-c-a-u-s-e. Big elephants can always understand small elephants!",{say:"because"})]},
{skill:P,big:1,title:"Capital letters and full stops",explain:"A sentence starts with a <b>capital letter</b>. A telling sentence ends with a <b>full stop</b> (.). A question ends with a <b>question mark</b> (?). Names, days, months and the word <b>I</b> always have capital letters.",qs:[
 M("Which one is right?",["I like red apples.","i like red apples.","I like red apples"],"Start with a capital letter and end with a full stop."),
 M("Which one is right?",["My dog is big.","my dog is big.","My dog is big"],"Start with a capital letter and end with a full stop."),
 M("Which one is right?",["We go to school on Monday.","We go to school on monday.","we go to school on Monday."],"Days of the week, like Monday, have a capital letter."),
 M("Which word needs a capital letter? “My friend sam is kind.”",["sam","friend","kind"],"Sam is a name. Names have capital letters."),
 M("Which one is right?",["Ali lives in Singapore.","Ali lives in singapore.","ali lives in Singapore."],"Names of people and places have capital letters."),
 M("What goes at the end of a telling sentence?",["a full stop (.)","a comma (,)","nothing"],"A telling sentence ends with a full stop."),
 M("What goes at the end? “Where is my pencil”",["a question mark (?)","a full stop (.)","a comma (,)"],"It is asking something, so it needs a question mark."),
 M("Which one is right?",["The cat sat on the mat.","The Cat sat on the mat.","the cat sat on the mat."],"Only the first word needs a capital letter here."),
 M("Which one is right?",["Mei and I went to the park.","Mei and i went to the park.","mei and I went to the park."],"Names have capital letters, and so does the word I."),
 M("My birthday is in ___.",["May","may"],"Months, like May, always have a capital letter.")]},
{skill:P,big:1,title:"Build a sentence",explain:"Words go in a special order. Most sentences go: <b>who</b> + <b>does what</b> + <b>the rest</b>. <i>Tom kicked the ball.</i> Use <b>and</b> to add, <b>but</b> to show a difference and <b>because</b> to give a reason.",qs:[
 M("Which is a good sentence?",["The bird can fly.","Bird the can fly.","Can fly the bird."],"Who (the bird) + does what (can fly)."),
 M("Which is a good sentence?",["I eat rice.","I rice eat.","Eat rice I."],"Who (I) + does what (eat) + what (rice)."),
 M("Which is a good sentence?",["She has a red bag.","She has a bag red.","She red has a bag."],"Describing words like 'red' come before the thing: a red bag."),
 M("Which is a good sentence?",["We play in the park.","We in the park play.","Play we in the park."],"Who (we) + does what (play) + where (in the park)."),
 M("Which is a good sentence?",["Tom kicked the ball.","Tom the ball kicked.","Kicked Tom the ball."],"Who (Tom) + does what (kicked) + what (the ball)."),
 M("Which is a good sentence?",["Look at the big dog!","Look at the dog big!","Look the big at dog!"],"'Big' comes before 'dog': the big dog."),
 M("I have a cat. I have a dog. Join them.",["I have a cat and a dog.","I have a cat but a dog.","I have a cat because a dog."],"'And' adds one more thing."),
 M("I was sad ___ I lost my toy.",["because","and","so"],"'Because' gives the reason why I was sad."),
 M("I like milk ___ I do not like tea.",["but","because","so"],"'But' shows a difference: I like one, I do not like the other."),
 M("It was raining, ___ we stayed inside.",["so","but","because"],"'So' tells us what happened next as a result.")]},
{skill:P,big:1,title:"One or many",explain:"Add <b>-s</b> for more than one: <i>cat → cats</i>. Add <b>-es</b> after s, x, sh and ch: <i>box → boxes</i>. Some words change: <i>child → children, foot → feet, man → men</i>. Use <b>this</b> for one thing and <b>these</b> for many.",qs:[
 M("I see three ___.",["cats","cat","cates"],"Three means more than one, so we add -s: cats.",{pic:'cats3'}),
 M("one box, two ___",["boxes","boxs","box"],"Words ending in x add -es: boxes."),
 M("one bus, two ___",["buses","bus","buss"],"Words ending in s add -es: buses."),
 M("one apple, two ___",["apples","applees","apple"],"Most words just add -s: apples."),
 M("one brush, two ___",["brushes","brushs","brush"],"Words ending in sh add -es: brushes."),
 M("one child, two ___",["children","childs","childes"],"'Child' changes to 'children'."),
 M("one foot, two ___",["feet","foots","feets"],"'Foot' changes to 'feet'."),
 M("one man, two ___",["men","mans","mens"],"'Man' changes to 'men'."),
 M("___ is my pencil.",["This","These"],"One pencil, so we use 'this'."),
 M("___ are my shoes.",["These","This"],"Shoes are more than one, so we use 'these'.")]},
{skill:P,big:1,title:"In, on, under, next to",explain:"These words tell us <b>where</b> something is. Look at the picture carefully.",qs:[
 M("The ball is ___ the box.",["in","on","under"],"The ball is inside the box, so it is in the box.",{pic:'ball-in'}),
 M("The ball is ___ the box.",["on","in","under"],"The ball is on top of the box.",{pic:'ball-on'}),
 M("The ball is ___ the box.",["under","on","in"],"The ball is below the box, so it is under the box.",{pic:'ball-under'}),
 M("The ball is ___ the box.",["next to","on","in"],"The ball is beside the box, so it is next to the box.",{pic:'ball-next'}),
 M("The cat is ___ the box.",["in","under","next to"],"The cat is inside the box.",{pic:'cat-in'}),
 M("The cat is ___ the box.",["on","in","under"],"The cat is sitting on top of the box.",{pic:'cat-on'}),
 M("The cat is ___ the box.",["under","on","in"],"The cat is below the box.",{pic:'cat-under'}),
 M("The cat is ___ the box.",["next to","in","on"],"The cat is beside the box.",{pic:'cat-next'})]},
{skill:P,big:1,title:"Yesterday, today, tomorrow",explain:"<b>Yesterday</b> and <b>last</b> week: use the past, <i>I went, I played</i>.<br><b>Every day</b>: <i>I brush my teeth</i>.<br><b>Now</b> or <b>Look!</b>: <i>The baby is sleeping</i>.<br><b>Tomorrow</b> and <b>next</b> week: <i>I will go</i>.",qs:[
 M("Yesterday, I ___ to the zoo.",["went","go","going"],"'Yesterday' is in the past. Go becomes went."),
 M("Every day, I ___ my teeth.",["brush","brushed","brushing"],"'Every day' is a habit, so we use brush."),
 M("Look! The baby ___.",["is sleeping","sleep","slept"],"'Look!' means it is happening now: is sleeping."),
 M("Tomorrow, we ___ visit Grandma.",["will","did","was"],"'Tomorrow' is in the future, so we use will."),
 M("Last night, Mum ___ a cake.",["baked","bakes","bake"],"'Last night' is in the past: baked."),
 M("She ___ to school every day.",["walks","walk","walking"],"She + every day: walks, with an s."),
 M("Yesterday, it ___ very hot.",["was","is","will be"],"'Yesterday' is in the past: it was."),
 M("Now, the boys ___ football.",["are playing","played","plays"],"'Now' means it is happening at this moment: are playing."),
 M("Last week, I ___ my grandpa.",["saw","see","seeing"],"'Last week' is in the past. See becomes saw."),
 M("Next week, I ___ seven years old.",["will be","was","am being"],"'Next week' is in the future: will be.")]}
]);

/* ---------- GRAVEL: extra P3–P4 topics (from the expert review) ---------- */
add('Gravel',[
{skill:"Vocabulary",title:"Opposites and same meanings",qs:[
 M("Which word means the opposite of 'noisy'?",["quiet","loud","busy"],"Noisy and quiet are opposites."),
 M("Which word means the same as 'begin'?",["start","finish","stop"],"Begin and start mean the same."),
 M("The opposite of 'arrive' is ___.",["leave","reach","come"],"To arrive is to get somewhere; to leave is to go away."),
 M("Which word means the same as 'tiny'?",["very small","very big","very fast"],"Tiny means very small."),
 M("The opposite of 'generous' is ___.",["selfish","kind","helpful"],"A generous person shares; a selfish person does not."),
 M("Which word means the same as 'shout'?",["yell","whisper","mumble"],"To shout and to yell both mean to speak very loudly."),
 M("The canteen was so ___ that we could not find a seat.",["crowded","empty","clean"],"No seats means many people: crowded."),
 M("Which word means the same as 'scared'?",["frightened","brave","calm"],"Scared and frightened mean the same."),
 M("The opposite of 'ancient' is ___.",["modern","old","broken"],"Ancient means very old; modern means new and up to date."),
 M("Grandpa uses a ___ to sweep the floor.",["broom","ladle","stapler"],"We sweep with a broom.")]},
{skill:"Grammar",title:"Each, every, one of",explain:"<b>Each</b>, <b>every</b>, <b>everyone</b> and <b>one of</b> take a singular verb, even if a plural word comes after them.<br><i>Each of the boys <b>has</b> a ball. One of my friends <b>is</b> sick.</i>",qs:[
 M("Each of the pupils ___ a library card.",["has","have","having"],"'Each' means one at a time, so we use has."),
 M("Every child in the class ___ a turn.",["gets","get","are getting"],"'Every child' is singular: gets."),
 M("One of my pencils ___ missing.",["is","are","were"],"The verb goes with 'one', not 'pencils': is."),
 M("Everyone ___ ready for the spelling test.",["is","are","were"],"'Everyone' is singular: is."),
 M("Each of the cakes ___ a cherry on top.",["has","have","are"],"'Each' is singular: has."),
 M("One of the boys ___ a red cap.",["wears","wear","are wearing"],"The verb goes with 'one': wears."),
 M("Every day, each pupil ___ a book.",["reads","read","are reading"],"'Each pupil' is singular: reads."),
 M("Neither of the twins ___ durians.",["likes","like","are liking"],"'Neither of' takes a singular verb in exam English: likes.")]}
]);

/* ---------- SANDSTONE: PSLE paper formats ---------- */
const PS='For PSLE';
const GC1="Last Saturday, Aunt Rosnah took her nephews (1)____ a walk at a nature reserve. (2)____ they reached the treetop walk, the boys were already tired. Aunt Rosnah told them to rest (3)____ a while. Some monkeys (4)____ sitting on the railing nearby. Suddenly, one of them grabbed the packet of biscuits right (5)____ of Imran's hand! Imran was so shocked that he (6)____ not say a word.";
const GC2="Mei Xin has been learning to swim (7)____ she was six. At first, she was afraid of the water, (8)____ her coach was very patient. He showed her how to float on her back and (9)____ she should breathe. Now, Mei Xin swims (10)____ than most of her classmates. Next month, she (11)____ take part in her first competition. Her parents are very proud (12)____ her.";
const CC1="Smooth-coated otters have become a common (1)____ along Singapore's rivers. Not long ago, they had almost disappeared (2)____ the water was badly polluted. After the rivers were cleaned up, the otters slowly (3)____ back. Today, families of otters can (4)____ seen playing near the city centre. Although they look cute, people are advised not to (5)____ them, as otters may bite (6)____ they feel threatened.";
const CC2="On her way home, Priya found a wallet lying (7)____ the pavement. Inside were some cash and an identity card. She knew she (8)____ not keep it, so she brought it to the neighbourhood police centre. The officer thanked her and (9)____ down her name and phone number. A week later, the owner called to thank her. He said that without her help, he (10)____ have had to replace all his cards. Priya felt proud that she had done the (11)____ thing. Her mother reminded her that honesty is always the best (12)____.";
add('Sandstone',[
{skill:PS,title:"PSLE: Grammar MCQ",explain:"Read the whole sentence before you choose. Look for clue words: time words (<i>since, tomorrow</i>), the real subject (<i>Each of…, Neither… nor…</i>) and the tense of the other verb.",qs:[
 M("Neither the coach nor the players ___ happy with the result.",["were","was","is","has been"],"With 'neither… nor', the verb agrees with the nearer subject, 'the players' (plural): were."),
 M("Each of the pupils ___ given a worksheet.",["was","were","are","have"],"'Each' is singular, and the sentence is in the past: was."),
 M("The tickets for the concert ___ sold out by noon.",["had been","has been","was","is"],"'Tickets' is plural, and 'by noon' points to a finished past moment: had been."),
 M("Jun Hao, together with his cousins, ___ going to the zoo tomorrow.",["is","are","were","have"],"'Together with his cousins' is extra information. The subject is Jun Hao (one person): is."),
 M("If it ___ tomorrow, sports day will be postponed.",["rains","rained","will rain","raining"],"In a first conditional, the 'if' part uses the present simple: rains."),
 M("Mrs Tan asked us ___ we had finished our homework.",["whether","that","what","which"],"A reported yes/no question uses 'whether' (or 'if')."),
 M("The girl ___ bag was stolen reported it to the police.",["whose","who","whom","which"],"'Whose' shows the bag belongs to the girl."),
 M("She has lived in Tampines ___ 2019.",["since","for","from","in"],"Use 'since' with a starting point in time."),
 M("You have finished your project, ___?",["haven't you","didn't you","don't you","have you"],"A positive statement with 'have' takes the negative tag 'haven't you?'."),
 M("Ravi is ___ runner in the class.",["the fastest","faster","the most fast","fast"],"Comparing one with the whole class needs the superlative: the fastest."),
 M("We have run out ___ sugar.",["of","from","with","off"],"The phrase is 'run out of'."),
 M("Hardly ___ the bell rung when the pupils rushed out.",["had","has","did","was"],"'Hardly' at the start is followed by 'had' + subject + past participle: Hardly had the bell rung…"),
 M("There ___ a lot of furniture in the new flat.",["is","are","were","have"],"'Furniture' is uncountable, so it takes a singular verb: is."),
 M("The scissors ___ on the table.",["are","is","was","has"],"'Scissors' is always plural: are.")]},
{skill:PS,title:"PSLE: Vocabulary MCQ",explain:"Read the whole sentence and find the <b>clue</b> that tells you the meaning. Then try each option in the blank and ask: does the sentence still make sense?",qs:[
 M("The hikers were ___ after walking for six hours in the sun.",["exhausted","energetic","curious","delighted"],"Six hours in the sun would make them very tired: exhausted."),
 M("The thief tried to ___ the police by hiding in a crowd.",["evade","invade","pursue","confront"],"To evade is to escape or avoid. Hiding helps you evade."),
 M("Mother was ___ when she saw the broken vase; she could not believe her eyes.",["aghast","amused","relieved","bored"],"'Could not believe her eyes' at a broken vase shows shock and horror: aghast."),
 M("The teacher gave such a ___ explanation that everyone understood at once.",["lucid","vague","lengthy","careless"],"Everyone understood at once, so it was very clear: lucid."),
 M("The old bridge was ___ and had to be closed for repairs.",["unstable","sturdy","elegant","spacious"],"A bridge that needs closing is not safe or steady: unstable."),
 M("Despite the heavy rain, the team was ___ to finish the race.",["determined","reluctant","afraid","unwilling"],"'Despite the rain' shows they would not give up: determined."),
 M("The baby's cries were so ___ that the neighbours could hear them.",["shrill","faint","gentle","soft"],"Cries heard by neighbours are high and piercing: shrill."),
 M("Mr Lim is a ___ man who always gives to those in need.",["generous","stingy","selfish","greedy"],"Someone who always gives is generous."),
 M("The rumour ___ quickly through the school.",["spread","scattered","sprinkled","stretched"],"News and rumours spread."),
 M("“Handle the glass with care; it is fragile.” Fragile means ___.",["easily broken","very heavy","expensive","old"],"'Handle with care' is the clue: fragile means easily broken."),
 M("The loud ___ of the fire alarm sent everyone running outside.",["blare","whisper","rustle","murmur"],"A fire alarm makes a loud, harsh sound: a blare."),
 M("After weeks of practice, Siti's piano playing showed great ___.",["improvement","decline","hesitation","confusion"],"Practice leads to improvement."),
 M("The detective found a ___ that helped him solve the case.",["clue","queue","crew","cue"],"A clue is a piece of information that helps solve a mystery.")]},
{skill:PS,title:"PSLE: Grammar cloze",explain:"In the paper you choose each word from a box. Here, each blank gives you four words from the box. Read the <b>whole passage</b> first, then the sentence around the blank.",qs:[
 M("Blank (1): which word fits?",["for","at","with","by"],"We say 'took someone for a walk'.",{p:GC1,hl:"(1)____"}),
 M("Blank (2): which word fits?",["By the time","Unless","Although","Because"],"'Already' tells us the boys were tired when they got there: By the time."),
 M("Blank (3): which word fits?",["for","since","during","until"],"'Rest for a while' shows a length of time."),
 M("Blank (4): which word fits?",["were","was","is","has"],"'Some monkeys' is plural and the story is in the past: were."),
 M("Blank (5): which word fits?",["out","off","away","from"],"The phrase is 'out of someone's hand'."),
 M("Blank (6): which word fits?",["could","can","will","must"],"The story is in the past, so 'could not say' fits."),
 M("Blank (7): which word fits?",["since","for","when","while"],"'Has been learning… since she was six' gives the starting point.",{p:GC2,hl:"(7)____"}),
 M("Blank (8): which word fits?",["but","so","because","or"],"Being afraid and having a patient coach contrast: but."),
 M("Blank (9): which word fits?",["how","what","which","who"],"He showed her the way to breathe: how she should breathe."),
 M("Blank (10): which word fits?",["faster","fastest","fast","more fast"],"'Than' needs the comparative: faster."),
 M("Blank (11): which word fits?",["will","would","was","has"],"'Next month' is the future: will take part."),
 M("Blank (12): which word fits?",["of","with","at","for"],"We say 'proud of someone'.")].map((q,i)=>i<6?Object.assign({p:GC1,hl:'('+(i+1)+')____'},q,{p:GC1,hl:'('+(i+1)+')____'}):Object.assign(q,{p:GC2,hl:'('+(i+1)+')____'}))},
{skill:PS,typed:1,title:"PSLE: Editing (spelling and grammar)",explain:"The <u><b>underlined</b></u> word is wrong. Type the correct word. Check the tense, the subject (one or many) and the spelling.",qs:[
 T("We *recieved* a letter from the school.",["received"],"'I before e, except after c': received."),
 T("The weather was *beautifull* on Sunday.",["beautiful"],"The ending -ful has only one l: beautiful."),
 T("My brother is *definately* coming to the party.",["definitely"],"Think of 'finite': de-fin-ite-ly."),
 T("She was *embarassed* when she tripped on stage.",["embarrassed"],"Embarrassed has double r and double s."),
 T("The *libary* closes at nine o'clock.",["library"],"Library has two r's: li-brar-y."),
 T("We had a *seperate* table for the children.",["separate"],"There is 'a rat' in sep-a-rat-e."),
 T("Yesterday, Ahmad *buy* a new pair of shoes.",["bought"],"'Yesterday' needs the past tense: bought."),
 T("The boys *was* playing chess when it started to rain.",["were"],"'The boys' is plural: were."),
 T("She has *went* to the market.",["gone"],"After 'has', use the past participle: gone."),
 T("Each of the girls *have* a locker.",["has"],"'Each' is singular: has."),
 T("He ran *quick* to catch the bus.",["quickly"],"To describe how he ran, we need the adverb: quickly."),
 T("There are many *childs* in the playground.",["children"],"The plural of child is children."),
 T("I have never *saw* such a big durian.",["seen"],"After 'have', use the past participle: seen."),
 T("If I *will see* him, I will tell him.",["see"],"In the 'if' part of a first conditional, use the present simple: If I see him.")]},
{skill:PS,typed:1,title:"PSLE: Comprehension cloze",explain:"Type <b>one word</b> for each blank. Read the whole passage first. Ask: what kind of word is missing (a verb, a joining word, a preposition)? Any word that fits the grammar and the meaning is accepted.",qs:[
 T("Blank (1): type one word.",["sight","feature"],"'A common sight' means something you often see.",{p:CC1,hl:"(1)____"}),
 T("Blank (2): type one word.",["because","as","since"],"The polluted water is the reason they disappeared.",{p:CC1,hl:"(2)____"}),
 T("Blank (3): type one word.",["came","swam","moved","crept"],"The otters came back. (Not 'returned': 'returned back' repeats itself.)",{p:CC1,hl:"(3)____"}),
 T("Blank (4): type one word.",["be"],"After 'can', the passive needs 'be': can be seen.",{p:CC1,hl:"(4)____"}),
 T("Blank (5): type one word.",["touch","feed","approach","disturb","chase","pat","corner","provoke","pet","hold"],"People are told not to touch or disturb the otters.",{p:CC1,hl:"(5)____"}),
 T("Blank (6): type one word.",["if","when","whenever","once"],"Otters bite if they feel threatened: a condition.",{p:CC1,hl:"(6)____"}),
 T("Blank (7): type one word.",["on","upon"],"Something lies on the pavement.",{p:CC2,hl:"(7)____"}),
 T("Blank (8): type one word.",["could","should","must"],"She knew it was wrong to keep it: she could not / should not keep it.",{p:CC2,hl:"(8)____"}),
 T("Blank (9): type one word.",["wrote","took","jotted","noted","put"],"The officer wrote down her details.",{p:CC2,hl:"(9)____"}),
 T("Blank (10): type one word.",["would","might"],"'Would have had to' shows what would have happened without her help.",{p:CC2,hl:"(10)____"}),
 T("Blank (11): type one word.",["right","honest","correct"],"She did the right thing.",{p:CC2,hl:"(11)____"}),
 T("Blank (12): type one word.",["policy"],"The saying is 'Honesty is the best policy'.",{p:CC2,hl:"(12)____"})]},
{skill:PS,typed:1,title:"PSLE: Synthesis and transformation",explain:"Rewrite as <b>one sentence</b> using the word given. Keep the meaning the same. Type the <b>whole sentence</b>. Capital letters and spacing do not matter here, but in the real paper spelling and punctuation do.",qs:[
 T("Ali was tired. He continued running. (Begin: Although…)",["Although Ali was tired, he continued running.","Although Ali was tired, he still continued running.","Although he was tired, Ali continued running.","Although he was tired, Ali still continued running."],"'Although' joins two contrasting ideas. Do not add 'but'."),
 T("The weather was bad. The match went on. (Begin: Despite…)",["Despite the bad weather, the match went on.","Despite the weather being bad, the match went on.","Despite the bad weather, the match still went on."],"'Despite' is followed by a noun phrase (the bad weather), not a full sentence."),
 T("Sarah plays the piano. She also plays the violin. (Begin: Not only…)",["Not only does Sarah play the piano, but she also plays the violin.","Not only does Sarah play the piano but also the violin.","Not only does Sarah play the piano, but she plays the violin as well."],"'Not only' at the start needs 'does' + subject + verb: Not only does Sarah play…"),
 T("“I will finish the project tomorrow,” said Ken. (Begin: Ken said that…)",["Ken said that he would finish the project the next day.","Ken said that he would finish the project the following day."],"In reported speech: I → he, will → would, tomorrow → the next day."),
 T("“Where do you live?” the teacher asked Mei. (Begin: The teacher asked Mei…)",["The teacher asked Mei where she lived.","The teacher asked Mei where she was living.","The teacher asked Mei where she lived now."],"A reported question uses statement order with no question mark: where she lived."),
 T("The cake was baked by my grandmother. (Begin: My grandmother…)",["My grandmother baked the cake.","My grandmother made the cake.","My grandmother baked the cake for us."],"Passive to active: the doer becomes the subject."),
 T("Someone stole my bicycle last night. (Begin: My bicycle…)",["My bicycle was stolen last night.","My bicycle was stolen by someone last night."],"Active to passive: was + past participle (stolen)."),
 T("Hui Min is taller than Ying. (Use: not as)",["Ying is not as tall as Hui Min.","Ying is not as tall as Hui Min is."],"'Not as… as' compares: Ying is not as tall as Hui Min."),
 T("You must study hard. Otherwise, you will not pass the test. (Begin: Unless…)",["Unless you study hard, you will not pass the test.","Unless you study hard, you will fail the test."],"'Unless' means 'if… not'. Do not add another 'not' to the first part."),
 T("The boy is my cousin. He won the spelling bee. (Use: who)",["The boy who won the spelling bee is my cousin.","My cousin is the boy who won the spelling bee.","The boy, who won the spelling bee, is my cousin."],"'Who' joins information about the boy."),
 T("The box was very heavy. I could not lift it. (Use: too)",["The box was too heavy for me to lift.","The box was too heavy to lift.","The box was too heavy for me to carry."],"too + adjective + for someone + to + verb: too heavy for me to lift."),
 T("As soon as the bell rang, the pupils left. (Begin: No sooner…)",["No sooner had the bell rung than the pupils left.","No sooner had the bell rung than the pupils left the classroom.","No sooner had the bell rung than the pupils had left."],"No sooner had… than…: note 'rung' and 'than' (not 'when')."),
 T("The bag is mine. It has a red tag. (Use: which)",["The bag which has a red tag is mine.","The bag that has a red tag is mine.","Mine is the bag which has a red tag."],"'Which' joins information about a thing."),
 T("She was ill. She did not go to school. (Begin: Because…)",["Because she was ill, she did not go to school.","Because she was ill, she didn't go to school.","Because she was ill, she stayed away from school.","Because she was ill she did not go to school."],"'Because' introduces the reason."),
 T("It is a pity that I cannot swim. (Begin: I wish…)",["I wish I could swim.","I wish that I could swim."],"After 'I wish', move back one tense: can → could.")]},
{skill:PS,title:"PSLE: Visual text comprehension",explain:"Look at the poster first. Ask: <b>who</b> made it, <b>who</b> is it for and <b>what</b> does it want people to do? Then read each question and find the exact part of the poster that answers it.",qs:[
 M("What is the main purpose of the poster?",["to persuade people to come to an eco-friendly fair","to sell new clothes","to advertise a shop","to report a news story"],"Everything on the poster invites people to the Greenhill Green Fair."),
 M("Who can join the Plant-a-Seed workshop?",["children aged 7 to 12","adults only","everyone","children under 7"],"The poster says 'For children aged 7–12'."),
 M("How much does it cost to enter the fair?",["nothing, it is free","$5","$2","$10"],"The poster says 'Free entry'. The $5 is only for the workshop."),
 M("Sam is 6 years old. What can he NOT do?",["join the Plant-a-Seed workshop","enter the fair","listen to Story Time","visit the Swap Corner with his mum"],"The workshop is only for ages 7–12."),
 M("How many items can one person bring to the Swap Corner?",["up to five","any number","exactly five","only one"],"'Max 5 items' means five or fewer."),
 M("Which item can NOT go to the e-waste booth?",["a washing machine","an old phone","used batteries","a broken tablet"],"The poster says 'No large appliances'. A washing machine is a large appliance."),
 M("Why does the poster say “Come early!”?",["The first 50 visitors get a free tote bag.","The fair ends at noon.","The workshop is at 9 a.m.","Entry is free only before 10 a.m."],"The starburst says the first 50 visitors get a free tote bag."),
 M("By when must children be registered for the workshop?",["10 June","13 June","7 June","12 June"],"'Register online by 10 June'."),
 M("Based on the poster, 'upcycling' most likely means ___.",["turning old things into something new and useful","riding a bicycle uphill","throwing old things away","buying new things"],"The talk's subtitle says 'give old things a new life'."),
 M("“Swap, don't shop!” encourages people to ___.",["exchange items instead of buying new ones","shop at the fair","throw away old clothes","buy cheap clothes"],"To swap is to exchange."),
 M("What must clothes brought for swapping be?",["washed","brand new","bought this year","folded in a bag"],"The poster says 'washed, please!'."),
 M("Mrs Lee and her son arrive at 1.30 p.m. Which event can they still attend?",["the Upcycling Talk","the Plant-a-Seed workshop","Story Time"],"The workshop (10–11 a.m.) and Story Time (11 a.m.–12 p.m.) are over. The talk is at 2 p.m.")].map(q=>Object.assign(q,{vis:'fair'}))}
]);

/* ---------- LIMESTONE: Sec 1–2 (G1 foundations, G3 stretch) ---------- */
const SF='Sec 1–2 foundations', SX='Sec 1–2 stretch';
add('Limestone',[
{skill:SF,title:"Subject–verb agreement",explain:"Find the <b>real subject</b>, then match the verb. Ignore extra phrases like <i>of the students</i> or <i>along with her friends</i>.<br><i>The list of CCAs <b>is</b>… · Everyone <b>wants</b>… · Mathematics <b>is</b>…</i>",qs:[
 M("The list of CCA activities ___ on the notice board.",["is","are","were"],"The subject is 'the list' (one list): is."),
 M("My friends and I ___ bubble tea after school on Fridays.",["buy","buys","is buying"],"'My friends and I' is plural: buy."),
 M("Everyone in the class ___ to pass NAPFA.",["wants","want","are wanting"],"'Everyone' takes a singular verb: wants."),
 M("The news about the exam results ___ good.",["is","are","were"],"'News' is uncountable and singular: is."),
 M("Mathematics ___ my favourite subject.",["is","are","were"],"Subjects ending in -s, like Mathematics, are singular."),
 M("One of my classmates ___ to Japan in June.",["is going","are going","go"],"The subject is 'one': is going."),
 M("The captain, along with her teammates, ___ practising for the finals.",["is","are","were"],"'Along with her teammates' is extra. The subject is 'the captain': is."),
 M("Neither Ryan nor Ben ___ finished his homework.",["has","have","are"],"Two singular subjects with 'neither… nor' take a singular verb: has."),
 M("There ___ two new students in our class this term.",["are","is","was"],"'Two new students' is plural: are."),
 M("Ten dollars ___ too much for a keychain.",["is","are","were"],"An amount of money is treated as one sum: is.")]},
{skill:SF,title:"Keeping tenses steady",explain:"Choose one time frame and stay in it. If a story is in the past, keep the verbs in the past unless something changes the time.<br><i>I <b>went</b> to the mall and <b>met</b> my friends.</i>",qs:[
 M("Yesterday, I went to the mall and ___ my friends.",["met","meet","meets"],"'Yesterday' and 'went' are past, so 'met'."),
 M("These days, our CCA ___ at 3 p.m. every Friday.",["starts","started","starting"],"'These days' and 'every Friday' describe a present habit: starts."),
 M("When the teacher walked in, we ___ our project.",["were discussing","are discussing","discuss"],"An action in progress in the past: were discussing."),
 M("I ___ my homework, so I can play now.",["have finished","will finish","finish"],"A finished action that matters now: have finished."),
 M("By the time we arrived, the movie ___.",["had started","has started","starts"],"It started before we arrived, both in the past: had started."),
 M("She opened the door and ___ inside.",["stepped","steps","will step"],"Keep the sequence in the past: opened… stepped."),
 M("Nowadays, he usually ___ the MRT to school.",["takes","took","taking"],"'Nowadays' shows a present habit: takes."),
 M("Last term, our class ___ the inter-class quiz.",["won","wins","has won"],"'Last term' is a finished past time, so use the past simple: won."),
 M("I will call you when I ___ home.",["get","will get","got"],"After 'when' about the future, use the present simple: get."),
 M("While I ___ for the bus, it started to rain.",["was waiting","am waiting","wait"],"A longer past action interrupted by a shorter one: was waiting.")]},
{skill:SF,title:"Linking ideas clearly",explain:"Connectors show how ideas link.<br><b>Contrast:</b> but, although, however · <b>Result:</b> so, as a result, therefore · <b>Reason:</b> because · <b>Purpose:</b> so that · <b>Condition:</b> unless, in case · <b>Order:</b> first, next, finally",qs:[
 M("I wanted to join the choir, ___ the auditions were already full.",["but","because","so"],"Wanting to join and the auditions being full contrast: but."),
 M("She revised every evening. ___, she did well in her test.",["As a result","However","Although"],"Doing well is the result of revising."),
 M("___ it was raining, we still went to the beach.",["Although","Because","So"],"'Still' shows contrast: Although."),
 M("Bring an umbrella ___ it rains.",["in case","so that","although"],"'In case' means as a precaution against something that may happen."),
 M("He trained every day ___ he could make the school team.",["so that","although","unless"],"'So that' shows purpose."),
 M("You cannot enter the lab ___ you wear covered shoes.",["unless","because","so"],"'Unless' means 'if… not'."),
 M("The canteen was full. ___, we ate in the classroom.",["Therefore","However","Although"],"Eating in the classroom is the result: Therefore."),
 M("I enjoy Science. ___, my best subject is English.",["However","Therefore","Because"],"The second idea contrasts with the first: However."),
 M("First, read the questions. ___, read the passage.",["Next","Although","Because"],"'Next' shows order."),
 M("Some students take the bus, ___ others walk.",["while","because","unless"],"'While' can show contrast between two groups.")]},
{skill:SX,title:"Tone, figures of speech and precise words",explain:"Stretch practice for confident learners. <b>Tone</b> is the writer's attitude. <b>Metaphor</b> says something <i>is</i> something else; a <b>simile</b> uses <i>like</i> or <i>as</i>; <b>personification</b> gives human actions to things.",qs:[
 M("“Oh, ___,” she said, rolling her eyes. “Another group project.” Which word shows she is annoyed?",["great","sadly","thankfully"],"Said with rolled eyes, 'great' is sarcastic: it means the opposite."),
 M("The writer calls the queue 'endless'. This mainly suggests the queue was ___.",["very long","moving fast","quiet","well organised"],"'Endless' exaggerates how long it was."),
 M("Which sentence is the most formal?",["We regret to inform you that the event has been cancelled.","Sorry, the event's off.","The event is kind of cancelled."],"Formal writing avoids contractions and casual phrases."),
 M("“The classroom was a furnace.” This is ___.",["a metaphor","a simile","personification"],"It says the classroom IS a furnace, without 'like' or 'as'."),
 M("“The wind whispered through the trees.” This is ___.",["personification","a simile","a metaphor"],"Wind cannot really whisper; that is a human action."),
 M("Which word best describes walking slowly and tiredly?",["trudged","walked","went"],"'Trudged' means walked slowly and heavily, as if tired."),
 M("“She agreed reluctantly.” Reluctantly means ___.",["unwillingly","happily","quickly"],"Reluctantly means unwillingly."),
 M("Which sentence shows the strongest certainty?",["The results will definitely improve.","The results might improve.","The results could possibly improve."],"'Will definitely' is certain; 'might' and 'could possibly' are not."),
 M("Which sentence correctly combines “She finished her homework. She went to bed.”?",["Having finished her homework, she went to bed.","Having finish her homework, she went to bed.","Finished her homework, she went to bed."],"'Having + past participle' shows the first action was completed."),
 M("Which sentence is correct?",["Walking to school, I saw a rainbow.","Walking to school, a rainbow appeared.","Walking to school, the rainbow was seen."],"The person walking must be the subject straight after the comma. A rainbow cannot walk.")]}
]);

/* ---------- GRANITE: Sec 3–4, the SEC from 2027 ---------- */
const SE='For SEC';
const ANU="The Last Stall\n\nFor thirty years, Mr Krishnan had opened his drinks stall at six every morning. The regulars said they could set their watches by the rattle of his shutters. But this morning, the shutters stayed down until nearly eight.\n\nWhen they finally rose, it was not Mr Krishnan behind the counter but his granddaughter, Anu, who had never made a cup of teh in her life. She fumbled with the pulling jug, and a brown arc of tea splashed across the counter. Somebody laughed. Anu's ears burned.\n\n“Ah girl, slower,” said Uncle Chan, who had ordered the same kopi-o for as long as anyone could remember. “Your grandfather also spilled, last time. Nobody is born knowing.”\n\nAnu looked at him, surprised. She had always imagined her grandfather arriving in the world with a jug in each hand.\n\nBy ten o'clock her arms ached and the floor was sticky, but the queue had not shrunk. Not one of the regulars had walked away to the stall next door, though its coffee was cheaper and its uncle faster. They waited, scrolling on their phones and pretending not to watch, the way people pretend not to watch a child taking its first steps.\n\nThat evening, she visited her grandfather in the ward. “How many cups?” he asked, his voice thin.\n\n“Not enough,” she said.\n\nHe smiled as if she had given him the right answer.";
const SLEEP="Why Teenagers Need More Sleep\n\n[1] Many teenagers sleep fewer than seven hours on school nights, although experts generally recommend eight to ten. One reason is biological: during adolescence, the body releases the sleep hormone melatonin later at night, so teenagers naturally feel alert until late. Another is the heavy use of phones in bed; bright screens and endless notifications keep the brain busy just when it should be winding down. Homework and CCA commitments also push bedtimes later.\n\n[2] The effects of too little sleep are serious. Tired students find it harder to concentrate and to remember what they learn, which can affect their results. Lack of sleep is also linked to low mood and irritability. Some studies suggest that sleep-deprived teenagers catch colds more easily, as their immune systems are weaker.\n\n[3] There are simple ways to sleep better. Keeping phones out of the bedroom removes a major distraction. Going to bed and waking up at similar times every day, even at weekends, helps the body keep a steady rhythm. Finally, avoiding caffeinated drinks such as coffee and some bubble teas in the afternoon makes it easier to fall asleep.\n\nTask: summarise the effects of too little sleep and the ways to sleep better (paragraphs 2 and 3).";
const SWA="Task: Your school's Environment Club wants to reduce food waste in the canteen. As the club's secretary, write an email to the Principal, Mrs Goh, proposing a 'Clean Plate Week'. In your email, you should: explain the problem, describe two activities for the week, and ask for approval and a small budget.";
const SWB="Task: Your Residents' Committee is asking residents for ideas to make the void deck of your block more welcoming. Write a proposal to the committee suggesting two improvements and explaining how they would help residents.";
add('Granite',[
{skill:SE,typed:1,title:"SEC: Editing",explain:"Each line has one error. The <u><b>underlined</b></u> word or words are wrong. Type the correction. Common traps: the real subject, verb forms and tenses, word forms (<i>affect/effect</i>), gerunds after prepositions (<i>look forward to meeting</i>) and comparatives. (Spelling is marked in other tasks, not here.)",qs:[
 T("The number of students who *takes* the bus has increased.",["take","who take"],"'Who' refers to 'students' (plural): who take. 'The number… has' is correct."),
 T("Each of the volunteers *were* thanked by the principal.",["was"],"'Each' is singular: was."),
 T("She has been working here *since* five years.",["for"],"Use 'for' with a length of time."),
 T("If he *would have* studied harder, he would have passed the paper.",["had studied","had"],"Third conditional: if + past perfect (had studied), would have + past participle in the result clause."),
 T("*Despite of* the rain, the event continued.",["despite","in spite of"],"'Despite' never takes 'of'. (You can say 'in spite of'.)"),
 T("He apologised for *break* the window.",["breaking"],"After a preposition (for), use the -ing form: breaking."),
 T("The new policy will *effect* everyone in the school.",["affect"],"'Affect' is the verb (to influence). 'Effect' is usually the noun."),
 T("She suggested *to go* to the library after school.",["going","that we go","that they go"],"After 'suggest', use the -ing form (suggested going) or a that-clause (suggested that we go), not the to-infinitive."),
 T("*Their* going to the beach after the exams.",["they're","they are"],"'They're' is short for 'they are'. 'Their' shows belonging."),
 T("I look forward to *meet* you.",["meeting"],"In 'look forward to', 'to' is a preposition: look forward to meeting."),
 T("The council has *rose* the parking fees.",["raised"],"'Raise' takes an object (raise the fees). 'Rise' does not."),
 T("*Less* people attended this year's carnival.",["fewer"],"Use 'fewer' with things you can count, like people."),
 T("Yesterday, she *lay* the book on the table.",["laid","put","placed"],"To put something down is 'lay', past tense 'laid'. 'Lay' is the past of 'lie'."),
 T("My sister is *more taller* than I am.",["taller"],"'Taller' is already a comparative form. Do not add 'more' to it.")]},
{skill:SE,title:"SEC: Situational writing (PACT planning)",explain:"Before you write, plan with <b>PACT</b>:<br><b>P</b>urpose: what must this piece achieve?<br><b>A</b>udience: who reads it, and what is your relationship?<br><b>C</b>ontext: what situation are you in, and what facts must you use?<br><b>T</b>one: formal or informal? respectful, persuasive, friendly?<br>Then tick off every content point the task lists.",qs:[
 M("Read the task. What is the main purpose of the email?",["to propose an event and ask for approval","to complain about the canteen","to tell a story about lunch","to thank the principal"],"The task says 'proposing' and 'ask for approval'.",{p:SWA}),
 M("Who is the audience?",["the Principal","the club members","the canteen vendors","all students"],"The email is to the Principal, Mrs Goh.",{p:SWA}),
 M("Which tone fits best?",["formal and respectful","casual and chatty","angry","jokey"],"A student writing to a principal should be formal and respectful.",{p:SWA}),
 M("Which is the best greeting?",["Dear Mrs Goh,","Hi Principal!","Hey Mrs Goh,","To whom it may concern,"],"You know her name, so use 'Dear Mrs Goh,'.",{p:SWA}),
 M("Which is the best subject line?",["Proposal: Clean Plate Week in the canteen","Hello","URGENT!!! Food waste","Please read this"],"A clear subject line says exactly what the email is about.",{p:SWA}),
 M("Which content is NOT needed?",["your own favourite canteen dishes","the problem of food waste","two activities for the week","a request for approval and a budget"],"Only include what the task asks for. Your favourite dishes do not help the proposal.",{p:SWA}),
 M("Which sentence best asks for approval?",["I would be grateful if you could approve Clean Plate Week and a budget of $150.","Approve it now please.","You must give us money.","Let me know if can."],"It is polite, clear and specific (it names the amount)." ,{p:SWA}),
 M("Which is the best ending?",["Yours sincerely, followed by your name and role (Secretary, Environment Club)","Bye!","Love,","Cheers,"],"In a formal email to someone you named, end with 'Yours sincerely' and your name and role.",{p:SWA}),
 M("What is the main purpose of this proposal?",["to persuade the committee to make two improvements","to complain about neighbours","to describe your flat","to invite residents to a party"],"A proposal suggests changes and persuades the reader they are worth it.",{p:SWB}),
 M("Which point is best developed?",["Adding two benches with shade near the lift lobby would let elderly residents rest while they wait.","Benches are nice.","Everyone loves benches.","I want benches."],"It is specific (what, where) and explains who benefits and how.",{p:SWB}),
 M("Which sentence is too informal for this proposal?",["The void deck is super boring and kind of gross.","The void deck could be made more welcoming.","We suggest adding brighter lighting near the letterboxes.","Thank you for considering our suggestions."],"Slang such as 'super boring' and 'kind of gross' does not suit a proposal.",{p:SWB}),
 M("Which opening sentence best states the purpose?",["I am writing to suggest two ways to make our void deck more welcoming.","Hello, how are you?","Void decks are found in many HDB blocks.","I have lived here for a long time."],"State the purpose in the first line so the reader knows why you are writing.",{p:SWB}),
 S("Plan the Clean Plate Week email using PACT and the three content points. Write your plan in the box, then compare it with the model and tick what you covered.","Purpose: propose Clean Plate Week; get approval and a $150 budget.\nAudience: the Principal (formal, respectful).\nContext: the club has noticed lots of leftover food in the canteen, especially after recess.\nTone: polite and persuasive.\nPara 1: introduce yourself and the purpose.\nPara 2: the problem, with one specific observation (e.g. full trays of rice thrown away after recess).\nPara 3: Activity 1, 'Smaller portions on request', where students can ask stall holders for less rice; Activity 2, a class challenge that tracks leftover food, with a certificate for the class with the least waste.\nPara 4: request approval and $150 for posters and certificates; offer to meet.\nClose: Yours sincerely, name, Secretary, Environment Club.",["I named the purpose in the first paragraph.","I used a formal greeting and sign-off.","I explained the problem with a specific detail.","I described two clear activities.","I asked for approval AND a budget, with an amount.","My tone stayed polite and persuasive throughout."],{p:SWA}),
 S("Plan the void deck proposal. Write your plan, then compare it with the model.","Purpose: persuade the Residents' Committee to make two improvements.\nAudience: committee members (formal, respectful, community-minded).\nTone: constructive, not complaining.\nIntro: who you are (a resident of Block __) and why you are writing.\nIdea 1: shaded benches near the lift lobby, which help elderly residents and parents waiting with children.\nIdea 2: brighter lighting and a community notice board, which make the area safer at night and help neighbours share news.\nFor each idea: what, where, who benefits, how.\nClose: thank them and offer to help (e.g. volunteer to set up the notice board).",["I wrote to the right audience in a formal tone.","I gave two specific improvements.","For each one I explained who benefits and how.","I avoided complaining and slang.","I ended politely with an offer or a thank-you."],{p:SWB})]},
{skill:SE,title:"SEC: Comprehension with the BUG method",explain:"<b>The BUG method (TH.E's way):</b><br>1. <b>Read the questions first</b> and circle the <b>bug words</b>: who, what, when, where, how, why.<br>2. <b>Answer the bug word:</b> who → a person, where → a place, when → a time, why → a reason.<br>3. <b>Decipher what each question is telling you</b>, not just asking. <i>“Why was Anu nervous at the stall?”</i> tells you Anu works at a stall and was nervous.<br>4. <b>Storyboard</b> it in your head like a movie.<br>5. <b>Guess the answers.</b><br>6. <b>Now read the passage.</b> It already feels familiar, and you can check your guesses.",qs:[
 M("BUG step 2: “Why did the regulars stay in the queue?” What must your answer give?",["a reason","a place","a time","a person"],"'Why' asks for a reason."),
 M("BUG step 3: “Why did the stall open late this morning?” Before reading, what does this question tell you?",["Something unusual happened that morning.","The stall has closed for good.","The stall always opens late.","The owner sold the stall."],"'Late this morning' tells you it was different from normal."),
 M("“The regulars said they could set their watches by the rattle of his shutters.” This suggests that Mr Krishnan was ___.",["extremely punctual","very noisy","careless","old-fashioned"],"You could tell the time by when he opened, so he was always on time."),
 M("Why did Anu's ears burn?",["She was embarrassed.","The tea was hot.","She was angry with Uncle Chan.","The weather was hot."],"Someone laughed after she spilled the tea. Burning ears show embarrassment."),
 M("What is Uncle Chan's main point in “Nobody is born knowing”?",["Everyone learns a skill through practice and mistakes.","Anu should give up.","Her grandfather was a poor worker.","Making tea is easy."],"He reminds her that even her grandfather spilled at first."),
 M("Anu “had always imagined her grandfather arriving in the world with a jug in each hand.” This shows she ___.",["believed his skill had come naturally to him","thought he was born at the stall","believed he disliked his work","had never seen him make tea"],"The playful image shows she thought he had always been good at it."),
 M("Why did the regulars not go to the cheaper, faster stall next door?",["They were loyal and wanted to support Anu and her grandfather.","The other stall was closed.","They had no money.","Anu was giving free drinks."],"The writer stresses the other stall was cheaper and faster, yet 'not one' left. Their staying shows loyalty."),
 M("The customers watched “the way people pretend not to watch a child taking its first steps.” This suggests they were ___.",["watching kindly and hopefully","laughing at her","bored","impatient"],"People watch a toddler's first steps with gentle hope, not judgement."),
 M("Why did the customers pretend not to watch?",["to avoid making Anu more nervous","because they were busy","because they disliked her","because they could not see her"],"Openly staring would add pressure. Pretending not to look is a kindness."),
 M("Where is Mr Krishnan most likely to be at the end?",["in hospital","at home asleep","at the stall next door","on holiday"],"She visits him 'in the ward' and his voice is 'thin': he is ill in hospital."),
 M("“Not enough,” she said. What does this suggest about Anu?",["She wants to do better.","She hates the job.","She will quit.","She sold too many cups."],"She measures herself against a higher standard: she wants to improve."),
 M("Why did her grandfather smile “as if she had given him the right answer”?",["Her answer showed she now cared about the work as he did.","She had sold a lot of cups.","She had told a joke.","She had lied to him."],"Wanting to do better shows she has taken on his pride in the stall."),
 M("Which phrase best describes the mood at the end?",["quietly hopeful","angry","frightening","comic"],"The smile and her wish to improve suggest the stall's future is in good hands.")].map((q,i)=>i>=2||i===0||i===1?Object.assign(q,{p:ANU}):q)},
{skill:SE,title:"SEC: Language-use questions",explain:"For “What does this word suggest?” or “Why is this effective?”, say what the word <b>literally</b> means, then what it <b>suggests</b> (feeling, attitude or picture), then link it to the <b>context</b>.",qs:[
 M("“The crowd surged towards the gates.” What does 'surged' suggest?",["The crowd moved forward suddenly and powerfully.","The crowd moved slowly.","The crowd was silent.","The crowd moved backwards."],"A surge is a sudden powerful rush, like a wave."),
 M("“Her words were a slap in the face.” What is the effect?",["It shows her words hurt and shocked him.","It shows she actually hit him.","It shows she was kind.","It shows he was not listening."],"The metaphor compares the hurt of the words to a sudden slap."),
 M("“Silence. Then, a single knock.” Why are short sentences used?",["to build suspense","to explain detail","to sound formal","to add humour"],"Short, broken sentences slow the reader and create tension."),
 M("“The so-called expert got every fact wrong.” What does 'so-called' show?",["The writer doubts that the person is really an expert.","The writer admires the expert.","The expert has a nickname.","The writer is neutral."],"'So-called' signals scepticism or mockery."),
 M("“The old house groaned in the wind.” What is the effect?",["Personification makes the house seem alive and eerie.","A simile makes the house seem new.","It shows the house was quiet.","It shows someone was inside groaning."],"Groaning is a human sound. It makes the house feel alive and unsettling."),
 M("Why is 'gobbled' more effective than 'ate' in “He gobbled his lunch”?",["It shows he ate quickly and greedily.","It is shorter.","It is more formal.","It shows he ate slowly."],"'Gobbled' adds speed and greed that 'ate' does not."),
 M("“The endless, grey, unchanging days.” What does the list of adjectives emphasise?",["boredom and monotony","excitement","danger","happiness"],"Each word adds to the sense of sameness and dullness."),
 M("“Brilliant,” he muttered, staring at the flat tyre. 'Brilliant' is ___.",["sarcastic","sincere","a compliment","a question"],"A flat tyre is bad news. Muttering 'brilliant' means the opposite."),
 M("“Prices have skyrocketed.” This suggests prices ___.",["rose very sharply","fell","stayed the same","rose a little"],"'Skyrocketed' suggests a fast, dramatic climb."),
 M("“Who would not want cleaner air?” What is the purpose of this question?",["to persuade readers that everyone should agree","to ask for information","to show the writer is unsure","to change the topic"],"It is a rhetorical question: the answer is assumed, which pushes the reader to agree.")]},
{skill:SE,title:"SEC: Summary point-finding",explain:"<b>Find the points:</b> read the task, then underline only the information that answers it.<br><b>Leave out:</b> examples, statistics, repetition and the writer's asides.<br><b>Paraphrase:</b> use your own words where possible, then combine points to keep it concise.",qs:[
 M("Which is a relevant point for the task?",["Tired students find it harder to concentrate and remember.","Teenagers release melatonin later at night.","Experts recommend eight to ten hours.","Homework pushes bedtimes later."],"The task asks for effects and solutions. The other options are causes or background from paragraph 1."),
 M("Which is NOT a relevant point for this task?",["Phone use keeps the brain busy at night.","Lack of sleep is linked to low mood.","Keep phones out of the bedroom.","Go to bed and wake up at similar times."],"Phone use keeping the brain busy is a cause (paragraph 1), not an effect or a way to sleep better."),
 M("Best paraphrase of “Lack of sleep is also linked to low mood and irritability”:",["It can leave teenagers feeling down and easily annoyed.","Lack of sleep is linked to low mood.","Sleep makes people happy forever.","Teenagers are irritating."],"It keeps both ideas and uses new words. The second option copies the text."),
 M("Which detail should be left out of a summary?",["the examples 'coffee and some bubble teas'","avoiding caffeine in the afternoon","weaker immune systems","difficulty concentrating"],"Examples are usually left out. Keep the point (avoid caffeine)."),
 M("Best paraphrase of “Going to bed and waking up at similar times every day, even at weekends”:",["keeping a regular sleep schedule all week","sleeping more at weekends","waking up early","going to bed late"],"'Regular sleep schedule all week' captures the full point concisely."),
 M("Best paraphrase of “their immune systems are weaker”:",["their bodies fight illness less well","they become stronger","they eat less","they grow taller"],"The immune system fights illness, so 'weaker' means it fights illness less well."),
 M("Which sentence is the most concise way to combine two points?",["Too little sleep weakens concentration and memory, and lowers mood.","Too little sleep, as studies and experts and many people say, can perhaps sometimes affect concentration, and also memory, and mood as well.","Sleep is important for many reasons.","Concentration. Memory. Mood."],"It combines three ideas in one clear sentence with no padding."),
 M("A summary should be written ___.",["in your own words where possible","with your own opinions","by copying whole sentences","with examples and quotations"],"A summary reports the writer's points, in your own words where possible, without your opinions."),
 M("Which connector best moves from the effects to the solutions?",["To counter this,","For example,","Similarly,","In other words,"],"'To counter this' signals that solutions to the problem follow."),
 M("In “Keeping phones out of the bedroom removes a major distraction”, which part is the key point?",["keep phones out of the bedroom","a major","removes","bedroom"],"The action to take is the point. The rest explains why.")].map(q=>Object.assign(q,{p:SLEEP}))},
{skill:SE,title:"SEC: Continuous writing planning",explain:"Before writing: <b>1.</b> Underline the key words in the question. <b>2.</b> Decide the type (narrative, personal recount, expository, argumentative). <b>3.</b> Write a one-line answer to the question (your thesis or story idea). <b>4.</b> Plan paragraphs, each with one main idea. <b>5.</b> Check every paragraph answers the question.",qs:[
 M("Topic: “Describe a time when you had to make a difficult choice.” Which plan stays on task?",["One choice: the situation, why it was hard, what you decided and what you learnt.","A list of many small choices you made last year.","A general essay about choices in society.","A story about a fun holiday."],"The question wants ONE difficult choice, explored in depth."),
 M("Which is the strongest opening for a narrative?",["Starting in the middle of a tense moment","“One day I woke up and brushed my teeth.”","“In this essay I will write about…”","A dictionary definition"],"Starting in the action hooks the reader at once."),
 M("“Social media does more harm than good. Do you agree?” Which is the strongest thesis?",["Although social media connects people, its harm to attention and well-being outweighs these benefits.","Social media is used by many people.","I will talk about social media.","There are good and bad points."],"It takes a clear stand, answers the question and shows balance."),
 M("What is a counter-argument for in an argumentative essay?",["to show the other side, then answer it","to change your stand halfway","to add words","to confuse the reader"],"Acknowledging and rebutting the other side makes your argument stronger."),
 M("Which is the best topic sentence for a paragraph on cyberbullying?",["One serious harm of social media is cyberbullying, which can follow victims home.","Cyberbullying.","Some people are mean.","My friend has a phone."],"It states the paragraph's point and links it to the thesis about harm."),
 M("Which sentence best SHOWS nervousness?",["My palms were damp, and I read the first line three times.","I was very nervous.","I felt nervous and scared.","Nervousness was felt by me."],"Showing uses actions and details so the reader feels the emotion."),
 M("How should a narrative usually end?",["with a resolution or reflection linked to the topic","by introducing a new character","with “and then I woke up; it was all a dream”","by stopping mid-action"],"A satisfying ending resolves the story and links back to the question."),
 M("“Explain why some young people volunteer.” Which plan is best organised?",["Introduction; one reason per paragraph (purpose, new skills, friendships), each with an example; conclusion","One long paragraph listing every reason","A story about one volunteer trip with no reasons","Arguments for and against volunteering"],"An expository essay explains. One clear reason per paragraph is easy to follow."),
 S("Plan a narrative: “Write about a time you were proud of someone else.” Write your plan, then compare it with the model.","Key words: a time (one event), proud, someone else (not me).\nType: narrative / personal recount.\nOne-line idea: my shy younger brother speaking at his P6 graduation.\nOpening: in the hall, his hands shaking as he walks to the microphone.\nMiddle: flashback to weeks of practising in front of the mirror; the moment he freezes; he looks at us and carries on.\nClimax: his closing line gets the biggest applause of the day.\nEnding: reflection: pride in someone else's courage feels different from pride in yourself.",["My plan is about ONE event.","The pride is about someone else, not me.","I planned an opening that starts in the action.","My plan has a clear climax.","My ending reflects on the topic."]),
 S("Plan an argumentative essay: “Schools should give less homework. Do you agree?” Write your plan, then compare it with the model.","Stand: I agree to a large extent: less but better-designed homework.\nThesis: Although homework helps students practise, cutting it and making it purposeful would improve learning and well-being.\nPoint 1: heavy loads cut into sleep and rest (link to concentration).\nPoint 2: quality matters more than quantity: one focused task beats ten repetitive ones.\nCounter-argument: some students need practice to master skills. Rebuttal: targeted practice achieves this without overload.\nConclusion: restate the stand with the qualification (less, but purposeful).",["I took a clear stand.","My thesis answers the exact question.","Each point is a separate paragraph idea.","I included a counter-argument AND a rebuttal.","My conclusion restates my stand without new points."])]}
]);

/* ---------- BEDROCK: JC General Paper ---------- */
const GP='For GP';
const NOISE="The Unequal Price of Quiet\n\n[1] Cities have always been noisy, but they have not always been loud in the same way. The clatter of a nineteenth-century street came from hooves and hawkers; it rose and fell with the working day. Today's noise is different: it is constant, mechanical and, crucially, chosen by no one. The hum of air-conditioning compressors, the beeping of reversing lorries and the low roar of expressways do not stop at dusk.\n\n[2] Defenders of the modern city argue that this is simply the price of prosperity. Quiet, they say, is a luxury of the countryside, and those who want it are free to move. This argument is less generous than it sounds. The people with the least choice about where they live are also the people most likely to live beside the expressway. Silence, in other words, has quietly become something that money buys.\n\n[3] Yet it would be a mistake to romanticise quiet. Many people find total silence unsettling; the murmur of a hawker centre or the distant sound of children at a playground can make a neighbourhood feel alive and safe. The aim, then, should not be silence but control: the ability to retreat from noise when one needs to.\n\n[4] Some cities have begun to take this seriously. Quiet zones in libraries and parks, stricter rules on night-time construction and better-insulated public housing are modest steps. They will not make headlines. But a city that protects the right to a little peace is making a statement about whose comfort counts.";
add('Bedrock',[
{skill:GP,title:"GP: Argument and evaluation",explain:"Strong GP writing <b>qualifies</b> claims (<i>to a large extent, in most cases</i>), <b>spots assumptions</b> and <b>weak reasoning</b>, uses <b>evidence that actually supports</b> the claim, and answers <b>“to what extent”</b> with a judgement of degree.",qs:[
 M("Which claim is most appropriately qualified for a GP essay?",["Social media has, to a large extent, changed how young people form friendships.","Social media has completely destroyed all friendships.","Social media is bad.","Everyone agrees social media is harmful."],"It makes a clear claim but limits it ('to a large extent') and avoids sweeping words like 'all' and 'everyone'."),
 M("“We should ban junk-food advertising because it makes children eat unhealthily.” What does this argument assume?",["that advertising strongly influences what children eat","that children dislike advertisements","that junk food is cheap","that parents never cook"],"The argument only works if adverts really change children's eating."),
 M("“My grandfather smoked all his life and lived to 95, so smoking is not harmful.” What is the main weakness?",["It generalises from a single case.","It uses statistics wrongly.","It attacks a person.","It is too heavily qualified."],"One person's experience cannot outweigh large-scale evidence."),
 M("“Either we ban all cars from the city centre or we accept dirty air forever.” Which flaw is this?",["false dilemma","attacking the person","appeal to authority","circular reasoning"],"It pretends there are only two options when many exist (cleaner cars, congestion pricing…)."),
 M("“If students may use phones in class, they will soon stop listening altogether, and education will collapse.” Which flaw is this?",["slippery slope","false dilemma","attacking the person","appeal to tradition"],"It claims a small step leads inevitably to an extreme result, without evidence for each step."),
 M("“You cannot trust her views on climate policy; she drives a car.” Which flaw is this?",["attacking the person (ad hominem)","slippery slope","hasty generalisation","appeal to popularity"],"It attacks her as a person instead of addressing her argument."),
 M("Which is the most evaluative response to “Technology isolates the elderly”?",["It depends: technology can isolate those without digital skills, but it connects those who are given support to learn.","Technology is good.","Elderly people dislike technology.","I agree completely because it is true."],"Evaluation weighs conditions: when is the claim true and when is it not?"),
 M("Which evidence best supports “Remote work improves productivity”?",["a large study comparing the output of remote and office workers over a year","a company director's social media post","one worker's personal experience","a poll of how people feel about commuting"],"A large comparison that measures output directly is the most relevant and reliable."),
 M("Which sentence uses a concession–rebuttal structure?",["Admittedly, tourism brings income; however, unmanaged tourism can erode the very culture that attracts visitors.","Tourism brings income and it is good.","Tourism is bad because it is bad.","Some say tourism is good."],"It concedes a point ('Admittedly…') and then answers it ('however…')."),
 M("A question beginning “To what extent…” requires ___.",["a judgement of degree, with reasons","a simple yes or no","a list of facts","a personal story"],"You must decide how far the claim holds and justify where you draw the line."),
 M("Which conclusion best avoids overreach?",["The evidence suggests that, in most cases, early intervention reduces later costs.","This proves that early intervention always saves money.","Everyone knows early intervention works.","Early intervention is the only solution."],"'Suggests' and 'in most cases' match the strength of the evidence."),
 M("Which is a counter-example to “Economic growth always improves happiness”?",["a country whose income rose sharply while reported life satisfaction stayed flat","a wealthy country with happy citizens","a poor country with unhappy citizens","a growing economy with rising happiness"],"A counter-example shows the claim failing: growth without more happiness."),
 M("“Correlation is not causation” means ___.",["two things happening together does not prove that one causes the other","statistics are always wrong","causes cannot be studied","related things never cause each other"],"For example, ice-cream sales and drownings both rise in hot weather; one does not cause the other.")]},
{skill:GP,title:"GP: Comprehension (inference and the writer's view)",explain:"GP comprehension rewards <b>precise, inferred</b> answers in <b>your own words</b>. Ask: what is the writer's point, what is implied but not said, and how does each paragraph move the argument?",qs:[
 M("Paragraph 1: what is the key difference between older city noise and modern noise?",["Modern noise is constant and imposed on people, not chosen.","Modern noise is quieter.","Older noise was mechanical.","Older noise never stopped."],"The writer stresses that today's noise is 'constant', 'mechanical' and 'chosen by no one', unlike noise that 'rose and fell'."),
 M("Why does the writer say the defenders' argument is “less generous than it sounds”?",["The people most exposed to noise are often those least able to move away.","Quiet is free for everyone.","The countryside is also noisy.","The defenders are wealthy."],"'Free to move' sounds fair, but the poorest have the least choice about where to live."),
 M("What does “Silence… has quietly become something that money buys” imply?",["Access to quiet now depends on wealth, so it is unequally shared.","Silence is sold in shops.","Money makes cities quieter for everyone.","Rich people are noisier."],"Only those who can afford homes away from noise get peace."),
 M("What is the effect of the word “quietly” in that sentence?",["It is wordplay: the change happened unnoticed, and the word echoes the topic of silence.","It shows the writer is whispering.","It shows the change was loud.","It shows the writer approves."],"The pun reinforces how unnoticed, and so unchallenged, the change has been."),
 M("What does the writer do in paragraph 3?",["concedes that silence is not always desirable, then refines the goal","reverses the whole argument","attacks the defenders again","gives statistics"],"'Yet it would be a mistake to romanticise quiet' concedes a point, then the writer says the aim is control, not silence."),
 M("What does the writer think the goal should be?",["People should be able to escape noise when they need to.","Cities should be totally silent.","Cities should be louder.","Everyone should move to the countryside."],"'The aim… should not be silence but control: the ability to retreat from noise.'"),
 M("“They will not make headlines.” This suggests the measures are ___.",["unglamorous but worthwhile","failures","secret","very expensive"],"The next sentence ('But…') shows the writer values them despite their low profile."),
 M("Which best describes the writer's overall attitude to modern urban noise?",["critical but balanced","wholly approving","indifferent","furious and one-sided"],"The writer criticises the unfairness but concedes that some noise is welcome."),
 M("What does the final sentence suggest that noise policy reveals?",["whose well-being a society chooses to value","how rich a city is","how many parks there are","what residents eat"],"'Whose comfort counts' implies policy shows whose needs matter."),
 M("Which policy would the writer most likely support?",["limits on construction noise late at night","closing hawker centres to reduce sound","removing parks","building expressways closer to homes"],"The writer names 'stricter rules on night-time construction' as a good step and values hawker-centre murmur.")].map(q=>Object.assign(q,{p:NOISE}))},
{skill:GP,title:"GP: Vocabulary in context",explain:"Work out meaning from <b>context</b>: look at the contrast or cause around the word. In GP, precise evaluative words (<i>tenuous, pervasive, cogent</i>) make arguments sharper.",qs:[
 M("“The minister's ostensibly generous offer came with strict conditions.” Ostensibly means ___.",["apparently, but perhaps not really","extremely","secretly","officially"],"The strict conditions suggest the generosity was only on the surface."),
 M("“The link between the two events is tenuous.” Tenuous means ___.",["weak","strong","obvious","proven"],"A tenuous link is thin and unconvincing."),
 M("“Plastic waste has become pervasive in the oceans.” Pervasive means ___.",["spread throughout","rare","harmless","decreasing"],"Pervasive means present everywhere."),
 M("“Her argument was so cogent that even her critics conceded.” Cogent means ___.",["clear and convincing","confused","emotional","lengthy"],"Critics conceding shows the argument persuaded them."),
 M("“The policy had the unintended effect of exacerbating inequality.” Exacerbating means ___.",["making worse","reducing","measuring","hiding"],"'Unintended effect' hints at a bad outcome: making inequality worse."),
 M("“Critics decried the decision as short-sighted.” Decried means ___.",["publicly condemned","praised","ignored","explained"],"Calling it short-sighted is condemnation."),
 M("“His youth was a mitigating factor in the judge's decision.” Mitigating means ___.",["making something seem less serious","making something worse","unrelated","illegal"],"A mitigating factor reduces blame or severity."),
 M("“The report was deliberately equivocal, so neither side could claim victory.” Equivocal means ___.",["ambiguous","precise","angry","brief"],"Neither side could claim victory because the report did not commit either way."),
 M("“The promised benefits proved largely illusory.” Illusory means ___.",["not real","obvious","enormous","temporary"],"An illusion is something that seems real but is not."),
 M("“Their support was contingent on further funding.” Contingent on means ___.",["dependent on","opposed to","unrelated to","increased by"],"Support would come only if funding came."),
 M("“The internet caused a paradigm shift in how news is shared.” A paradigm shift is ___.",["a fundamental change in approach","a small adjustment","a temporary trend","a technical fault"],"A paradigm is a whole model of thinking; shifting it is a deep change."),
 M("“The politician's rhetoric did not match the reality on the ground.” Rhetoric means ___.",["persuasive language","statistics","laws","actions"],"Rhetoric is the art of persuasive speech, here contrasted with reality.")]},
{skill:GP,title:"GP: Application question (AQ) skills",explain:"In the AQ you <b>evaluate how far the writer's ideas apply to your own society</b>. A strong paragraph: <b>1.</b> state the writer's idea briefly, <b>2.</b> give your judgement (how far it applies), <b>3.</b> support it with a <b>specific, accurate local example</b>, <b>4.</b> explain the link, and <b>5.</b> qualify where needed. Choose 2–3 ideas and treat them in depth.",qs:[
 M("In a GP application question, you are mainly asked to ___.",["evaluate how far the writer's ideas apply to your own society","summarise the passage","define difficult words","write a story"],"The AQ tests application and evaluation, not summary."),
 M("Which is the strongest opening for an AQ paragraph?",["The writer's claim that quiet has become something money buys applies only partly to my society, because…","My country is a nice place.","I agree with everything the writer says.","The passage is about noise."],"It names the idea, gives a measured judgement and promises a reason."),
 M("Which evidence is most suitable for an AQ answer?",["a specific, accurate local example, explained in relation to the writer's point","a general statement with no example","an example unrelated to the writer's point","the writer's own sentences copied out"],"Evidence must be specific, true and clearly linked to the idea."),
 M("Which order makes the strongest AQ paragraph?",["writer's idea → your judgement → local example → explanation → qualification","example → example → example","a quotation only","your opinion only"],"This order makes the evaluation clear and supported."),
 M("What does “evaluate” require in an AQ?",["judging how far an idea is true or applicable, with reasons","listing the writer's ideas","copying the passage","describing your neighbourhood"],"Evaluation means weighing, not describing."),
 M("Which response shows the most balance?",["This applies to a large extent where lower-cost homes sit beside major roads; however, rules that require noise barriers can reduce the effect.","This applies totally.","This does not apply at all.","Some people agree and some disagree."],"It judges the degree and qualifies with a counter-consideration."),
 M("Suppose a society builds most of its public housing with noise barriers and shared quiet parks. How does this affect the writer's claim that quiet has become something money buys?",["It weakens the claim, because quiet is then available beyond those who can pay.","It strengthens the claim.","It is irrelevant to the claim.","It proves that noise does not exist."],"Public provision of quiet works against the idea that only wealth secures it."),
 M("Which is a common weakness in AQ answers?",["covering every idea in the passage thinly instead of 2–3 in depth","choosing two or three ideas","using local examples","qualifying your judgement"],"Depth beats coverage: develop fewer ideas well."),
 S("Write one AQ paragraph: how far does the writer's idea that “the aim should not be silence but control” apply to your society? Then compare with the model and tick the checklist.","The writer argues that the goal should be people's ability to retreat from noise, not total silence. This applies to a large extent in my society, where many people live in high-density housing close to neighbours and roads, so silence is unrealistic but control matters. Quiet spaces such as library reading areas and park connectors give residents somewhere to retreat to, which supports the writer's view that access to calm is what counts. However, these spaces are not equally close to every home, and shift workers who need to sleep in the day may still have little control. So the idea applies well as a goal, but how fully it is achieved depends on where and how people live.",["I stated the writer's idea briefly in my own words.","I gave a clear judgement of how far it applies.","I used at least one specific example from my own society.","I explained how the example links to the idea.","I qualified my judgement (however, depends on…)."],{p:NOISE}),
 S("Write one AQ paragraph on the writer's claim that noise policy “makes a statement about whose comfort counts”. Then compare with the model.","The writer suggests that noise rules reveal whose comfort a society values. To a fair extent, this holds in my society: rules that limit construction noise at night and on public holidays show that residents' rest is given weight over building speed. Yet the same rules often allow daytime noise that affects people who work night shifts or study at home, which suggests some groups' comfort counts less. Therefore the claim is largely valid: policy does reflect priorities, but it tends to protect the majority's routine more than minority needs.",["I stated the writer's idea briefly.","I made a judgement of degree (to a fair extent, largely).","I gave a concrete local example.","I considered who is NOT protected (balance).","I ended with a clear evaluative conclusion."],{p:NOISE})]},
{skill:GP,title:"GP: Summary",explain:"GP summary: identify the points that answer the exact question, <b>paraphrase</b> them precisely (keep the meaning, change the words) and <b>leave out</b> examples and repetition.",qs:[
 M("Question: why does the writer see noise as a matter of fairness? Which is a relevant point?",["Those with the least choice of housing are most exposed to noise.","Hawker centres make neighbourhoods feel alive.","Old streets were noisy because of hooves.","Libraries have quiet zones."],"Paragraph 2 links noise exposure to having little choice about where to live."),
 M("Best paraphrase of “chosen by no one”:",["imposed on people rather than wanted by anyone","loved by everyone","very loud","only at night"],"Nobody decides on it or wants it; it is imposed."),
 M("Which detail would you leave out of a summary?",["the examples of compressors, lorries and expressways","that modern noise is constant","that quiet is unequally shared","that the goal is control, not silence"],"The examples illustrate the 'constant' point; the point itself is kept."),
 M("Best paraphrase of “romanticise quiet”:",["treat silence as ideal","make quiet romantic music","avoid quiet places","measure noise"],"To romanticise is to see something as better than it really is."),
 M("Best paraphrase of “modest steps”:",["small but useful measures","huge reforms","failed attempts","secret plans"],"Modest means limited in size; steps means actions towards a goal."),
 M("Best paraphrase of “retreat from noise”:",["get away from noise","make more noise","complain about noise","record noise"],"To retreat is to withdraw or get away."),
 M("Which is the main idea of paragraph 4?",["Some cities are taking small but meaningful steps to protect people's peace.","Cities are getting louder.","Headlines are about noise.","Libraries are the only quiet places."],"The paragraph lists measures and argues they matter."),
 M("Which is the most concise and accurate summary sentence?",["Modern noise is constant and imposed, and because poorer people cannot easily escape it, quiet has become a privilege of wealth.","Noise is everywhere and it is very bad for everybody in all cities in the world.","The writer talks about noise in paragraphs 1 and 2.","Hooves, hawkers, compressors and lorries make noise."],"It combines two points, keeps the logic (because) and is paraphrased.")].map(q=>Object.assign(q,{p:NOISE}))},

/* ---------- Adults: workplace English ---------- */
{skill:"Workplace English",title:"Emails that get results",explain:"A good work email has a <b>clear subject line</b>, gets to the point in the <b>first line</b>, makes <b>one clear request</b> with a deadline, and stays <b>polite</b>.",qs:[
 M("Which subject line is best?",["Request: Q3 sales figures by Friday 5 p.m.","Hi","Question","Urgent!!!"],"It says what you need and by when."),
 M("Which request is the most professional?",["Could you send me the updated report by Thursday?","Send report.","I need the report ASAP or else.","Report pls"],"Polite, specific and with a deadline."),
 M("You are writing to someone you have not met. Which greeting is best?",["Dear Ms Rahman,","Yo Rahman,","Hey dear,","Rahman!"],"Use a title and surname with 'Dear' for a first contact."),
 M("Which ending gives the clearest call to action?",["Please confirm by Wednesday whether you can attend.","Let me know whatever.","Thoughts?","Feel free to comment."],"It tells the reader exactly what to do and by when."),
 M("Which is the best polite follow-up?",["I'm following up on my email of 3 March about the invoice. Could you let me know when payment will be made?","Why haven't you paid?","Hello??","As per my last email, which you ignored,"],"It reminds the reader of the context and asks a clear question without blame."),
 M("Which is correct and concise?",["I have attached the agenda.","Attached please find herewith enclosed the agenda.","The agenda is attach.","I attaching the agenda."],"Short and correct. Avoid stacked old-fashioned phrases."),
 M("Which is the best way to give bad news?",["Unfortunately, we are unable to approve the request this quarter, but we can review it in July.","Your request is rejected.","No.","Sorry, no budget, lol."],"Polite, clear about the decision and offers a next step."),
 M("Which sign-off suits a formal work email?",["Kind regards,","Luv,","Bye bye,","xoxo"],"'Kind regards' is professional and widely used."),
 M("Which first line gets to the point?",["I'm writing to confirm the venue for Friday's meeting.","I hope this email finds you well and that your week is going wonderfully, and I just wanted to quickly reach out to touch base about something.","So, about that thing.","Good day to you and your family and your team."],"Say why you are writing in the first line."),
 M("You want to thank one colleague on an email sent to 40 people. What is best?",["reply only to her","reply all","forward it to your manager","say nothing"],"'Reply all' fills 39 inboxes with a message meant for one person.")]},
{skill:"Workplace English",title:"Clear, polite tone",explain:"Be <b>clear</b> (plain words, specific details), <b>polite</b> (soften disagreement and refusals) and <b>accountable</b> (say who did what).",qs:[
 M("Which is the best way to disagree in a meeting?",["I see your point, but I'm concerned about the timeline.","You're wrong.","That's a silly idea.","Whatever you say."],"It acknowledges the other view and states a specific concern."),
 M("Rewrite plainly: “We are in receipt of your communication.”",["We have received your message.","Your communication is being received by us.","We receipt your communication.","Communication: received, in receipt."],"Plain English is easier to read and sounds friendlier."),
 M("Replace “at this point in time” with one word.",["now","then","soon","timely"],"'Now' says the same thing more briefly."),
 M("Which sentence is clearest?",["The meeting has moved to 3 p.m. on Tuesday in Room 2.","The meeting is moved to later.","Meeting changed, see you.","Re: the thing, time change"],"It gives the time, day and place."),
 M("Which sentence takes responsibility?",["I made an error in the figures, and I have corrected them.","Mistakes were made.","The figures got wrong.","Someone messed up."],"It says who made the mistake and what has been done."),
 M("Which is the most polite refusal?",["I'm afraid I can't take this on this week, but I could help next Monday.","No time.","Not my job.","Ask someone else."],"It refuses clearly and offers an alternative."),
 M("Why should you avoid writing whole sentences in CAPITAL LETTERS?",["It reads as shouting.","It is faster to read.","It looks more formal.","Email does not allow it."],"Readers see capitals as shouting."),
 M("Replace “due to the fact that” with one word.",["because","therefore","despite","although"],"'Because' says the same thing more briefly."),
 M("Which is the most constructive feedback?",["The report is well structured; adding sources to section 2 would make it stronger.","Section 2 is bad.","Did you even try?","Fine, I guess."],"It praises something specific and gives one clear way to improve."),
 M("Which is the politest way to interrupt?",["Sorry to interrupt. Could I add a quick point?","Stop talking.","Wait, wait, me first.","Shh."],"It apologises and asks permission.")]},
{skill:"Workplace English",title:"Common workplace errors",explain:"Watch for pairs that are often confused: <b>its/it's</b>, <b>whose/who's</b>, <b>fewer/less</b>, <b>affect/effect</b>, <b>advise/advice</b>, <b>principal/principle</b>, <b>complement/compliment</b>.",qs:[
 M("I look forward to ___ from you.",["hearing","hear","heard"],"'To' here is a preposition, so use the -ing form: hearing."),
 M("Which is clearest for an international reader?",["Please reply by Friday.","Please revert back by Friday.","Please rewind by Friday."],"In international English, 'revert' means 'go back to'. 'Reply' is clear everywhere."),
 M("Which is clearer than “Kindly do the needful”?",["Please send the signed form by Monday.","Kindly do the necessary.","Do accordingly.","Please action."],"Say exactly what you need."),
 M("The company changed ___ logo.",["its","it's","its'"],"'Its' shows belonging. 'It's' means 'it is'."),
 M("___ laptop is this?",["Whose","Who's"],"'Whose' asks about belonging. 'Who's' means 'who is'."),
 M("Which is correct?",["We discussed the issue.","We discussed about the issue."],"'Discuss' takes a direct object, with no 'about'."),
 M("We received ___ complaints this month.",["fewer","less"],"Complaints can be counted, so 'fewer'."),
 M("The new policy will ___ all staff.",["affect","effect"],"'Affect' is the verb meaning 'influence'."),
 M("The ___ reason for the delay is cost.",["principal","principle"],"'Principal' means main. A 'principle' is a rule or belief."),
 M("Please contact John or ___.",["me","I","myself"],"Take away 'John or': 'Please contact me.'"),
 M("Could you ___ me on this?",["advise","advice"],"'Advise' (with s) is the verb. 'Advice' is the noun."),
 M("The two roles ___ each other well.",["complement","compliment"],"'Complement' means complete or go well with. A 'compliment' is praise.")]}
]);

/* ---------- Paths ---------- */
window.PATHS=[
 {id:'p1',name:'For P1–P2',who:'Lower primary: picture questions, big text and read-aloud.',items:[['Pebble','First sounds'],['Pebble','Sight words: spell it right'],['Pebble','Capital letters and full stops'],['Pebble','Build a sentence'],['Pebble','One or many'],['Pebble','In, on, under, next to'],['Pebble','Yesterday, today, tomorrow'],['Pebble','Am, is, are'],['Pebble','A or an']]},
 {id:'psle',name:'For PSLE',who:'P5–P6: practice in the formats of the PSLE English paper.',items:[['Sandstone','PSLE: Grammar MCQ'],['Sandstone','PSLE: Vocabulary MCQ'],['Sandstone','PSLE: Grammar cloze'],['Sandstone','PSLE: Editing (spelling and grammar)'],['Sandstone','PSLE: Comprehension cloze'],['Sandstone','PSLE: Synthesis and transformation'],['Sandstone','PSLE: Visual text comprehension'],['Gravel','Each, every, one of']]},
 {id:'sec12',name:'For Sec 1–2',who:'G1 and G2: start with the foundations. G3: add the stretch topic and the rest of Limestone.',items:[['Limestone','Subject–verb agreement'],['Limestone','Keeping tenses steady'],['Limestone','Linking ideas clearly'],['Limestone','Active and passive voice'],['Limestone','Reported speech'],['Limestone','Tone, figures of speech and precise words']]},
 {id:'sec',name:'For SEC',who:'Sec 3–4: exam skills for the new SEC from 2027.',items:[['Granite','SEC: Editing'],['Granite','SEC: Situational writing (PACT planning)'],['Granite','SEC: Comprehension with the BUG method'],['Granite','SEC: Language-use questions'],['Granite','SEC: Summary point-finding'],['Granite','SEC: Continuous writing planning']]},
 {id:'gp',name:'For GP',who:'JC: General Paper argument, comprehension, AQ and summary skills.',items:[['Bedrock','GP: Argument and evaluation'],['Bedrock','GP: Comprehension (inference and the writer\'s view)'],['Bedrock','GP: Vocabulary in context'],['Bedrock','GP: Application question (AQ) skills'],['Bedrock','GP: Summary'],['Bedrock','Shades of meaning']]},
 {id:'work',name:'For work',who:'Adults: clear, polite, professional English.',items:[['Bedrock','Emails that get results'],['Bedrock','Clear, polite tone'],['Bedrock','Common workplace errors'],['Granite','Precise verbs']]}
];

/* ---------- Pictures (simple original inline SVG) ---------- */
const st='stroke="#191A18" stroke-width="3" stroke-linejoin="round"';
const cat=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 -14 L-20 -40 L-6 -22 Z M26 -14 L20 -40 L6 -22 Z" fill="#FF9C4C" ${st}/><circle r="28" fill="#FF9C4C" ${st}/><circle cx="-10" cy="-4" r="3.5" fill="#191A18"/><circle cx="10" cy="-4" r="3.5" fill="#191A18"/><path d="M-4 6 L4 6 L0 11 Z" fill="#F36E78"/><path d="M-30 6 H-14 M-30 13 H-14 M30 6 H14 M30 13 H14" stroke="#191A18" stroke-width="2"/></g>`;
const bTop=`<path d="M70 70 L95 50 H195 L170 70 Z" fill="#C98A1E" ${st}/>`,bFront=`<rect x="70" y="70" width="100" height="70" rx="4" fill="#FFD040" ${st}/><path d="M170 70 L195 50 V120 L170 140 Z" fill="#FFE9A6" ${st}/>`,box=`<path d="M70 70 L95 50 H195 L170 70 Z" fill="#FFE9A6" ${st}/>`+bFront;
const ball=(x,y)=>`<circle cx="${x}" cy="${y}" r="16" fill="#5E96E3" ${st}/><path d="M${x-16} ${y} Q${x} ${y-10} ${x+16} ${y}" fill="none" stroke="#fff" stroke-width="3"/>`;
const scene=(inner,ground=150)=>`<svg viewBox="0 0 240 180" role="img"><line x1="10" y1="${ground}" x2="230" y2="${ground}" stroke="#191A18" stroke-width="2" stroke-dasharray="6 6" opacity=".4"/>${inner}</svg>`;
// "under": the box rests on four legs (a table-box) so the object can sit below it
const table=`<rect x="60" y="40" width="120" height="50" rx="4" fill="#FFD040" ${st}/><path d="M66 90 V160 M174 90 V160" ${st}/>`;
window.PICS={
 cat:scene(cat(120,95,1.4)),
 dog:`<svg viewBox="0 0 240 180" role="img"><ellipse cx="120" cy="95" rx="42" ry="40" fill="#FFE3B5" ${st}/><ellipse cx="78" cy="88" rx="14" ry="30" fill="#A666D8" ${st}/><ellipse cx="162" cy="88" rx="14" ry="30" fill="#A666D8" ${st}/><circle cx="106" cy="85" r="4" fill="#191A18"/><circle cx="134" cy="85" r="4" fill="#191A18"/><ellipse cx="120" cy="105" rx="9" ry="6" fill="#191A18"/><path d="M112 118 Q120 126 128 118" fill="none" stroke="#191A18" stroke-width="3"/></svg>`,
 sun:`<svg viewBox="0 0 240 180" role="img"><g stroke="#FF9C4C" stroke-width="6" stroke-linecap="round"><path d="M120 18 V38 M120 142 V162 M48 90 H68 M172 90 H192 M69 39 L83 53 M157 127 L171 141 M69 141 L83 127 M157 53 L171 39"/></g><circle cx="120" cy="90" r="40" fill="#FFD040" ${st}/></svg>`,
 fish:`<svg viewBox="0 0 240 180" role="img"><path d="M160 90 L205 60 V120 Z" fill="#3ECECE" ${st}/><ellipse cx="115" cy="90" rx="55" ry="34" fill="#3ECECE" ${st}/><circle cx="85" cy="82" r="5" fill="#191A18"/></svg>`,
 bus:`<svg viewBox="0 0 240 180" role="img"><rect x="30" y="50" width="180" height="80" rx="12" fill="#F36E78" ${st}/><rect x="45" y="62" width="34" height="28" fill="#CFE0F7" ${st}/><rect x="90" y="62" width="34" height="28" fill="#CFE0F7" ${st}/><rect x="135" y="62" width="34" height="28" fill="#CFE0F7" ${st}/><circle cx="70" cy="132" r="15" fill="#191A18"/><circle cx="170" cy="132" r="15" fill="#191A18"/></svg>`,
 apple:`<svg viewBox="0 0 240 180" role="img"><path d="M120 50 C90 30 60 55 65 95 C70 135 100 155 120 145 C140 155 170 135 175 95 C180 55 150 30 120 50 Z" fill="#F36E78" ${st}/><path d="M120 50 Q122 32 130 24" fill="none" ${st}/><path d="M126 36 Q150 20 160 36 Q142 46 126 36 Z" fill="#7BD974" ${st}/></svg>`,
 tree:`<svg viewBox="0 0 240 180" role="img"><rect x="108" y="100" width="24" height="60" fill="#FF9C4C" ${st}/><circle cx="120" cy="75" r="48" fill="#7BD974" ${st}/></svg>`,
 cats3:scene(cat(55,95,.9)+cat(120,95,.9)+cat(185,95,.9)),
 'ball-in':scene(bTop+ball(132,66)+bFront),
 'ball-on':scene(box+ball(130,34)),
 'ball-under':`<svg viewBox="0 0 240 180" role="img"><line x1="10" y1="160" x2="230" y2="160" stroke="#191A18" stroke-width="2" stroke-dasharray="6 6" opacity=".4"/>${table}${ball(120,142)}</svg>`,
 'ball-next':`<svg viewBox="0 0 240 180" role="img"><line x1="10" y1="150" x2="230" y2="150" stroke="#191A18" stroke-width="2" stroke-dasharray="6 6" opacity=".4"/><g transform="translate(-40 0)">${box}</g>${ball(200,134)}</svg>`,
 'cat-in':scene(bTop+cat(132,62,.75)+bFront),
 'cat-on':scene(cat(132,30,.8)+box),
 'cat-under':`<svg viewBox="0 0 240 180" role="img"><line x1="10" y1="160" x2="230" y2="160" stroke="#191A18" stroke-width="2" stroke-dasharray="6 6" opacity=".4"/>${table}${cat(120,135,.75)}</svg>`,
 'cat-next':`<svg viewBox="0 0 240 180" role="img"><line x1="10" y1="150" x2="230" y2="150" stroke="#191A18" stroke-width="2" stroke-dasharray="6 6" opacity=".4"/><g transform="translate(-40 0)">${box}</g>${cat(198,124,.75)}</svg>`
};
window.PICALT={cat:'a cat',dog:'a dog',sun:'the sun',fish:'a fish',bus:'a bus',apple:'an apple',tree:'a tree',cats3:'three cats','ball-in':'a ball inside a box','ball-on':'a ball on top of a box','ball-under':'a ball below a box on legs','ball-next':'a ball beside a box','cat-in':'a cat inside a box','cat-on':'a cat on top of a box','cat-under':'a cat below a box on legs','cat-next':'a cat beside a box'};

/* ---------- Visual text (an original poster) ---------- */
window.VIS={fair:`<div class="poster" role="img" aria-label="Poster: Greenhill Green Fair. Saturday 13 June 2026, 9 a.m. to 4 p.m., Greenhill Community Club. Free entry. Come early: first 50 visitors get a free tote bag. Swap Corner: swap, don't shop. Bring up to 5 items of clothing, washed please. Plant-a-Seed Workshop, 10 to 11 a.m., for children aged 7 to 12, 5 dollars, register online by 10 June. Story Time, 11 a.m. to 12 p.m., all ages. Upcycling Talk, 2 p.m., give old things a new life, free, all ages. E-waste booth: batteries, phones and tablets. No large appliances.">
<div class="pz-top"><span class="pz-burst">Come early!<br><small>First 50 visitors get a FREE tote bag</small></span><b class="pz-h">Greenhill Green Fair</b><span>Saturday, 13 June 2026 · 9 a.m.–4 p.m.<br>Greenhill Community Club · <b>Free entry</b></span></div>
<div class="pz-grid"><div><b>Swap Corner</b><i>“Swap, don't shop!”</i>Bring up to 5 items of clothing (max 5 items, washed, please!)</div>
<div><b>Plant-a-Seed Workshop</b>10–11 a.m. · $5<br>For children aged 7–12<br>Register online by 10 June</div>
<div><b>Story Time</b>11 a.m.–12 p.m.<br>All ages</div>
<div><b>Upcycling Talk</b>2 p.m. · Free · All ages<br><i>Give old things a new life</i></div>
<div class="pz-wide"><b>E-waste booth</b>We accept: batteries, phones, tablets.<br>No large appliances.</div></div></div>`};
})();
