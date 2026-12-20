// Quiz distractor repairs: comparable length and plausible, so the longest option is not the giveaway. Thinking Hack™ · VocaBobby™ · © Christine Sebastian, all rights reserved, no copying.
(function(){const FIX={
'0.1':['A slow answer caused by a weak internet link','An image that the AI has drawn by mistake'],
'1.0':['Give me the answer so I can copy it down','Write the whole thing in my own style for me'],
'1.3':['Cramming the night before is the better habit','They work equally well for long-term memory'],
'1.5':['Write it for you so you can hand it in','Hide your mistakes so the teacher cannot see them'],
'2.3':['It is too polite for the AI to act on','It is too short for the AI to read properly'],
'2.5':['The AI makes the answer longer than before','The AI is being polite to you as a courtesy'],
'3.0':['A popular TikTok video that explains the law','The AI tool\'s memory of what it read once'],
'3.2':['Share it fast so your friends see it first','Add some emojis to show how you feel about it'],
'3.3':['Use it as it is because it sounds exact','Round it off so that it looks more believable'],
'3.4':['Pay quickly so the boss is not kept waiting','Ask an AI chatbot whether the voice sounds real'],
'3.6':['Is the answer short enough to read quickly?','Is the AI tool free for everyone to use?'],
'4.0':['Your own password for a school account','A friend\'s NRIC number with their name'],
'4.1':['Fine, because the AI wrote it so well','Smart, because it saves time on every essay'],
'4.2':['Nothing, because the AI is only a tool','Your horoscope for the week ahead'],
'4.6':['Give it, because the chatbot seems friendly','Share it with friends so they can try it too'],
'5.4':['Stop learning now, because the course is over','Share your password with a friend to compare tools']
};
M.forEach((m,mi)=>m.Q.forEach((q,qi)=>{const f=FIX[mi+'.'+qi];if(!f)return;const ok=q[1][q[2]],o=f.slice(0,q[1].length-1);o.splice(q[2],0,ok);q[1]=o}));
})();
