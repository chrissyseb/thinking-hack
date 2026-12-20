// Quiz distractor repairs: comparable length and plausible, so the longest option is not the giveaway. Thinking Hack™ · VocaBobby™ · © Christine Sebastian, all rights reserved, no copying.
(function(){const FIX={
'0.2':['Makes the prompt longer so it looks more serious','Makes the AI sound more polite when it replies'],
'0.3':['Nothing more, because the idea is enough','Your password, so the AI can log in for you'],
'0.4':['A paid tool that writes prompts for you','A type of app that you build with no code'],
'0.5':['Nothing, because the AI can already see the problem','Only the words "it is broken" with no detail'],
'1.0':['Replaces all of the testing you would have done','Needs you to learn coding before you can start'],
'1.2':['Only that it is broken and needs fixing','Nothing, because the builder will find the bug itself'],
'1.5':['To slow down the builder so it is safer','To use up more memory on your computer'],
'2.0':['Animation that plays as the page loads','Video that fills the top of the page'],
'2.4':['Delete it, in case something went wrong','Hide it until someone asks to see it'],
'2.5':['Make the page louder when it first opens','Add a video to every picture on the page'],
'3.1':['Guess an answer that sounds most likely','Stay silent and let the customer wait'],
'3.5':['A secret key that unlocks your account','A password for the tool that runs the bot'],
'4.2':['Nothing, because the automation is trusted','Only the colours chosen for the messages'],
'5.2':['Take real money from real customers first','Skip the checks that you would otherwise do'],
'5.4':['Only a logo and a short name for the project','Your password, so readers can try the app'],
'5.5':['Add every idea that any user suggests','Ignore the feedback until the next big launch']
};
M.forEach((m,mi)=>m.Q.forEach((q,qi)=>{const f=FIX[mi+'.'+qi];if(!f)return;const ok=q[1][q[2]],o=f.slice(0,q[1].length-1);o.splice(q[2],0,ok);q[1]=o}));
})();
