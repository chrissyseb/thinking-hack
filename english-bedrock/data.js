// Bedrock English by TH.E content (layers). Original material. Original material © Christine Sebastian / Thinking Hack Education. Answer index a is 0-based into o.
const LEVELS=[
{name:"Pebble",old:"Starter",desc:"First steps: simple words and short sentences.",topics:[
 {skill:"Grammar",title:"Am, is, are",explain:"Use <b>am</b> with I, <b>is</b> with he, she, it and one person or thing, and <b>are</b> with you, we, they and more than one.<br>Examples: <i>I am hungry. Mei Ling is my friend. Arjun and Farah are in the canteen.</i>",qs:[
  {q:"I ___ ten years old.",o:["am","is","are"],a:0,e:"We always use 'am' with I."},
  {q:"Daniel ___ at the hawker centre.",o:["am","is","are"],a:1,e:"Daniel is one person, so we use 'is'."},
  {q:"The cats ___ asleep.",o:["am","is","are"],a:2,e:"'The cats' means more than one, so we use 'are'."},
  {q:"Nurul and I ___ in the same class.",o:["am","is","are"],a:2,e:"'Nurul and I' means two people, which is 'we', so we use 'are'."},
  {q:"It ___ very hot today.",o:["am","is","are"],a:1,e:"We use 'is' with it."},
  {q:"You ___ a good singer.",o:["am","is","are"],a:2,e:"We always use 'are' with you."}]},
 {skill:"Grammar",title:"A or an",explain:"Use <b>a</b> before a consonant sound and <b>an</b> before a vowel sound (a, e, i, o, u).<br>Examples: <i>a durian, an orange, an umbrella, a uniform</i> (uniform starts with a 'you' sound).",qs:[
  {q:"I ate ___ apple at recess.",o:["a","an"],a:1,e:"'Apple' starts with a vowel sound, so we use 'an'."},
  {q:"Wei Jie has ___ bicycle.",o:["a","an"],a:0,e:"'Bicycle' starts with a consonant sound."},
  {q:"She is wearing ___ uniform.",o:["a","an"],a:0,e:"'Uniform' starts with a 'you' sound, which is a consonant sound."},
  {q:"We waited for ___ hour.",o:["a","an"],a:1,e:"The 'h' in 'hour' is silent, so it starts with a vowel sound."},
  {q:"Priya saw ___ elephant at the zoo.",o:["a","an"],a:1,e:"'Elephant' starts with a vowel sound."}]},
 {skill:"Vocabulary",title:"Food at the hawker centre",qs:[
  {q:"Which one is a drink?",o:["Teh tarik","Roti prata","Satay"],a:0,e:"Teh tarik is pulled milk tea, a drink."},
  {q:"Satay is usually served on ___.",o:["skewers","plates of rice","banana leaves"],a:0,e:"Satay is grilled meat on skewers (sticks)."},
  {q:"Something that tastes like sugar is ___.",o:["sour","sweet","salty"],a:1,e:"Sugar tastes sweet."},
  {q:"Kuih lapis has many colourful ___.",o:["layers","wheels","pages"],a:0,e:"Kuih lapis is a layered cake."}]}
]},
{name:"Gravel",old:"Elementary",desc:"Everyday English for home, school and simple chats.",topics:[
 {skill:"Grammar",title:"Present simple vs present continuous",explain:"Use the <b>present simple</b> for habits and facts: <i>Aisha walks to school every day.</i><br>Use the <b>present continuous</b> (am/is/are + -ing) for things happening now: <i>Aisha is walking to school right now.</i>",qs:[
  {q:"Look! The boys ___ football in the rain.",o:["play","are playing","plays"],a:1,e:"'Look!' shows it is happening now, so we use the present continuous."},
  {q:"My father ___ the MRT to work every morning.",o:["takes","is taking","take"],a:0,e:"'Every morning' is a habit, so we use the present simple."},
  {q:"At sea level, water ___ at 100 degrees Celsius.",o:["is boiling","boils","boil"],a:1,e:"This is a fact, so we use the present simple."},
  {q:"Shh! The baby ___.",o:["sleeps","is sleeping","sleep"],a:1,e:"It is happening at this moment."},
  {q:"Kavya ___ piano lessons on Saturdays.",o:["has","is having","have"],a:0,e:"'On Saturdays' is a regular habit."},
  {q:"I can't talk now. I ___ my homework.",o:["do","am doing","does"],a:1,e:"'Now' tells us to use the present continuous."}]},
 {skill:"Grammar",title:"Past simple: regular and irregular verbs",explain:"Regular verbs add <b>-ed</b>: <i>walk → walked</i>. Irregular verbs change form: <i>go → went, eat → ate, see → saw</i>.<br>Example: <i>Last Sunday, we went to East Coast Park and cycled along the beach.</i>",qs:[
  {q:"Yesterday, Marcus ___ his grandmother.",o:["visit","visited","visiting"],a:1,e:"'Yesterday' needs the past simple: visited."},
  {q:"We ___ chicken rice for lunch.",o:["eated","ate","eat"],a:1,e:"'Eat' is irregular: the past is 'ate'."},
  {q:"She ___ to the library after school.",o:["goed","went","gone"],a:1,e:"'Go' is irregular: the past is 'went'."},
  {q:"The bus ___ late this morning.",o:["arrived","arrive","arriving"],a:0,e:"A regular verb: arrive → arrived."},
  {q:"I ___ a rainbow over the reservoir.",o:["seen","saw","see"],a:1,e:"'See' is irregular: the past simple is 'saw'."}]}
]},
{name:"Sandstone",old:"Intermediate",desc:"Confident English for school work and daily life.",topics:[
 {skill:"Grammar",title:"Present perfect: for and since",explain:"Use <b>for</b> with a length of time: <i>for three years, for a week</i>.<br>Use <b>since</b> with a starting point: <i>since 2020, since Monday, since I was six</i>.<br>Example: <i>Hui Min has played the guzheng since Primary 2.</i>",qs:[
  {q:"We have lived in Tampines ___ five years.",o:["for","since","from"],a:0,e:"'Five years' is a length of time, so we use 'for'."},
  {q:"Aiman has been in the choir ___ January.",o:["for","since","during"],a:1,e:"'January' is a starting point, so we use 'since'."},
  {q:"I ___ my homework already.",o:["have finished","am finishing","finish"],a:0,e:"'Already' with a completed action → present perfect: have finished."},
  {q:"She has known her best friend ___ they were in kindergarten.",o:["for","since","ago"],a:1,e:"'They were in kindergarten' is a starting point, so we use 'since'."},
  {q:"How long ___ you been learning the violin?",o:["are","have","did"],a:1,e:"The present perfect question uses 'have': How long have you been..."}]},
 {skill:"Grammar",title:"First conditional",explain:"Use the <b>first conditional</b> for a real possibility in the future: <b>If + present simple, will + verb</b>.<br>Example: <i>If it rains after school, we will wait at the void deck.</i>",qs:[
  {q:"If you water the plant, it ___.",o:["grow","will grow","grew"],a:1,e:"The result part of the first conditional uses 'will + verb'."},
  {q:"If Ravi ___ early, he will catch the first bus.",o:["wakes up","will wake up","woke up"],a:0,e:"The 'if' part uses the present simple, not 'will'."},
  {q:"We will miss the show if we ___ now.",o:["don't leave","won't leave","didn't leave"],a:0,e:"The 'if' part stays in the present simple: if we don't leave."},
  {q:"If it ___ sunny tomorrow, we will go to the beach.",o:["is","will be","was"],a:0,e:"After 'if' in the first conditional, use the present simple: is."}]},
 {skill:"Vocabulary",title:"Feelings words",qs:[
  {q:"Before her speech, Siti's hands were shaking. She felt ___.",o:["nervous","bored","proud"],a:0,e:"Shaking hands before a speech shows she felt nervous."},
  {q:"Jun was ___ when his team won the cup after months of training.",o:["delighted","jealous","sleepy"],a:0,e:"'Delighted' means very happy."},
  {q:"Waiting two hours for the delivery made Dad ___.",o:["impatient","generous","curious"],a:0,e:"Someone who is tired of waiting feels impatient."},
  {q:"The lost puppy looked ___, so we gave it water.",o:["miserable","cheerful","confident"],a:0,e:"'Miserable' means very unhappy."},
  {q:"Kai felt ___ after he forgot his friend's birthday.",o:["guilty","excited","brave"],a:0,e:"We feel guilty when we know we did something wrong."}]}
]},
{name:"Limestone",old:"Upper",desc:"Sharper accuracy and richer vocabulary for upper primary and secondary.",topics:[
 {skill:"Grammar",title:"Active and passive voice",explain:"In the <b>active</b> voice, the doer comes first: <i>The cleaner mopped the floor.</i><br>In the <b>passive</b> voice, the thing that receives the action comes first: <i>The floor was mopped (by the cleaner).</i> Form it with <b>be + past participle</b>.",qs:[
  {q:"The new library ___ by the Minister last year.",o:["was opened","opened","has opened"],a:0,e:"'By the Minister' shows who did the action, so we need the passive: was opened."},
  {q:"These cookies ___ by my grandmother every Hari Raya.",o:["are baked","bake","are baking"],a:0,e:"Passive present simple: are + baked."},
  {q:"The windows ___ before the storm arrived.",o:["had been shut","had shut","were shutting"],a:0,e:"Passive past perfect: had been + shut."},
  {q:"Which sentence is in the passive voice?",o:["The prize was won by Class 5B.","Class 5B won the prize.","Class 5B is winning."],a:0,e:"The receiver ('the prize') comes first with 'was won'."},
  {q:"The results ___ tomorrow morning.",o:["will be announced","will announce","announced"],a:0,e:"Passive future: will be + announced."}]},
 {skill:"Grammar",title:"Reported speech",explain:"When we report what someone said, we usually move the verb one step back in time.<br><i>\"I am tired,\" said Wen.</i> → <i>Wen said that she was tired.</i><br><i>\"We will help,\" they said.</i> → <i>They said that they would help.</i>",qs:[
  {q:"\"I like durians,\" said Farah. Farah said that she ___ durians.",o:["liked","like","will like"],a:0,e:"In reported speech we usually move 'like' back to 'liked'. ('likes' is also possible if it is still true, but 'like' after 'she' is wrong.)"},
  {q:"\"We will call you,\" they said. They said that they ___ call me.",o:["would","wouldn't","shall"],a:0,e:"'Will' becomes 'would' in reported speech."},
  {q:"\"I have lost my pencil case,\" said Ben. Ben said that he ___ his pencil case.",o:["had lost","have lost","has lost"],a:0,e:"The present perfect moves back to the past perfect: had lost."},
  {q:"\"Are you ready?\" asked the coach. The coach asked ___.",o:["if we were ready","are we ready","were we ready"],a:0,e:"Reported questions use 'if' and normal word order: if we were ready."}]},
 {skill:"Vocabulary",title:"Words for describing people",qs:[
  {q:"Someone who keeps going even when things are hard is ___.",o:["determined","careless","shy"],a:0,e:"'Determined' means not giving up."},
  {q:"A person who always tells the truth is ___.",o:["honest","arrogant","stubborn"],a:0,e:"'Honest' means truthful."},
  {q:"Mrs Tan is very ___: she always notices the smallest mistakes.",o:["observant","forgetful","lazy"],a:0,e:"'Observant' means good at noticing things."},
  {q:"Her ___ nature made the new students feel welcome at once.",o:["hospitable","hostile","timid"],a:0,e:"'Hospitable' means friendly and welcoming to guests or newcomers."},
  {q:"He refused to change his mind, no matter what anyone said. He was ___.",o:["stubborn","flexible","modest"],a:0,e:"'Stubborn' means unwilling to change your mind."}]}
]},
{name:"Granite",old:"Advanced",desc:"Exam-level English: complex sentences and precise word choice.",topics:[
 {skill:"Grammar",title:"Mixed and third conditionals",explain:"Use the <b>third conditional</b> to imagine a different past: <b>If + had + past participle, would have + past participle</b>.<br><i>If we had left earlier, we would have caught the ferry.</i><br>A <b>mixed conditional</b> links a past cause to a present result: <i>If I had saved my file, I would not be so worried now.</i>",qs:[
  {q:"If she ___ the instructions, she would have passed.",o:["had read","read","has read"],a:0,e:"Third conditional: If + had + past participle."},
  {q:"If we had booked earlier, we ___ better seats at last night's concert.",o:["would have got","will get","would get"],a:0,e:"The result of a third conditional uses 'would have + past participle'."},
  {q:"If he had eaten breakfast, he ___ so hungry now.",o:["wouldn't be","won't be","hadn't been"],a:0,e:"A past cause with a present result: mixed conditional, 'wouldn't be'."},
  {q:"I ___ you if I had known you were in hospital.",o:["would have visited","will visit","had visited"],a:0,e:"Third conditional result: would have visited."}]},
 {skill:"Grammar",title:"Relative clauses",explain:"<b>Who</b> is for people, <b>which</b> is for things, <b>whose</b> shows belonging, and <b>where</b> is for places.<br>Example: <i>The girl whose essay won the prize lives near the stadium where we train.</i>",qs:[
  {q:"The teacher ___ coached our debate team has retired.",o:["who","which","whose"],a:0,e:"We use 'who' for people."},
  {q:"This is the hawker centre ___ my parents first met.",o:["where","which","who"],a:0,e:"We use 'where' for places."},
  {q:"The boy ___ bicycle was stolen made a police report.",o:["whose","who's","which"],a:0,e:"'Whose' shows belonging: the boy's bicycle."},
  {q:"The book, ___ was written in 1950, is still popular.",o:["which","who","where"],a:0,e:"We use 'which' for things."},
  {q:"Students ___ finish early may read quietly.",o:["who","whose","where"],a:0,e:"'Students' are people, so we use 'who'."}]},
 {skill:"Vocabulary",title:"Precise verbs",qs:[
  {q:"The firefighters managed to ___ the blaze within an hour.",o:["extinguish","extend","exhaust"],a:0,e:"To 'extinguish' a fire means to put it out."},
  {q:"The principal will ___ the new rules at assembly.",o:["announce","denounce","pronounce"],a:0,e:"To 'announce' means to tell everyone officially."},
  {q:"Heavy rain caused the river to ___ its banks.",o:["overflow","overlook","overtake"],a:0,e:"A river that rises over its banks overflows."},
  {q:"The detective tried to ___ the meaning of the coded note.",o:["decipher","decorate","declare"],a:0,e:"To 'decipher' means to work out something hard to read or understand."},
  {q:"Please don't ___ the speaker while she is talking.",o:["interrupt","interact","intercept"],a:0,e:"To 'interrupt' means to stop someone while they are speaking."}]}
]},
{name:"Bedrock",old:"Expert",desc:"Near-native precision, style and nuance. The deepest layer.",topics:[
 {skill:"Grammar",title:"Inversion for emphasis",explain:"After some negative or limiting words at the start of a sentence, we swap the subject and the auxiliary verb, as in a question.<br><i>Never have I seen such a sunset.</i> <i>Not only did she win, but she also broke the record.</i> <i>Rarely does the bus arrive on time.</i>",qs:[
  {q:"Never ___ such a calm sea.",o:["have I seen","I have seen","I saw"],a:0,e:"After 'Never' at the start, invert: have I seen."},
  {q:"Not only ___ the exam, but she also topped the cohort.",o:["did she pass","she passed","passed she"],a:0,e:"After 'Not only', use auxiliary + subject: did she pass."},
  {q:"Rarely ___ such dedication in a young athlete.",o:["does one find","one finds","one does find"],a:0,e:"After 'Rarely', invert: does one find."},
  {q:"Only after the storm passed ___ the damage.",o:["did we see","we saw","we did see"],a:0,e:"'Only after...' at the start triggers inversion: did we see."}]},
 {skill:"Vocabulary",title:"Shades of meaning",qs:[
  {q:"Which word suggests the strongest dislike?",o:["loathe","dislike","mind"],a:0,e:"'Loathe' means to hate intensely."},
  {q:"The witness gave a ___ account: every detail was clear and exact.",o:["meticulous","vague","hasty"],a:0,e:"'Meticulous' means showing great attention to detail."},
  {q:"His apology sounded ___; nobody believed he meant it.",o:["insincere","heartfelt","earnest"],a:0,e:"'Insincere' means not genuinely meant."},
  {q:"The old fort was ___ by centuries of wind and rain.",o:["eroded","erupted","elevated"],a:0,e:"To 'erode' means to wear away slowly."},
  {q:"She made a ___ remark that was polite on the surface but quietly critical.",o:["veiled","blunt","candid"],a:0,e:"A 'veiled' remark hides its real meaning."}]}
]}
];
