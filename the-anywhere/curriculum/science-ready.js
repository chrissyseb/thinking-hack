// TH.E Anywhere: P1–P2 Science readiness, ahead of the P3 syllabus. Original questions with simple SVG picture tiles. Thinking Hack™ · © Christine Sebastian, all rights reserved, no copying.
(function(){const X=[];const C=['#FFD040','#FF9C4C','#D94EAD','#D94EAD','#A666D8','#5E96E3','#3ECECE','#7BD974','#C7D63C'];
const tiles=items=>{const n=items.length,w=Math.min(110,Math.floor(360/n));return `<svg viewBox="0 0 ${n*w+8} 74" role="img" aria-label="${items.join(', ')}" style="max-width:${n*w+8}px;width:100%;display:block;margin:4px 0" font-family="TH Sans" font-size="13">${items.map((t,i)=>`<rect x="${4+i*w}" y="6" width="${w-6}" height="58" rx="12" fill="${C[(i*2+t.length)%9]}66" stroke="#191A18" stroke-width="1.5"/><circle cx="${4+i*w+(w-6)/2}" cy="26" r="10" fill="${C[(i*2+t.length)%9]}" stroke="#191A18"/><text x="${4+i*w+(w-6)/2}" y="54" text-anchor="middle" fill="#191A18">${t}</text>`).join('')}</svg>`};
const plant=`<svg viewBox="0 0 220 170" role="img" aria-label="a plant with parts A to D" style="max-width:220px;width:100%;display:block" font-family="TH Sans" font-size="14"><path d="M110 150 V70" stroke="#191A18" stroke-width="5"/><ellipse cx="80" cy="95" rx="24" ry="11" fill="#7BD974" stroke="#191A18"/><circle cx="110" cy="52" r="16" fill="#FFD040" stroke="#191A18"/><circle cx="110" cy="52" r="6" fill="#FF9C4C"/><path d="M110 150 q-24 10 -40 20 M110 150 q24 10 40 20 M110 150 v18" stroke="#191A18" stroke-width="3" fill="none"/><text x="136" y="40" fill="#191A18" font-weight="700">A</text><text x="30" y="85" fill="#191A18" font-weight="700">B</text><text x="120" y="110" fill="#191A18" font-weight="700">C</text><text x="150" y="165" fill="#191A18" font-weight="700">D</text></svg>`;
const sky=(day)=>`<svg viewBox="0 0 220 100" role="img" aria-label="${day?'daytime sky with the Sun':'night sky with the Moon and stars'}" style="max-width:220px;width:100%;display:block"><rect width="220" height="100" rx="14" fill="${day?'#5E96E3':'#A666D8'}66" stroke="#191A18"/>${day?'<circle cx="110" cy="44" r="22" fill="#FFD040" stroke="#191A18"/>':'<path d="M120 22a24 24 0 1 0 24 40a20 20 0 1 1-24-40z" fill="#FFFDF6" stroke="#191A18"/><circle cx="50" cy="30" r="3" fill="#FFD040"/><circle cx="170" cy="26" r="3" fill="#FFD040"/><circle cx="190" cy="60" r="3" fill="#FFD040"/>'}</svg>`;
const T=(it)=>tiles(it.split(','));
function add(lvl,id,topic,name,pre,rows){X.push(BK('Science',lvl,id,'Science readiness · '+topic,name,pre,rows,{t:15}))}
add('P1','XR-P1-01','Our senses','Use our five senses',[],[
['Which part of the body do we use to see?','Eyes',['Ears','Nose','Tongue'],'We see with our eyes.',T('eyes,ears,nose,tongue')],
['Which part of the body do we use to hear?','Ears',['Eyes','Nose','Hands'],'We hear with our ears.',T('eyes,ears,nose,hands')],
['Which part of the body do we use to smell?','Nose',['Ears','Eyes','Tongue'],'We smell with our nose.',T('eyes,ears,nose,tongue')],
['Which part of the body do we use to taste?','Tongue',['Nose','Ears','Eyes'],'We taste with our tongue.',T('eyes,ears,nose,tongue')],
['Which sense do we use mostly to feel if something is rough or smooth?','Touch',['Sight','Hearing','Smell'],'We feel with our skin, especially our hands.',T('rough,smooth,hands')],
['Mei hears a bell ring. Which sense is she using?','Hearing',['Sight','Taste','Touch'],'Hearing uses the ears.'],
['Ravi smells fresh bread. Which sense is he using?','Smell',['Hearing','Sight','Touch'],'Smell uses the nose.'],
['Ali tastes a lemon and it is sour. Which sense is he using?','Taste',['Smell','Hearing','Sight'],'Taste uses the tongue.'],
['How many main senses do we have?','5',['2','3','10'],'Sight, hearing, smell, taste and touch.',T('sight,hearing,smell,taste,touch')],
['Which sense helps us tell if an ice cube is cold?','Touch',['Hearing','Taste','Smell'],'Our skin feels cold and hot.']]);
add('P1','XR-P1-02','Living things','Living and non-living things',[],[
['Which one is living?','A cat',['A chair','A stone','A toy car'],'A cat grows, eats and breathes.',T('cat,chair,stone,toy car')],
['Which one is non-living?','A stone',['A tree','A fish','A bird'],'A stone does not grow or eat.',T('tree,fish,bird,stone')],
['Which one is living?','A flower',['A cup','A shoe','A ball'],'Plants are living things.',T('flower,cup,shoe,ball')],
['Which one needs food and water to stay alive?','A dog',['A table','A book','A pencil'],'Living things need food and water.',T('dog,table,book,pencil')],
['Which one can grow bigger?','A baby',['A rock','A bottle','A spoon'],'Living things grow.',T('baby,rock,bottle,spoon')],
['Which one is non-living?','A bicycle',['A bee','A frog','A grass plant'],'A bicycle does not eat, grow or breathe.'],
['Which one is living?','A tree',['A window','A bag','A clock'],'Trees grow and make new trees.'],
['Which living thing is a plant?','A rose',['A cat','A bird','A fish'],'A rose is a plant.',T('rose,cat,bird,fish')],
['Which living thing is an animal?','A frog',['A grass plant','A fern','A rose'],'A frog is an animal.'],
['Which one cannot move on its own?','A ball',['A rabbit','A bird','A fish'],'A ball does not move unless pushed.']]);
add('P1','XR-P1-03','Animals','Parts of animals',['XR-P1-02'],[
['Which animal has feathers?','Bird',['Fish','Dog','Frog'],'Birds have feathers.',T('bird,fish,dog,frog')],
['Which animal has scales and fins?','Fish',['Bird','Cat','Rabbit'],'Fish have scales and fins.',T('fish,bird,cat,rabbit')],
['Which animal has fur?','Cat',['Fish','Snake','Bird'],'Cats have fur.',T('cat,fish,snake,bird')],
['Which part of a bird helps it to fly?','Wings',['Legs','Beak','Eyes'],'Wings help a bird fly.'],
['Which part of a fish helps it to swim?','Fins',['Wings','Feet','Horns'],'Fins and tail help it swim.'],
['How many legs does a dog have?','4',['2','6','8'],'A dog has four legs.'],
['How many legs does a bird have?','2',['4','6','8'],'A bird has two legs.'],
['How many legs does an ant have?','6',['4','8','2'],'Insects have six legs.'],
['How many legs does a spider have?','8',['6','4','2'],'Spiders have eight legs.'],
['Which animal has a shell on its back?','Snail',['Cat','Dog','Bird'],'A snail carries a shell.']]);
add('P1','XR-P1-04','Plants','Parts of a plant',['XR-P1-02'],[
['Which part of the plant is shown by the letter D?','Roots',['Flower','Leaf','Stem'],'D points to the roots at the bottom.',plant],
['Which part of the plant is shown by the letter A?','Flower',['Roots','Leaf','Stem'],'A points to the flower at the top.',plant],
['Which part of the plant is shown by the letter B?','Leaf',['Roots','Flower','Stem'],'B points to a leaf.',plant],
['Which part of the plant is shown by the letter C?','Stem',['Roots','Flower','Leaf'],'C points to the stem.',plant],
['Which part of a plant takes in water from the soil?','Roots',['Leaves','Flower','Fruit'],'Roots take in water.'],
['Which part of a plant holds it up?','Stem',['Roots only','Seed','Petal'],'The stem supports the plant.'],
['Which part of a plant often has bright colours and a nice smell?','Flower',['Root','Stem','Soil'],'Flowers are bright.'],
['Where do seeds grow?','In fruits',['In roots','In soil only','In the sky'],'Many fruits have seeds inside.'],
['Which part do we usually eat when we eat spinach?','Leaf',['Root','Flower','Seed'],'Spinach is a leaf.'],
['Which part do we eat when we eat a carrot?','Root',['Leaf','Flower','Stem'],'A carrot is a root.']]);
add('P1','XR-P1-05','Animals','What animals eat',['XR-P1-03'],[
['What does a cow eat?','Grass',['Meat','Fish','Insects'],'Cows eat plants.',T('cow,grass')],
['What does a lion eat?','Meat',['Grass','Leaves only','Fruit only'],'Lions eat other animals.',T('lion,meat')],
['What does a bird feed its chicks?','Worms or seeds',['Stones','Plastic','Sand'],'Parent birds bring food.'],
['What does a rabbit eat?','Carrots and grass',['Meat','Fish','Insects'],'Rabbits eat plants.'],
['What does a cat eat?','Fish and meat',['Grass','Leaves','Stones'],'Cats eat meat.'],
['What do baby mammals drink?','Milk',['Juice','Soup','Tea'],'Baby mammals drink their mother\'s milk.'],
['What does a monkey eat?','Fruit',['Stones','Metal','Sand'],'Monkeys eat fruit.'],
['What does a frog eat?','Insects',['Grass','Bread','Stones'],'Frogs catch insects.'],
['Which animal eats only plants?','Rabbit',['Tiger','Eagle','Crocodile'],'A rabbit eats plants only.',T('rabbit,tiger,eagle,crocodile')],
['Which animal eats other animals?','Tiger',['Rabbit','Cow','Deer'],'Tigers eat meat.',T('rabbit,tiger,cow,deer')]]);
add('P1','XR-P1-06','Animals','Animal homes',['XR-P1-03'],[
['Where does a bird live?','Nest',['Hive','Pond','Web'],'A bird lives in a nest.'],
['Where does a bee live?','Hive',['Nest','Pond','Burrow'],'Bees live in hives.'],
['Where does a spider live?','Web',['Nest','Kennel','Stable'],'Spiders make webs.'],
['Where does a fish live?','Water',['Tree','Nest','Burrow'],'Fish live in water.'],
['Where does a dog often sleep?','Kennel',['Hive','Web','Pond'],'A kennel is a dog\'s home.'],
['Where does a rabbit live?','Burrow',['Nest in a tree','Pond','Web'],'Rabbits dig burrows.'],
['Where does a horse live?','Stable',['Hive','Web','Nest'],'Horses live in stables.'],
['Where do ants live?','Anthill (colony)',['Hive','Web','Pond'],'Ants live in colonies.'],
['Where do monkeys often live?','Trees',['Water','Burrows','Webs'],'Monkeys climb trees.'],
['Where does a frog often live?','Near water',['In a hive','On a web','In a kennel'],'Frogs live near ponds.']]);
add('P1','XR-P1-07','Materials','Hard, soft, rough and smooth',[],[
['Which is hard?','A stone',['A sponge','A pillow','A cotton ball'],'Stones are hard.',T('stone,sponge,pillow,cotton ball')],
['Which is soft?','A pillow',['A stone','A spoon','A brick'],'Pillows are soft.',T('stone,pillow,spoon,brick')],
['Which is rough?','Sandpaper',['Glass','A mirror','A plastic ball'],'Sandpaper feels rough.',T('sandpaper,glass,mirror,plastic ball')],
['Which is smooth?','Glass',['Sandpaper','A brick wall','Tree bark'],'Glass feels smooth.',T('sandpaper,glass,brick wall,tree bark')],
['A towel feels','Soft',['Hard','Sharp','Heavy like a rock'],'Towels are soft.'],
['A table is usually','Hard',['Soft','Squishy','Sticky'],'Tables are hard.'],
['Which material is bendy?','Rubber band',['Stone','Brick','Glass'],'Rubber bends and stretches.'],
['Which is shiny?','A mirror',['A brick','A cloth','A cardboard box'],'Mirrors shine.'],
['Which is see-through?','Glass',['Wood','Metal','Cardboard'],'We can see through glass.'],
['Which feels sticky?','Honey',['Water','A spoon','A pencil'],'Honey is sticky.']]);
add('P1','XR-P1-08','Materials','Float or sink',['XR-P1-07'],[
['Which will float on water?','A wooden stick',['A coin','A stone','A key'],'Wood floats.',T('wooden stick,coin,stone,key')],
['Which will sink in water?','A stone',['A leaf','A cork','A feather'],'Stones sink.',T('stone,leaf,cork,feather')],
['Which will float on water?','A plastic duck',['A coin','A marble','A nail'],'Light, hollow objects float.',T('plastic duck,coin,marble,nail')],
['Which will sink in water?','A coin',['A cork','A sponge','A leaf'],'Coins are metal and sink.',T('coin,cork,sponge,leaf')],
['A leaf dropped on a pond will','Float',['Sink at once','Disappear','Burn'],'Leaves float.'],
['A marble dropped in water will','Sink',['Float','Fly','Melt'],'Marbles sink.'],
['A paper boat on water will','Float',['Sink at once','Burn','Fly'],'Paper boats float for a while.'],
['Which will sink in water?','A key',['A feather','A cork','A leaf'],'Keys are metal and sink.'],
['Which will float on water?','A cork',['A nail','A coin','A stone'],'Cork floats.'],
['Which will float on water?','An empty plastic bottle with the cap on',['A stone','A coin','A marble'],'Air inside helps it float.']]);
add('P2','XR-P2-01','Weather','Weather and what we wear',[],[
['What do we use when it rains?','Umbrella',['Sunglasses','Sweater','Scarf'],'An umbrella keeps us dry.',T('umbrella,sunglasses,sweater,scarf')],
['What do we wear when the Sun is very bright?','Hat and sunglasses',['Raincoat','Gloves','Boots in snow'],'They protect us from the Sun.'],
['What is the weather when we see dark clouds and water falling?','Rainy',['Sunny','Snowy','Clear'],'Rain falls from dark clouds.'],
['What is the weather when the sky is clear and the Sun shines?','Sunny',['Rainy','Stormy','Cloudy'],'A clear sky with sunshine is sunny.'],
['Which weather makes kites fly high?','Windy',['Still','Rainy','Foggy'],'Wind lifts kites.'],
['What do clouds look like on a cloudy day?','Many clouds cover the sky',['No clouds','Only stars','Only the Moon'],'Cloudy skies are covered.'],
['Singapore is usually','Hot and wet',['Cold with snow','Dry desert','Always frozen'],'Singapore has a warm, rainy climate.'],
['After rain, the ground is','Wet',['Dry','On fire','Frozen'],'Rain makes the ground wet.'],
['Thunder is a','Loud sound',['Bright light only','Smell','Taste'],'Thunder is a loud noise in a storm.'],
['Lightning is a','Bright flash',['Loud sound only','Cold wind','Smell'],'Lightning is a bright flash in the sky.']]);
add('P2','XR-P2-02','Day and night','The Sun, Moon and sky',[],[
['What do we see in the sky in the day?','The Sun',['Stars shining brightly','Only the Moon','Nothing'],'The Sun gives us light in the day.',sky(true)],
['What can we often see in the sky at night?','The Moon and stars',['The Sun','A rainbow','Only clouds'],'The Moon and stars show at night.',sky(false)],
['Which gives us light and heat in the day?','The Sun',['The Moon','Stars','A cloud'],'The Sun gives light and heat.'],
['When do we usually sleep?','At night',['At noon','At sunrise only','At lunch'],'Night is dark and quiet.'],
['The Sun rises in the','Morning',['Evening','Night','Midnight'],'The Sun rises at dawn.'],
['The Sun sets in the','Evening',['Morning','Noon','Dawn'],'Sunset is in the evening.'],
['Which is hotter?','The Sun at noon',['The Moon at night','A star','Rain'],'Noon sunshine is the hottest.'],
['Why is it dark at night?','Our part of the Earth is facing away from the Sun',['The Sun goes out','Clouds eat the Sun','The Moon blocks the Sun'],'Earth spins, so our side turns away from the Sun.'],
['Which of these is a source of light?','The Sun',['The Moon','A mirror','A book'],'The Sun makes its own light.'],
['A shadow is made when','Something blocks the light',['It is raining','The wind blows','We sleep'],'Light cannot pass through objects that block it.']]);
add('P2','XR-P2-03','Our body','Staying healthy',['XR-P1-01'],[
['Which food helps us grow strong?','Fruits and vegetables',['Sweets only','Soft drinks only','Chips only'],'A balanced diet keeps us healthy.',T('fruit,vegetables,rice,milk')],
['How many hours of sleep do children need each night?','About 9 to 11',['2','4','15'],'Children need plenty of sleep.'],
['Which keeps our hands clean?','Washing with soap and water',['Wiping on clothes','Rubbing on the floor','Blowing on them'],'Soap removes germs.'],
['Which is good exercise?','Playing outside',['Watching TV all day','Sleeping all day','Sitting still'],'Exercise strengthens the body.'],
['How often should we brush our teeth?','Twice a day',['Once a year','Never','Only on Sunday'],'Brushing keeps teeth healthy.'],
['Which drink is best for our body?','Water',['Soft drink','Sweet tea only','Juice with lots of sugar'],'Water is the best drink.'],
['Which part of our body helps us to breathe?','Lungs',['Stomach','Hair','Nails'],'Lungs take in air.'],
['Which part of our body pumps blood?','Heart',['Lungs','Brain','Tongue'],'The heart pumps blood.'],
['Which part of our body helps us think?','Brain',['Stomach','Heart','Knee'],'The brain controls thinking.'],
['Which part of our body holds our body up?','Bones',['Hair','Nails','Skin'],'Bones give shape and support.']]);
add('P2','XR-P2-04','Observing','Sorting and observing',[],[
['Sort these by colour. Which one is different?','The yellow banana',['Green leaf','Green frog','Green grass'],'Three are green; the banana is yellow.',T('green leaf,green frog,yellow banana,green grass')],
['Which one does not belong to the group of fruits?','Carrot',['Apple','Orange','Banana'],'A carrot is a vegetable root.',T('apple,orange,banana,carrot')],
['Which one does not belong to the group of animals?','Tree',['Dog','Fish','Bird'],'A tree is a plant.',T('dog,fish,tree,bird')],
['Which one is bigger?','An elephant',['A mouse','An ant','A cat'],'Elephants are the largest of these.'],
['Which tool helps us see tiny things?','Magnifying glass',['Ruler','Spoon','Comb'],'A magnifying glass makes things look larger.'],
['Which tool helps us measure length?','Ruler',['Spoon','Cup','Mirror'],'A ruler measures length.'],
['Which tool tells us how hot something is?','Thermometer',['Ruler','Scale','Clock'],'A thermometer measures temperature.'],
['Which tool tells us how heavy something is?','Weighing scale',['Ruler','Thermometer','Clock'],'A scale measures mass.'],
['Which of these is a way to observe?','Looking closely',['Guessing without looking','Closing our eyes','Sleeping'],'We observe using our senses.'],
['Which one is round?','A ball',['A box','A book','A ruler'],'A ball is round.']]);
add('P2','XR-P2-05','Animals','Animal groups',['XR-P1-03'],[
['Which group does a sparrow belong to?','Birds',['Fish','Insects','Mammals'],'It has feathers and wings.'],
['Which group does a goldfish belong to?','Fish',['Birds','Insects','Mammals'],'It lives in water and has fins.'],
['Which group does a butterfly belong to?','Insects',['Birds','Fish','Mammals'],'It has six legs and wings.'],
['Which group does a cat belong to?','Mammals',['Birds','Fish','Insects'],'It has fur and feeds milk to its babies.'],
['Which animal lays eggs?','Hen',['Cow','Dog','Cat'],'Hens lay eggs.'],
['Which animal gives birth to live babies and feeds them milk?','Cow',['Hen','Fish','Frog'],'Cows are mammals.'],
['Which animal is an insect?','Ant',['Spider','Snail','Worm'],'An ant has six legs.'],
['Which animal is NOT an insect?','Spider',['Ant','Bee','Butterfly'],'A spider has eight legs.'],
['Which animals can fly?','Birds',['Fish','Dogs','Snails'],'Most birds fly.'],
['Which animal lives on land and in water?','Frog',['Cow','Cat','Hen'],'Frogs live in both.']]);
add('P2','XR-P2-06','Plants','What plants need',['XR-P1-04'],[
['What do plants need to grow?','Water, light and air',['Only sweets','Only plastic','Only toys'],'These help plants grow.'],
['Where do plants get water from?','Soil',['Rocks only','Plastic','Cloth'],'Roots take water from soil.'],
['A plant kept in a dark cupboard will','Grow weak and pale',['Grow strong and green','Make candy','Turn into an animal'],'Plants need light.'],
['If we forget to water a plant, it will','Droop and dry up',['Grow faster','Sing','Turn blue'],'Plants need water.'],
['Which part of a plant makes its food using sunlight?','Leaf',['Root','Seed','Petal'],'Leaves make food.'],
['A seed needs ___ to start growing.','Water',['Plastic','Metal','Sand only with no water'],'Seeds sprout when they get water.'],
['Where should we put a pot plant to grow well?','Near a window with light',['In a dark box','In a freezer','Under the bed'],'It needs light.'],
['What do plants give out that we need?','Oxygen',['Plastic','Smoke','Metal'],'Plants give oxygen.'],
['Which of these is a seed?','A bean',['A leaf','A root','A petal'],'Beans are seeds.'],
['A tiny plant that grows from a seed is a','Seedling',['Fruit','Flower','Root'],'A seedling is a young plant.']]);
add('P2','XR-P2-07','Materials','Materials and their uses',['XR-P1-07'],[
['Why are windows made of glass?','We can see through it',['It is soft','It is sticky','It floats'],'Glass is clear.'],
['Why are raincoats made of plastic?','Water cannot pass through it',['It is heavy','It is sticky','It is hot'],'Plastic is waterproof.'],
['Why are pots made of metal?','Metal can be heated and is strong',['Metal is soft','Metal floats','Metal is see-through'],'Metal conducts heat and is strong.'],
['Why are pillows filled with soft material?','To be comfortable',['To be heavy','To be sharp','To be hot'],'Soft stuff is comfortable.'],
['Which material is best for making a towel?','Cloth',['Metal','Glass','Stone'],'Cloth soaks up water.'],
['Which material is best for a table top?','Wood',['Paper','Cotton ball','Sponge'],'Wood is hard and strong.'],
['Which material is best for a shopping bag that holds heavy things?','Strong cloth',['Tissue paper','Cotton wool','Leaf'],'Strong cloth does not tear easily.'],
['Why are tyres made of rubber?','Rubber is bendy and grips the road',['Rubber is see-through','Rubber is sticky like glue','Rubber is a metal'],'Rubber grips and absorbs bumps.'],
['Which material can be used to make a ball that bounces?','Rubber',['Glass','Stone','Wood'],'Rubber bounces.'],
['Which material is used to make a book?','Paper',['Metal','Glass','Stone'],'Pages are paper.']]);
add('P2','XR-P2-08','Our body','Body parts and their jobs',['XR-P2-03'],[
['What do our legs help us to do?','Walk and run',['Hear','Smell','Taste'],'Legs help us move.'],
['What do our hands help us to do?','Hold things',['See','Smell','Hear'],'Hands grip things.'],
['What does our skin do?','Covers and protects our body',['Pumps blood','Helps us think','Holds us up'],'Skin protects.'],
['What does our stomach do?','Digests food',['Helps us see','Helps us hear','Pumps blood'],'Food is broken down in the stomach.'],
['Which part helps us to chew food?','Teeth',['Nails','Hair','Ears'],'Teeth bite and chew.'],
['Which part helps us to swallow and talk?','Mouth and throat',['Elbows','Knees','Toes'],'We use our mouth to talk.'],
['What do our ears do?','Help us hear',['Help us see','Help us smell','Help us taste'],'Ears hear.'],
['What do our knees help us to do?','Bend our legs',['Hear','See','Smell'],'Knees are joints.'],
['Which part of the body do we use to think and remember?','Brain',['Elbow','Heel','Nail'],'The brain controls thinking.'],
['Which part of the body protects the brain?','Skull',['Elbow','Nail','Hair only'],'The skull is a hard bone around the brain.']]);
if(typeof S!=="undefined")S.push(...X);if(typeof module!=="undefined")module.exports=X;})();
