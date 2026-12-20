// TH.E Anywhere: distractor length balance for listening questions (the correct option was clearly the longest).
// Thinking Hack™ · VocaBobby™ · © Christine Sebastian, all rights reserved, no copying.
(function(){
const F={
'So others can see the cyclist from far away':['So the road looks brighter at night','So the battery is used up faster','So the bicycle looks like a new one'],
'He knew someone would come back for it':['He wanted to use the umbrella himself','He planned to give the umbrella away','He was told by the owner to hide it'],
'Primary six pupils and their parents':['The class teachers by themselves','The canteen vendors and their helpers','Primary four pupils and prefects'],
'At the temporary stop beside the petrol station':['At the usual stop beside the busy market','Inside the shopping centre building near it','At the nearest MRT station exit nearby'],
'Hold the party at Sam\'s house':['Cancel the party for this year','Move the party to the next Monday','Take everyone to a restaurant'],
'Wait for the crowd to thin or take buses from the main road':['Hurry onto the first crowded shuttle bus there','Leave their journeys for the next day instead','Ask the staff for a full refund at once'],
'Students\' scores may show they concentrate less than they think':['Students always get full marks when music plays','Music has no effect on any student at all, ever','Test results are usually marked wrongly by teachers'],
'Compare a task done with music against a similar task without it':['Never study with any kind of background sound at all','Choose songs with lyrics to help you stay awake longer','Study only after you have listened to some music first'],
'She thought she was only giving up her time for others':['She expected it to be easy and a lot of fun','She believed it was a complete waste of effort','She was forced to join by her school'],
'Students said they have activities after school':['The school wants more books to be borrowed','New librarians have been hired for the evening','The examinations will start earlier this year'],
'Secondary Four students preparing for examinations':['All students who bring a laptop with them','Teachers who need a quiet place to mark papers','Students who want somewhere to eat lunch'],
'Cycling routes that are joined together':['More road closures every weekend morning','Cheaper bicycles for large families','Fewer old shophouses along the route'],
'Their body clock shifts later during adolescence':['They drink too much coffee in the evening','They have more homework than most adults','Their bedrooms are brighter than other rooms'],
'The light tricks the brain into thinking it is day':['Screens use too much electricity at night','Games make teenagers too excited to sleep','Phones can damage the eyes after dark'],
'The playgrounds have no shade in the afternoon':['The playgrounds are far too small for children','The park is too far away from the homes','The trees are cut down too often by workers'],
'By pointing out the project is small and doing nothing also has a cost':['By promising that residents will pay nothing at all for it','By admitting that the cost is far too high for the town','By asking the council to cancel several of its other projects'],
'The haze makes the air unsuitable outdoors':['The field is being repaired by workers','Eastlake asked the school for a new date','There are not enough players to fill the field']
};
(window.FR_SKILLS||[]).filter(s=>s.listening).forEach(s=>s.items.forEach(it=>it.qs.forEach(r=>{if(F[r[1]])r[2]=F[r[1]].slice()})));
})();
