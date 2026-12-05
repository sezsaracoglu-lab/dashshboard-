(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const store={get(k,d){try{const v=localStorage.getItem('psysci1_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('psysci1_'+k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const K={N:'#34466b',G:'#c9a96e',D:'#a8854a',C:'#2f8a57',R:'#c0392b',mu:'#6b7280',B:'#222'};
const T=(x,y,s,o='')=>`<text x="${x}" y="${y}" ${o}>${s}</text>`;
const R=(x,y,w,h,f,s='none',r=12,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" ${e}/>`;
const mid='text-anchor="middle"';
const ORDER=['r-logic','r-manip','r-between','r-within','r-results','r-lecture'];
const NEXTL={'r-logic':'Next section: Manipulating independent variables →','r-manip':'Next section: Between-subjects designs →','r-between':'Next section: Within-subjects designs →','r-within':'Next section: Examining the results →','r-results':'Next: from the lecture, choosing and balancing a design →','r-lecture':'Back to the theme map →'};

/* ---------- lightbox ---------- */
const lb=document.createElement('div');lb.id='lbox';lb.hidden=true;lb.innerHTML='<button class="x" type="button">✕ Close</button><div class="in"></div>';document.body.appendChild(lb);
lb.addEventListener('click',e=>{if(e.target===lb||e.target.closest('.x'))lb.hidden=true});

/* ---------- navigation ---------- */
function show(p){let st=0;const m=String(p).match(/^(.*)-(\d+)$/);if(m&&$('#p-'+m[1])){p=m[1];st=+m[2]}if(!$('#p-'+p))p='start';$$('.panel').forEach(x=>x.classList.toggle('on',x.id==='p-'+p));$$('.nb[data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p===p));if(!st&&location.hash!=='#'+p)history.replaceState(null,'','#'+p);if(window.psWalk)window.psWalk(p,st);scrollTo(0,0)}
window.psShow=show;
document.addEventListener('click',e=>{const b=e.target.closest('[data-p],[data-go]');if(!b)return;show(b.dataset.p||b.dataset.go)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.hidden=true});

/* ---------- walk-through engine ---------- */
const seen=new Set(store.get('seen',[]));
const TOTAL=$$('.walk .step').length;
function prog(){const t=$('#progT'),b=$('#progB');if(t)t.textContent=seen.size+' of '+TOTAL+' walk-through steps visited';if(b)b.style.width=(100*seen.size/Math.max(1,TOTAL))+'%';if(typeof gotProg==='function')try{gotProg()}catch(e){}}
const WALK={};
$$('.walk').forEach(w=>{
  const id=w.id.slice(2),steps=$$('.step',w),rail=$('.rail[data-walk="'+id+'"]');
  const W={i:0,go(i){i=Math.max(0,Math.min(steps.length-1,i));W.i=i;steps.forEach((s,k)=>s.classList.toggle('on',k===i));
    const rb=$$('button',rail);rb.forEach((b,k)=>{b.classList.toggle('on',k===i);b.classList.toggle('done',seen.has(id+':'+(k+1))&&k!==i)});
    if(rb[i])rb[i].scrollIntoView({block:'nearest',inline:'center'});
    if($('#p-'+id).classList.contains('on')){seen.add(id+':'+(i+1));store.set('seen',[...seen]);prog()}}};
  steps.forEach((s,i)=>{
    const b=document.createElement('button');b.type='button';b.innerHTML='<i>'+(i+1)+'</i>'+esc(s.dataset.t);b.onclick=()=>{W.go(i);history.replaceState(null,'','#'+id+'-'+(i+1))};rail.appendChild(b);
    const nav=document.createElement('div');nav.className='snav';
    nav.innerHTML=(i?'<button class="btn ghost" data-d="-1">← '+esc(steps[i-1].dataset.t)+'</button>':'<span></span>')+(i<steps.length-1?'<button class="btn" data-d="1">'+esc(steps[i+1].dataset.t)+' →</button>':'<button class="btn" data-next="1">'+(NEXTL[id]||'Next →')+'</button>');
    s.appendChild(nav);
    nav.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>{W.go(i+(+x.dataset.d));history.replaceState(null,'','#'+id+'-'+(i+1+(+x.dataset.d)));rail.scrollIntoView({behavior:'smooth'})});
    const nx=nav.querySelector('[data-next]');if(nx)nx.onclick=()=>show(ORDER[ORDER.indexOf(id)+1]||'start');
  });
  WALK[id]=W;W.go(0);
});
prog();

/* ---------- teaching extras per step ---------- */
const TT={
'r-manip-1':{fit:'The theme asks how a researcher can be sure that the one thing they changed caused the difference. This section is about building "the one thing they changed".',
 think:'Planning a recipe test. Before you cook you decide: do I vary how much salt, or which kind of salt? How many versions do I make? And which version is the normal one I compare with?',
 friend:'"Changing one thing in an experiment sounds simple, but it hides three choices: is it more or less of something or a different kind, how many versions do you make, and what do you compare them with."',
 hook:'Kind, count, comparison.',
 tip:'When a question describes an experiment, first list its conditions. Almost every question in this section starts from that list.'},
'r-manip-2':{fit:'How you make the conditions differ decides what kind of answer the experiment can give: "how much" needs amounts, "which kind" needs types.',
 key:'Quantitative manipulation: conditions differ in the amount of a factor. Qualitative manipulation: conditions differ in the type of a factor.',
 think:'A coffee machine. Stronger or weaker coffee is a change of amount. Coffee or tea is a change of type.',
 friend:'"If the groups get different amounts of the same thing, like 1, 2 or 3 hours of practice, that is quantitative. If they get different kinds of thing, like three teaching methods, that is qualitative."',
 hook:'Amount = quantitative. Type = qualitative.',
 tip:'Judge the independent variable, not the dependent variable. A study that counts something (a number) can still have a qualitative manipulation, like the colour study.'},
'r-manip-3':{fit:'More levels let the "one thing changed" speak in more detail, but every level has to be paid for in participants, money and time.',
 key:'A single-factor design has one independent variable with at least two levels. With more than two levels it is a multilevel design.',
 think:'A volume knob with two positions, off and loud, tells you less than a knob with five positions. But testing five positions takes longer.',
 friend:'"One independent variable is called single-factor. Its conditions are called levels. You need at least two. How many more depends on your question and on how many people, euros and hours you have."',
 hook:'Factor counts variables. Level counts conditions.',
 tip:'Do not confuse the two counts. "Single-factor, multilevel" means one independent variable with three or more conditions.'},
'r-manip-4':{fit:'If the levels are too few, the experiment can still show that X changes Y but gives a wrong picture of how. Being sure includes being sure of the shape.',
 key:'With two levels a graph can only be a straight line. To examine a nonlinear relation you need three or more levels.',
 think:'Two photos of a journey, one at the start and one at the end, cannot show whether the road went straight or over a mountain. You need photos in between.',
 friend:'"Asch found that conformity shoots up when a group grows to about four people and then hardly changes. If he had only tested a group of 1 and a group of 15, he would have drawn a straight line between them and missed that completely."',
 hook:'Two points, one straight line.',
 tip:'In Figure 8.2 the vertical axis is the percentage of errors, meaning trials on which the participant conformed to the wrong answer. The dashed line is hypothetical; the solid line is what Asch found.'},
'r-manip-5':{fit:'Here the levels reveal something the researcher could not have asked for directly: a gap between what people do and what they think they do.',
 key:'Actual performance fell linearly with alcohol dose, but self-perceived impairment appeared only at the highest dose. Only a multilevel design could show that difference in shape.',
 think:'A phone battery that drains steadily while the icon stays green until 10% and then suddenly turns red. The drain was there all along; the warning came late.',
 friend:'"People drank nothing, a little, a moderate amount or a lot. Their real performance went down in a straight line as the dose went up. But they only felt it at the highest dose. With just \'nothing\' and \'a lot\' you would never have seen that."',
 hook:'The damage is a slope, the feeling is a cliff.',
 tip:'Keep the three outcomes apart: sleepiness (linear increase), actual performance (linear decrease), self-perceived impairment (nonlinear, Figure 8.3).'},
'r-manip-6':{fit:'A difference only means something against a standard. The control condition is that standard for "the one thing changed".',
 key:'Experimental condition: a treatment or active level. Control condition: no treatment or a baseline level. Whether you need one depends on the question.',
 think:'A "before" photo next to the "after" photo. Without the before photo you cannot say what the diet did.',
 friend:'"The experimental group gets the thing you are testing. The control group gets nothing, or just the normal amount. But if you only want to know which of six emotions is easiest to recognise, you compare the six with each other and need no control group."',
 hook:'Control = the "before" photo.',
 tip:'A control condition is not always "nothing". For variables that cannot be absent, such as temperature, it is a baseline level.'},
'r-manip-7':{fit:'This step gathers how "the one thing changed" is built, so that what follows can be about who experiences it.'},
'r-between-1':{fit:'Being sure that the change caused the difference requires that the people in the conditions do not differ. This section takes the case where they are different people.',
 think:'A cooking contest in which each judge tastes only one dish. No judge can compare, and no dish is tasted by a judge who is already full.',
 friend:'"In a between-subjects design every participant does only one condition. In the note-taking example, ten students take notes by hand and ten others on a laptop, all watching the same recorded lecture."',
 hook:'Between = between different people.',
 tip:'Mueller and Oppenheimer (2014): laptop users took more notes and more verbatim notes, and showed poorer conceptual learning. The independent variable was always between-subjects.'},
'r-between-2':{fit:'Each advantage is a rival explanation that never gets the chance to arise: nothing carries over, and nobody guesses the hypothesis.',
 key:'Between-subjects designs avoid carry-over between conditions, need only one set of materials, make it less likely that participants guess the hypothesis, and are sometimes the only possible design.',
 think:'You can only see a film for the first time once. To compare first reactions to two endings, you need two audiences.',
 friend:'"If people do only one condition, nothing from another condition can rub off on them and they have no idea what the other groups got. And some things simply cannot be done twice, like a duckling\'s first meeting with an adult duck."',
 hook:'One first impression per duckling.',
 tip:'Hess (1959): imprinting most likely with first exposure at 13 to 16 hours after hatching; by 32 hours only a small percentage. Conclusion: a critical period.'},
'r-between-3':{fit:'Different people bring their differences along. That extra variation makes it harder to be sure that an effect is there at all.',
 key:'Between-subjects designs are less sensitive (the independent variable has to "work harder") and need more participants.',
 think:'Listening for a quiet voice in a busy café. The voice is the effect; the chatter is the difference between people. In a silent room the same voice is easy to hear.',
 friend:'"Two groups of different people are never exactly alike, so part of any difference between them is just the people. A real effect has to be bigger to stand out. And you need a fresh group for every condition, so the numbers add up fast."',
 hook:'More noise, more people.',
 tip:'Participants needed: between-subjects = conditions × people per condition. Within-subjects = people per condition.'},
'r-between-4':{fit:'Random assignment is the between-subjects answer to "maybe the groups differed from the start". This step shows how strong that answer is, and where it stops.',
 key:'Random assignment makes groups equivalent overall, not identical, and it does so more reliably as the number of participants grows.',
 think:'Shuffling a deck and dealing two hands. With two cards each, one hand can easily get both aces. With twenty-six cards each, the aces are usually spread.',
 friend:'"Random assignment does not make people the same. It spreads their differences over the groups without favouring any group. With lots of people that works almost every time; with a handful, chance can still stack one group."',
 hook:'Equivalent, not identical. Confident, not certain.',
 tip:'Use the chapter\'s wording: researchers can assume "with a high level of confidence" that the groups are equivalent. Never "guarantees".'},
'r-between-5':{fit:'Block randomization keeps chance from accidentally creating the very confound section 1 warned about: one condition tested more often at a certain time.',
 key:'Block randomization runs the conditions in rounds. Each round contains every condition once, in a new random order.',
 think:'Dealing cards one full round at a time. However the order inside a round falls, no player is ever more than one card ahead.',
 friend:'"With plain random assignment you get streaks and unequal groups. With block randomization you do one round of all conditions in random order, then another round, and so on. So the groups stay the same size and every condition is spread over mornings and afternoons."',
 hook:'Random inside the round, equal across the rounds.',
 tip:'Number of blocks = number of participants wanted per condition (when each session has one participant). 30 per condition means 30 blocks.'},
'r-between-6':{fit:'Matching removes one specific rival explanation by design: the groups cannot differ much on the matched characteristic.',
 key:'Matched-groups design: form sets of similar participants on a matching variable, then randomly assign the members of each set to the conditions.',
 think:'Picking fair teams: line the players up from best to worst, then split each neighbouring pair over the two teams by a coin toss.',
 friend:'"First you test everyone on something that matters, like anagram ability. Then you take the three best and let chance send one to each group, then the next three, and so on. Every group gets someone from every level."',
 hook:'Pair them, then deal.',
 tip:'The matching variable can be the same as the dependent measure, or another variable feared as a confound (such as IQ). Random assignment is still part of the design.'},
'r-between-7':{fit:'A natural-groups design does not change anything, so the theme question cannot be answered by it: there is no "one thing the researcher changed".',
 key:'In a natural-groups design the groups are formed by measuring a subject variable. It is a correlational study, not an experiment.',
 think:'Giving half your friends coffee by a coin toss is an experiment. Comparing friends who already drink coffee with those who do not is a comparison of people who differ in a hundred other ways.',
 friend:'"If you sort people into groups by something they already are, like high or low self-esteem, you have not done an experiment even though you have two groups. You measured, you did not manipulate. So you cannot say which causes which, or whether something else causes both."',
 hook:'Assigned = experiment. Selected = correlational.',
 tip:'The two problems to name: bidirectionality (which way does the cause run?) and the third-variable problem (does something else explain both?).'},
'r-between-8':{fit:'Only one of the two "randoms" answers the theme question. Random assignment is what lets you credit the difference to the change you made.',
 key:'Random sampling decides who is in the study and aims at representativeness. Random assignment decides who gets which condition and aims at equivalent groups.',
 think:'A cooking show. Random sampling would be picking the contestants by lottery from the whole country. Random assignment is drawing lots for which contestant cooks in which kitchen.',
 friend:'"Sampling is about who gets into the study. Assignment is about which condition they land in once they are in. Experiments usually take whoever signs up, and then let chance decide the condition. That is enough to compare the conditions fairly."',
 hook:'Sampling: who gets in. Assignment: who goes where.',
 tip:'If a question says volunteers "signed up" or "responded to a notice", that is convenience sampling. It does not undo random assignment.'},
'r-between-9':{fit:'This step gathers the between-subjects answer to the theme question: keep each person\'s experience to one condition and let chance form the groups.'},
'r-within-1':{fit:'The surest way to keep people differences from posing as an effect is to have no people differences: the same participants in every condition.',
 think:'Trying on three pairs of shoes yourself tells you more than asking three different friends to each try one pair.',
 friend:'"In a within-subjects design everyone does every condition. Instead of 1,800 people each judging one photo, 20 people judge all 90."',
 hook:'Within = within the same people. Also called repeated measures.',
 tip:'The two names mean the same: within-subjects design and repeated-measures design.'},
'r-within-2':{fit:'With the same people in every condition, "the groups differed from the start" stops being a possible explanation.',
 key:'Within-subjects designs need fewer participants (or give more data), are the only option for some questions, and create the most equivalent conditions.',
 think:'Testing two pillows by sleeping on both yourself. You need only one sleeper, and you know the sleeper was the same person both nights.',
 friend:'"The same people do everything, so you need fewer of them and you are comparing each person with themselves. For some questions it is the only way: if you want to know how one brain cell reacts to faces and to cars, you have to show that same cell both."',
 hook:'Same people: fewer, fairer, sometimes the only way.',
 tip:'Kreiman et al. (2000): 427 neurons, 11 patients, nine categories of pictures, up to 600 one-second presentations.'},
'r-within-3':{fit:'The same people remove one confound and bring in another: the place of a condition in the sequence now changes together with the condition.',
 key:'Order effects: progressive effects (practice, fatigue), carryover effects, and sensitization.',
 think:'Tasting three desserts in a row. By the third you are fuller (progressive), the second tasted bland because the first was so sweet (carryover), and you have started to guess what the chef is testing (sensitization).',
 friend:'"When you do several conditions in a row, earlier ones affect later ones. You get better or more tired as you go, one condition colours the next, and you start to notice what is being varied."',
 hook:'Builds up, spills over, wakes you up.',
 tip:'Progressive = depends on how many conditions came before. Carryover = depends on which condition came just before. Sensitization = awareness of the manipulated variable.'},
'r-within-4':{fit:'Counterbalancing is the within-subjects answer to the theme question: make sure position in the sequence is not one more thing that differs between conditions.',
 key:'Counterbalancing arranges the order so that no condition has an overall advantage. It balances order effects; it does not eliminate them.',
 think:'Changing ends at half-time. The wind keeps blowing, but each team plays one half with it and one half against it.',
 friend:'"If everyone does A and then B, you cannot tell whether B is different or people were just tired or practised by then. So half do A first and half do B first. People still get tired, but it is now much less likely that one condition suffers more from it than the other."',
 hook:'Share it out, you cannot switch it off.',
 tip:'Two tools: counterbalancing (who gets which order) and temporal spacing (time between conditions). Cedernaes et al. (2014) used both: counterbalanced order and at least 4 weeks apart.'},
'r-within-5':{fit:'Complete counterbalancing is the strictest way to make sure position cannot explain a difference: every order is used.',
 key:'All-possible-orders design: n! orders, each used by the same number of participants. It meets all three counterbalancing goals but quickly needs too many participants.',
 think:'Seating guests so that every possible seating plan is tried once. Fine for three guests, hopeless for eight.',
 friend:'"With four drinks there are 24 different orders. Complete counterbalancing uses every one of them equally often, so no drink gains anything from its position. The catch is that with seven drinks you would need 5,040 participants."',
 hook:'n! orders: 2, 6, 24, 120, 720, 5,040.',
 tip:'Minimum participants = n!. Larger samples must be a multiple of n!.'},
'r-within-6':{fit:'The Latin square keeps position from favouring a condition with far fewer orders, at the cost of one of the three goals.',
 key:'A Latin square has n orders in which each condition appears once per row and column. A Williams square also balances which condition immediately precedes which.',
 think:'A small sudoku: every symbol once in each row and once in each column.',
 friend:'"Instead of 24 orders you use four cleverly chosen ones. Every drink is first once, second once, third once and last once, and every drink comes right before every other drink exactly once."',
 hook:'Once per row, once per column.',
 tip:'Williams square: reaches Goals 1 and 2, not Goal 3. Odd number of conditions: one square cannot reach Goal 2, so two squares are used.'},
'r-within-7':{fit:'Here chance, not planning, is trusted to keep position from favouring a condition, the same logic as random assignment of people.',
 key:'Random-selected-orders design: each participant gets a randomly drawn order. It works by the laws of probability and needs enough participants.',
 think:'Shuffling a playlist for each listener. No single shuffle is balanced, but over many listeners every song gets every slot about equally often.',
 friend:'"When there are far too many possible orders to use them all, you just draw a random order for each person. It will not be perfectly balanced, but with enough people no condition gets a real advantage."',
 hook:'Shuffle and trust the numbers.',
 tip:'Signal words: "subset of orders randomly selected", "each order administered to one participant". Weakness: few participants.'},
'r-within-8':{fit:'Repeating the conditions gives order effects more chances to even out within each person, and tests whether the result holds across examples.',
 key:'Block-randomization design: every participant completes several blocks, and each block contains all conditions in a newly randomized order.',
 think:'Playing several rounds of a card game with a fresh shuffle each round. Over many rounds the luck of the deal evens out for each player.',
 friend:'"Each person goes through all the drinks, then all of them again in a new random order, and again. With enough rounds, order effects can be counterbalanced even with few people."',
 hook:'Round after round, reshuffled.',
 tip:'Three reasons to repeat conditions: practical (few participants), reliability of responses, generalizability across several stimuli.'},
'r-within-9':{fit:'ABBA balances position by symmetry. It keeps position from explaining a difference only if order effects grow evenly.',
 key:'Reverse counterbalancing: a random order followed by its mirror image gives every condition the same average position. It assumes linear order effects.',
 think:'Walking a hill path there and back. If the path slopes evenly, what you lose uphill you gain downhill. If there is one cliff at the far end, the two halves no longer cancel.',
 friend:'"Zach tastes four colas and then the same four backwards. The first drink is also the last, so on average every drink sits in the middle. That is fair as long as tiredness builds up steadily. If it suddenly hits at the end, the drinks at the two ends lose out."',
 hook:'Mirror in the middle; fair only on an even slope.',
 tip:'Two risks to name: anticipation effects (participants detect the pattern) and nonlinear order effects (the central assumption fails).'},
'r-within-10':{fit:'This step gathers the within-subjects answer to the theme question: same people, and no condition favoured by its place in the order.'},
'r-results-1':{fit:'Being sure that the change caused the difference needs one more thing: being reasonably sure there is a difference at all.',
 think:'A doctor first writes down your temperature (describe) and then judges whether it is outside the normal range (decide).',
 friend:'"First you summarise what each group did, usually with an average. Then you use a test to check whether the difference between the groups could simply be luck."',
 hook:'Describe, then decide.',
 tip:'Means per condition and percentages of trials are descriptive statistics. "Statistically significant" is always the outcome of an inferential test.'},
'r-results-2':{fit:'Chance is the last rival explanation. Statistical significance is the standard for setting it aside.',
 key:'Statistically significant: unlikely to be due simply to chance. Traditionally, less than a 5% probability that chance alone could be responsible.',
 think:'A friend claims to guess cards. Two right in a row is luck. Ten in a row, and you start looking for another explanation.',
 friend:'"Even if a treatment does nothing, two groups will differ a bit by luck. A test tells you how often luck alone would give a difference as big as yours. If that is less than 5% of the time, you call the result statistically significant."',
 hook:'Under 5%: luck is a poor excuse.',
 tip:'Significant does not mean large, important or proven. Not significant does not mean "no effect".'},
'r-results-3':{fit:'The number of conditions you chose in section 2 now decides how the question "is there a difference?" is asked.',
 key:'Two conditions: t test or ANOVA, one step. Three or more: ANOVA on the overall pattern first; post-hoc tests on specific conditions only if it is significant.',
 think:'A smoke alarm and a search. The alarm (ANOVA) says there is a fire somewhere in the building. The search (post-hoc tests) finds the room.',
 friend:'"With two groups you just compare them. With three or more you first check whether they differ at all. Only if they do, you look at which ones differ from which."',
 hook:'Alarm first, then search.',
 tip:'t test: difference between two means. ANOVA: overall pattern of differences among the means. Post-hoc: specific pairs, after a significant ANOVA.'},
'r-results-4':{fit:'The example walks the whole path once and shows the habit that protects a causal claim: never read a conclusion off the bars alone.',
 key:'Three conditions give one overall ANOVA and, if it is significant, three possible post-hoc comparisons.',
 think:'Three runners finish in different times. First you ask whether the times differ more than normal day-to-day variation. Only then is it worth asking who really beat whom.',
 friend:'"In the phone example there are three bars. First one test for all three together. If that says there is something there, you compare them two at a time: no phone with handheld, no phone with hands-free, and handheld with hands-free."',
 hook:'Three bars, three pairs.',
 tip:'Figure 8.7 is hypothetical. Its dependent variable is the number of lane errors. By the definitions of section 2, "no phone" works as the control condition (our reading; the chapter does not label it).'},
'r-results-5':{fit:'This step closes the theme: every section added one link to the answer.'},

'r-logic-1':{fit:'The theme asks how a researcher can be sure that the one thing they changed caused the difference. This step gives the plan in one sentence; the rest of the section shows why the plan works.',
 think:'A cooking test. You bake the same cake twice and change only the oven temperature. If the second cake is drier, the temperature did it, because nothing else was different.',
 friend:'"Chapter 8 is about the simplest experiment: you change one thing, keep the rest the same and measure what happens. The first section explains why that lets you talk about cause and effect."',
 hook:'Change one, hold the rest, measure.',
 tip:'"Single-factor" means one independent variable. It does not mean two conditions: the colour study has one factor (colour) with three conditions.'},
'r-logic-2':{fit:'This is the case the whole chapter leans on. Colour is the "one thing changed"; every later step asks why we may believe it, and nothing else, caused the lower scores.',
 key:'One small change (the ink of a code), three groups formed by chance, one measure: the red group solved fewer anagrams, and the result came back in every replication.',
 think:'A taste test where three groups get the same soup in a red, green or black bowl, and nobody is told the bowl matters. If the red-bowl group rates the soup lower, the bowl is the only thing that differed systematically.',
 friend:'"Students did a short puzzle test. Each had a number in the corner of the pages, written in red, green or black. Nobody knew colour was the point. The red group solved fewer puzzles, and the same happened when the study was repeated in other countries with other tasks."',
 hook:'Red pen, red warning, red code: fewer solved.',
 tip:'Know the three roles by heart: independent variable = colour of the ID code, dependent variable = number of anagrams solved, design = different students per colour, assigned at random.'},
'r-logic-3':{fit:'Being sure that "the one thing you changed" caused the difference starts with being the one who decides what changes, what is measured and what stays the same.',
 key:'Experimental control has three parts: manipulate the independent variable, choose how and when the dependent variable is measured, and regulate everything else.',
 think:'A sound engineer at a mixing desk: one slider is moved on purpose, one meter is watched, and every other slider is taped down.',
 friend:'"Control in an experiment means three things: you decide what gets changed, you decide what gets measured and when, and you keep the rest of the situation the same for everyone."',
 hook:'Manipulate, measure, regulate.',
 tip:'Random assignment belongs to the third lever. It is part of regulating how participants are exposed to the conditions.'},
'r-logic-4':{fit:'This is the heart of the theme question. "Being sure" has a precise meaning: all three criteria are met.',
 key:'Manipulating and measuring let you test covariation and fix the temporal order. Ruling out alternative explanations is the hard part, and it is why control over "everything else" matters.',
 think:'A detective needs three things: the suspect is linked to the crime, was there before it happened, and nobody else fits the facts.',
 friend:'"To say X causes Y you need three things: Y changes when X changes, X came first, and nothing else can explain it. An experiment is built to check the first and to guarantee the second. The third one you have to earn."',
 hook:'Together, before, nothing else.',
 tip:'If a question says a study "found a relationship" or "a difference", that is only the first criterion. Check time order and alternative explanations before accepting a causal claim.'},
'r-logic-5':{fit:'A confound is exactly the situation in which the researcher changed two things at once without meaning to. Then the theme question cannot be answered.',
 key:'An extraneous variable becomes a confounding variable only when it changes together with the independent variable.',
 think:'You test a new running shoe, but you wear it only on days with wind in your back. Faster times: the shoe or the wind? The wind travelled together with the shoe.',
 friend:'"A confound is a second difference between your groups that rides along with the one you created. If all the red-code students were tested in exam week, you cannot tell whether red or exam stress lowered their scores."',
 hook:'A confound is a stowaway: it travels with X.',
 tip:'To show that something is a confound, show that it differs between the conditions. A factor that is the same in all conditions, or spread equally, is not a confound.'},
'r-logic-6':{fit:'Here the theme question gets its first practical answer: for everything around the participant, make it the same, or give every condition an equal share.',
 key:'What can be the same for everyone is held constant. What cannot be the same, such as the time of testing, is balanced across the conditions.',
 think:'A fair race. Everyone runs the same distance on the same track (held constant). Lanes cannot be the same for all, so runners rotate lanes over the heats (balanced).',
 friend:'"You keep the room, the task and the instructions the same for everybody. Things like the time of day cannot be the same, so you make sure each condition is tested equally often in the morning and in the afternoon."',
 hook:'Same where you can, equal shares where you cannot.',
 tip:'Balancing does not remove the influence of a factor. It makes the influence equal across conditions. Experimenter bias is a problem only when it is systematic, meaning tied to the condition.'},
'r-logic-7':{fit:'The last rival explanation for any difference between groups is that the groups were different people. This step shows the two ways to take that explanation away.',
 key:'Different people in each condition: use random assignment. The same people in every condition: use counterbalancing.',
 think:'Picking two football teams. If the captains choose, one team may end up stronger. If you shuffle name cards and deal them, skill is spread by chance and neither team is favoured.',
 friend:'"Maybe the red group was just worse at puzzles. Random assignment answers that: chance decides who gets which colour, so strong and weak students are spread over all groups. If you use the same people for all colours instead, you mix up the order so no colour always comes last."',
 hook:'Shuffle the people, or shuffle the order.',
 tip:'Do not write that random assignment makes groups "identical" or "equal". Write "equivalent overall" or "differences are distributed in an unbiased way".'},
'r-logic-8':{fit:'You now test the theme question yourself: is colour the one thing that differed, and is the difference more than chance?'},
'r-logic-9':{fit:'This step gathers the full answer to the theme question for the simplest case: one independent variable, well controlled.'}
};
setTimeout(()=>$$('.walk').forEach(w=>{const id=w.id.slice(2);$$('.step',w).forEach((st,i)=>{const d=TT[id+'-'+(i+1)];if(!d)return;
 const vq=st.querySelector('.vq');if(vq&&d.fit&&!vq.querySelector('.fit')){const f=document.createElement('div');f.className='fit';f.innerHTML='↳ <b>How it fits the theme:</b> '+d.fit;vq.appendChild(f)}
 if(!d.think)return;
 const anchor=st.querySelector(':scope>.afterbox')||st.querySelector(':scope>.scr');if(!anchor)return;
 const wrap=document.createElement('div');wrap.className='ttx';let h='';
 if(d.key&&![...st.querySelectorAll('.goldb')].some(g=>!g.closest('.verdict')))h+='<div class="keyl"><b>★ KEY INSIGHT</b> · '+d.key+'</div>';
 const k=id+'-'+(i+1);
 h+='<div class="chipbar"><span class="tapl">Tap to open ▸</span><button class="cbtn" type="button" data-td="'+k+'-a" aria-expanded="false">🧠 Think of it like…</button><button class="cbtn" type="button" data-td="'+k+'-b" aria-expanded="false">💬 Say it to a friend · 🔑 Memory hook · ✎ Exam tip</button></div>'
  +'<div class="tdrawer" id="td-'+k+'-a">🧠 '+d.think+'</div>'
  +'<div class="tdrawer" id="td-'+k+'-b"><div class="row3"><div><b>💬 Say it to a friend</b>'+d.friend+'</div><div><b>🔑 Memory hook</b>'+d.hook+'</div><div><b>✎ Exam tip</b>'+d.tip+'</div></div></div>';
 wrap.innerHTML=h;anchor.after(wrap)})}),0);
document.addEventListener('click',e=>{const b=e.target.closest('.cbtn[data-td]');if(!b)return;const dr=document.getElementById('td-'+b.dataset.td);const on=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',on);dr.classList.toggle('on',on)});

/* ---------- "I got this" per step ---------- */
const GOT=store.get('got',{});
function gotRow(key,label,onch){const r=document.createElement('div');r.className='gotrow';
 r.innerHTML='<span>'+label+'</span><button type="button" class="g">✓ I got this</button><button type="button" class="r">🔁 Review again</button>';
 const paint=()=>{r.querySelector('.g').classList.toggle('on',GOT[key]===1);r.querySelector('.r').classList.toggle('on',GOT[key]===0)};
 r.querySelectorAll('button').forEach(b=>b.onclick=()=>{const v=b.classList.contains('g')?1:0;if(GOT[key]===v)delete GOT[key];else GOT[key]=v;store.set('got',GOT);paint();onch&&onch()});
 paint();return r}
function paintRail(id){const rail=$('.rail[data-walk="'+id+'"]');if(!rail)return;$$('button',rail).forEach((b,k)=>{const v=GOT[id+':'+(k+1)];b.classList.toggle('got',v===1);b.classList.toggle('rev',v===0);b.querySelector('i').textContent=v===1?'✓':(k+1)})}
function gotProg(){const n=Object.keys(GOT).filter(k=>GOT[k]===1).length;const t=$('#progT');if(t)t.textContent=seen.size+' of '+TOTAL+' walk-through steps visited · '+n+' marked "I got this"'}
$$('.walk').forEach(w=>{const id=w.id.slice(2);$$('.step',w).forEach((st,i)=>{const nav=st.querySelector(':scope>.snav');const r=gotRow(id+':'+(i+1),'How did this section go?',()=>{paintRail(id);gotProg()});if(nav)nav.before(r);else st.appendChild(r)});paintRail(id)});
gotProg();
window.psWalk=(p,st)=>{if(WALK[p])WALK[p].go(st?st-1:WALK[p].i)};

/* ---------- glossary: tap a dotted term ---------- */
const GLOSS={
singlefactor:['Single-factor design','An experimental design with only one independent variable. That variable must have at least two conditions (levels).'],
level:['Level','One condition of an independent variable. An independent variable with red, green and black conditions has three levels.'],
multilevel:['Single-factor, multilevel design','An experiment with one independent variable that has more than two levels.'],
quant:['Quantitative manipulation','Creating the conditions of an independent variable by varying the amount of some factor, such as alcohol dose or group size.'],
qual:['Qualitative manipulation','Creating the conditions of an independent variable by varying the type of some factor, such as type of therapy or colour.'],
linear:['Linear relation','A relation that forms a straight line: each step in the independent variable changes the dependent variable by about the same amount.'],
nonlinear:['Nonlinear relation','A relation that does not form a straight line: it bends, levels off or changes direction. Three or more levels are needed to detect it.'],
confederate:['Confederate','A person who appears to be another participant but is in fact working with the researcher and following a plan.'],
expcond:['Experimental condition (experimental group)','A condition in which participants are exposed to a treatment or an "active" level of the independent variable.'],
ctrlcond:['Control condition (control group)','A condition in which participants do not receive the treatment of interest or are exposed to a baseline level of the independent variable.'],
sensitivity:['Sensitivity of a design','How well a design can detect an effect that truly exists. Between-subjects designs are overall less sensitive than within-subjects designs.'],
imprinting:['Imprinting','A biologically primed form of attachment that occurs in some bird and mammalian species, seen when young ducks follow an adult.'],
critical:['Critical period','An age range during which a certain experience must occur or the capacity is lost. Hess concluded that imprinting has one.'],
indgroups:['Independent-groups design (random-groups design)','A between-subjects design in which participants are randomly assigned to the various conditions of the experiment.'],
blockrand:['Block randomization','A procedure in which a single round (block) of all the conditions is conducted, then another round, and so on; within each round the order of conditions is randomly determined.'],
matchvar:['Matching variable','A characteristic on which sets of individuals are matched as closely as possible, for example earlier anagram ability.'],
matched:['Matched-groups design','A between-subjects design in which each set of participants matched on one or more attributes is randomly assigned to the various conditions.'],
subjectvar:['Subject variable','A personal characteristic on which individuals vary from one another, such as self-esteem, age or sex. It is measured, not manipulated.'],
natural:['Natural-groups design','A researcher measures a subject variable, forms groups based on people\'s level of that variable, and measures how the groups respond on other variables. It is a correlational study, not an experiment.'],
bidirectional:['Bidirectionality problem','In correlational research: it is unclear whether X influences Y or Y influences X.'],
thirdvar:['Third-variable problem','In correlational research: some other variable may be the real cause of the relation observed between X and Y.'],
randsample:['Random sampling','A procedure in which each member of a population has an equal probability of being selected into the sample that takes part in a study. Its goal is a representative sample.'],
convenience:['Convenience sampling','Recruiting whoever is readily available, such as students who sign up. Selection into the study is not random.'],
jnd:['Just-noticeable difference (difference threshold)','The smallest amount of change in a stimulus, such as the loudness of a sound, that an individual can reliably perceive.'],
ordereffect:['Order effects (sequence effects)','Effects that occur when participants\' responses are affected by the order of conditions to which they are exposed.'],
progressive:['Progressive effects','Order effects that reflect changes in participants\' responses resulting from their cumulative exposure to prior conditions. Practice and fatigue effects are examples.'],
practice:['Practice effect','A performance improvement due to greater experience with a task.'],
fatigue:['Fatigue effect','A performance decline that results from becoming tired, inattentive or less motivated with repeated exposure to a task.'],
carryover:['Carryover effects','Order effects that occur when participants\' responses in one condition are uniquely influenced by the particular condition or conditions that preceded it.'],
sensitization:['Sensitization','An order effect in which exposure to multiple conditions increases participants\' awareness of, or sensitivity to, the variable being manipulated.'],
allorders:['All-possible-orders design (complete counterbalancing)','A within-subjects design in which the conditions are arranged in every possible sequence and an equal number of participants is assigned to each sequence.'],
latin:['Latin square','An n × n matrix (positions × orders) in which each condition appears only once in each column and each row.'],
williams:['Williams square','A Latin square built so that, besides appearing once in each position, each condition immediately precedes and follows every other condition equally often. With an odd number of conditions a single square cannot do this, and a pair of squares is needed.'],
randomorders:['Random-selected-orders design','A within-subjects design in which a subset of orders is randomly selected from all possible orders and each order is administered to one participant.'],
blockdesign:['Block-randomization design','A within-subjects design in which every participant is exposed to multiple blocks of trials, each block containing a newly randomized order of all the conditions.'],
abba:['Reverse-counterbalancing design (ABBA)','A within-subjects design in which each participant receives a random order of all the conditions and then receives them again in the reverse order.'],
anticipation:['Anticipation effects','Changes in participants\' responses that arise because they have detected the pattern of conditions and expect what comes next.'],
nonlinorder:['Nonlinear order effects','Order effects that do not build up by the same amount with each trial. They undermine the assumption behind reverse counterbalancing.'],
descriptive:['Descriptive statistics','Statistics that summarise data, such as the mean score per condition or the percentage of trials on which a response occurred.'],
inferential:['Inferential statistics','Statistical tests that help researchers determine whether their findings are statistically significant, that is, unlikely to be due simply to chance.'],
ttest:['t test','A statistical test that helps determine whether the difference between the mean scores of two conditions is statistically significant.'],
anova:['Analysis of variance (ANOVA)','A statistical test that helps determine whether the overall pattern of differences among the mean scores of the conditions is statistically significant.'],
posthoc:['Post-hoc tests (post-hoc comparisons)','Tests that compare the means of specific conditions, performed after an ANOVA has shown a statistically significant overall pattern.'],

experiment:['Experiment','A study in which the researcher changes (manipulates) one or more variables, tries to control other factors, and then measures how the change affects participants\' responses.'],
iv:['Independent variable','The variable the researcher manipulates. In the colour study: the colour of the ID code (red, green or black).'],
dv:['Dependent variable','The response that is measured to see whether the independent variable had an effect. In the colour study: the number of anagrams solved.'],
control:['Experimental control','The researcher\'s ability to (1) manipulate independent variables, (2) choose which dependent variables are measured, and how and when, and (3) regulate other aspects of the research environment.'],
extraneous:['Extraneous variable','A factor that is not the focus of interest in a particular study, but that could influence the outcome of the study if left uncontrolled. Example: how noisy the room is.'],
confound:['Confounding variable','A factor that covaries with (changes together with) the independent variable, so that we can no longer determine which one caused the changes in the dependent variable.'],
covariation:['Covariation','Two things vary together: as X changes, Y changes too. The first criterion for a causal conclusion.'],
temporal:['Temporal order','The order in time. For X to cause Y, the change in X must come before the change in Y. The second criterion for a causal conclusion.'],
between:['Between-subjects design','An experimental design in which different participants are assigned to each of the conditions. Each person takes part in only one condition.'],
within:['Within-subjects design','An experimental design in which each participant takes part in every condition of the experiment, one or more times.'],
randassign:['Random assignment','A procedure in which each participant has an equal probability of being assigned to any one of the conditions in the experiment. Chance, not the researcher or the participant, decides.'],
counterbal:['Counterbalancing','A procedure in a within-subjects design in which the order of conditions is varied, so that no condition has an overall advantage relative to the other conditions.'],
masking:['Masking (blinding)','One or both of: keeping the experimenter unaware of the hypothesis being tested, and, when possible, keeping the experimenter unaware of the condition to which an individual participant has been assigned. Covered further in chapter 10.'],
classcond:['Classical conditioning','A form of learning in which a neutral signal comes to trigger a reaction because it has repeatedly gone together with something meaningful. Pavlov\'s dogs learned to salivate to the sound of a tone.'],
anagram:['Anagram','A word with its letters scrambled. The task is to put the letters back in order. NIDRK becomes DRINK.'],
hypothesis:['Hypothesis','A specific prediction that a study can test. Here: perceiving the colour red will impair achievement on cognitive tasks.'],
replicate:['Replication','Running a study again to see whether the result comes back. Here the experiment was repeated with other participants, colours, tasks and ways of showing the colour.'],
debrief:['Debriefing','The talk at the end of a study in which the researcher explains its real purpose to the participant.'],
errorbar:['Error bars','The thin I-shaped lines that straddle the top of each bar in a graph. In Figure 8.1 they are 95% confidence interval bars; they reflect the variability of the scores within each condition.'],
significant:['Statistically significant','A finding that is unlikely to be due simply to chance. Traditionally: less than a 5% probability that chance factors alone could be responsible for the result.'],
h0:['Null hypothesis (H0)','The "nothing happens" statement that a statistical test tries to knock down. Here: colour makes no difference to the mean number of anagrams solved.'],
h1:['Alternative hypothesis (H1)','The statement that goes against H0: colour does make a difference to the mean number of anagrams solved. The researchers\' prediction adds a direction: students who see red solve fewer.']
};
let gpop=document.getElementById('gpop');if(!gpop){gpop=document.createElement('div');gpop.id='gpop';gpop.hidden=true;document.body.appendChild(gpop)}
document.addEventListener('click',e=>{const t=e.target.closest('.tm');if(!t){if(!e.target.closest('#gpop'))gpop.hidden=true;return}
 const d=GLOSS[t.dataset.g];if(!d)return;gpop.innerHTML='<b>'+d[0]+'</b>'+esc(d[1]);gpop.hidden=false;
 const r=t.getBoundingClientRect(),w=Math.min(320,window.innerWidth-24);gpop.style.maxWidth=w+'px';
 let x=r.left+window.scrollX;if(x+w>window.scrollX+window.innerWidth-12)x=window.scrollX+window.innerWidth-12-w;gpop.style.left=Math.max(12,x)+'px';gpop.style.top=(r.bottom+window.scrollY+6)+'px'});

/* ---------- From zero: first-time-learner card per step ---------- */
const ZERO={
'r-manip-1':'A reminder of two words. The <b>independent variable</b> is the thing the researcher changes on purpose. A <b>condition</b> is one version of it that a participant can be in: in the colour study, "red code" is one condition. To <b>manipulate</b> simply means to change on purpose. <b>In the picture:</b> the gold box at the top is the first lever from section 1. The three white boxes underneath are the three decisions inside it, with the step where each is explained.',
'r-manip-2':'<b>Quantitative</b> comes from "quantity": how much. <b>Qualitative</b> comes from "quality": what kind. In the term "single-factor design", <b>factor</b> stands for the independent variable. <b>In the picture:</b> the blue box shows a change of amount as bars that grow. The gold box shows a change of type as three different shapes. The purple chips at the bottom are the kinds of things experimenters commonly change.',
'r-manip-3':'A <b>level</b> is the same as a condition: one value of the independent variable. <b>Resources</b> are what a study uses up: participants, money, time in the lab. <b>Sleep deprivation</b> means being kept from sleeping. <b>In the picture:</b> a balance. On the left, what you gain from more levels. On the right, what they cost. The box below names the three things that decide where you end up.',
'r-manip-4':'<b>Conformity</b> is going along with a group even when the group is wrong. A <b>confederate</b> is someone who seems to be a participant but secretly works with the researcher. <b>Linear</b> means "in a straight line". An <b>artifact</b> is a result produced by the method and not by reality. <b>In the picture:</b> group size runs along the bottom and the percentage of trials on which people gave the wrong group answer runs up the side. The line is drawn only through the group sizes you switch on with the number buttons.',
'r-manip-5':'A <b>dose</b> is an amount of a substance. <b>Impairment</b> means being made worse. <b>Self-perceived</b> or <b>self-rated</b> means judged by the person themselves. <b>Breath alcohol concentration</b> is the measure a police breath test gives. <b>In the picture:</b> three small graphs of the same experiment. In each, alcohol dose increases from left to right. The first two lines are straight (they show direction only). The third, in gold, stays flat and then drops: that is the shape of Figure 8.3.',
'r-manip-6':'A <b>treatment</b> is whatever the researcher gives or does to participants. A <b>baseline</b> is a normal, starting level used for comparison. <b>In the picture:</b> three columns, one per situation. In the first two, the red box is the experimental condition and the green box the control condition. In the third there are six gold chips, one per emotion, and no control condition.',
'r-manip-7':'Nothing new here. <b>In the picture:</b> the three decisions of this section from left to right, and under them the sentence that ties them together.',
'r-between-1':'<b>Subjects</b> is an older word for participants, so "between-subjects" means "between participants". <b>Longhand</b> means writing by hand. <b>Conceptual learning</b> is understanding ideas, as opposed to remembering exact words. <b>Verbatim</b> means word for word. <b>In the picture:</b> 20 grey dots are the students. Chance splits them into two groups of 10. Both groups get the same lecture and the same test, and the two groups are compared.',
'r-between-2':'<b>Carry over</b> means that something from one condition is still at work in the next. <b>Imprinting</b> is a biologically primed form of attachment in some birds and mammals; it is why young ducks follow an adult. To <b>tip off</b> is to give away a secret. <b>In the picture:</b> a time line of hours after hatching. Each duckling is drawn at the one moment it first saw the model duck. The green band marks 13 to 16 hours, when imprinting was most likely.',
'r-between-3':'<b>Sensitive</b> here means "able to pick up a small effect", like a sensitive microphone. To <b>recruit</b> is to find and sign up participants. <b>In the picture:</b> each dot is one participant. The red box shows how many you need when every condition gets its own group. The green box shows how many you need when one group does everything. Change the numbers with the buttons.',
'r-between-4':'<b>Equivalent</b> means "equal in value overall", not "the same in every detail". <b>Odds</b> are chances. A <b>random number generator</b> is software that produces unpredictable numbers. <b>In the picture:</b> a bar chart of 2,000 repeated runs. Each bar shows how often a run produced that number of heads. Red bars are runs with only heads or only tails.',
'r-between-5':'A <b>block</b> is one complete round of all the conditions. A <b>session</b> is one appointment with one participant. <b>In the picture:</b> three days with six sessions each, three in the morning and three in the afternoon. Each dot is one participant, coloured by the condition they were given. The table underneath counts how often each colour was used in total, in the mornings and in the afternoons.',
'r-between-6':'To <b>match</b> is to pair up people who are alike on something. <b>Verbal aptitude</b> is skill with words. <b>In the picture:</b> twelve volunteers in a row, from the highest earlier score on the left to the lowest on the right. The number in each dot is the score; the colour is the group the person ends up in. The three boxes below show the average earlier score of each colour group.',
'r-between-7':'A <b>correlational study</b> measures two things and looks at whether they go together, without changing anything. <b>Self-esteem</b> is how positively you think of yourself. An <b>introverted</b> person is quiet and inward; an <b>extraverted</b> person is outgoing. <b>In the picture:</b> the top half compares who makes the groups in an experiment (green) and in a natural-groups design (red). The bottom half draws the two reasons a causal conclusion fails.',
'r-between-8':'A <b>population</b> is everyone you want to say something about, for example all adults in a country. A <b>sample</b> is the smaller set of people actually studied. <b>Representative</b> means the sample looks like the population in its make-up. <b>In the picture:</b> two doors. The blue one decides who gets into the study. The gold one decides which condition a person gets once inside.',
'r-between-9':'Nothing new here. <b>In the picture:</b> the top row sets the gains of between-subjects designs against their costs. The row below shows the three designs; the red-framed one is not an experiment.',
'r-within-1':'"Within-subjects" means that the comparison is made within the same participants. A <b>judgment</b> here is one answer: which emotion does this face show? <b>In the picture:</b> the same study planned in two ways. On the left each person judges one photo; on the right each person judges all 90. The large numbers are the participants needed.',
'r-within-2':'A <b>neuron</b> is a nerve cell in the brain. It "fires" when it sends a signal. A <b>microelectrode</b> is a very thin wire that records the firing of a single cell. <b>Informed consent</b> means the patients agreed after having the study explained. <b>Psychophysics</b> studies how physical stimuli, such as sound, are perceived. <b>In the picture:</b> the top row gives the study in four numbers. Below it, one neuron is tested with several kinds of picture.',
'r-within-3':'A <b>sequence</b> is the order in which things come. <b>Cumulative</b> means adding up over time. A <b>simulated</b> route is driven in a driving simulator, not on a real road. <b>Illumination</b> is lighting. <b>In the picture:</b> a family tree. The red box at the top is the whole family. The three boxes under it are the three kinds, each with an example from the chapter below it.',
'r-within-4':'A <b>handheld</b> phone is held in the hand; a <b>hands-free</b> phone is used through a speaker or headset. <b>Impulsive</b> means acting without thinking first. <b>In the picture:</b> on the left, six participants and the order in which each drives the three conditions. On the right, the average number of driving errors per condition. Use the buttons to change the orders and to switch between a world where phones do nothing and one where they really impair driving.',
'r-within-5':'<b>n!</b> is read "n factorial": multiply n by every whole number below it, so 4! = 4 × 3 × 2 × 1 = 24. A <b>position</b> is a place in the sequence: first, second, and so on. <b>In the picture:</b> every possible order of the drinks you selected, one row of letter chips per order. For five or more drinks the orders no longer fit, and the picture shows how fast their number grows.',
'r-within-6':'A <b>matrix</b> is a table of rows and columns. A <b>trial</b> is one tasting. <b>In the picture:</b> Table 8.5. Each row is one participant and shows the order in which that person tastes the four colas, from Trial 1 to Trial 4. Tap a drink button to highlight that drink in the table.',
'r-within-7':'A <b>subset</b> is a part taken from a larger set. <b>Bias</b> here means an unfair advantage for one condition. <b>In the picture:</b> each bar shows in what percentage of the randomly drawn orders that cola was the first one tasted. The dashed gold line at 25% is what perfect balance would look like. Under the chart you see the first few orders that were drawn.',
'r-within-8':'<b>Reliability</b> means consistency: getting the same answer when you ask again. <b>Generalizability</b> means that a result holds beyond the exact examples used. A <b>stimulus</b> (plural: stimuli) is anything shown or given to a participant. <b>In the picture:</b> two participants from Table 8.6. Each group of four letter chips is one block: all four colas once. Each block is in a different, random order.',
'r-within-9':'<b>ABBA</b> is not an abbreviation: it shows the pattern "A then B, then B then A". An <b>average position</b> is the mean of the places a condition takes in the sequence. <b>In the picture:</b> Zach\'s eight tastings from left to right, with the mirror line in the middle. The red bar under each tasting is the disadvantage of being tasted at that moment. The four boxes below add up what each cola collects over its two tastings.',
'r-within-10':'Nothing new here. <b>In the picture:</b> the five designs sorted into two groups. Blue: each person meets each condition once. Gold: more than once. Green text is what a design achieves, red text is its weak spot.',
'r-results-1':'<b>Statistics</b> here means ways of working with numbers from a study. A <b>mean</b> is an average: add the scores and divide by how many there are. <b>Inferential</b> comes from "to infer": to draw a conclusion that goes beyond the numbers in front of you. <b>In the picture:</b> two boxes in order. Left: summarising the data, drawn as a small bar chart. Right: asking whether chance alone could have produced it.',
'r-results-2':'<b>Probability</b> is how likely something is, as a percentage. <b>Chance</b> means luck: the accidental differences that appear whenever you measure different people or the same people twice. <b>In the picture:</b> once you press the run button, a histogram appears. Each bar counts how many of the 1,000 chance-only experiments ended with that difference between the two group means. The dashed gold lines mark the difference "you found"; the red bars are the experiments in which chance did at least as much.',
'r-results-3':'A <b>t test</b> and an <b>ANOVA</b> are two statistical tests; ANOVA is short for analysis of variance. An <b>interval or ratio scale</b> is a measurement in real numbers with equal steps, such as number of errors or seconds, as opposed to categories or ranks. <b>Post hoc</b> is Latin for "after this". <b>In the picture:</b> a path that starts at the top with one question, how many conditions, and splits. Follow the left branch for two conditions and the right branch for three or more.',
'r-results-4':'A <b>driving simulator</b> is a machine that imitates driving a car. <b>Hypothetical</b> means made up to illustrate a point. A <b>pair</b> is two conditions compared with each other. <b>In the picture:</b> three bars, one per phone condition; taller means more lane errors on average. Tap a button to see which two bars a follow-up comparison sets against each other.',
'r-results-5':'Nothing new here. <b>In the picture:</b> the five sections of the chapter as five links of one chain, ending in the sentence a well-run experiment allows you to say.',

'r-logic-1':'Start with the basics. This theme is one chapter from a textbook about how psychologists do research. The chapter is about <b>experiments</b>: studies in which the researcher changes something on purpose and then measures what happens. A <b>variable</b> is anything that can differ, such as a colour or a test score. A <b>single-factor design</b> is an experiment that changes only one variable. <b>In the picture:</b> the chapter as five stops. The blue stop on the left is where you are now: the reasoning behind every experiment. The four other stops are the practical choices that build on it.',
'r-logic-2':'To explain experiments, the chapter opens with a real one, by the psychologist Andrew Elliot and his colleagues in 2007. An <b>anagram</b> is a scrambled word that you have to unscramble. An <b>ID code</b> is just a participant number. <b>Undergraduates</b> are university students who have not yet graduated. A <b>replication</b> is a repeat of a study to check that the result comes back. <b>In the picture:</b> the top row shows the four things every participant went through, from left to right. The three pages below show the one thing the researchers changed between participants: the ink of the number in the corner.',
'r-logic-3':'The word <b>control</b> is used in a special way in research. It does not mean a "control group" here. It means the three things a researcher gets to decide. The <b>independent variable</b> is what the researcher changes on purpose. The <b>dependent variable</b> is what the researcher measures to see whether the change had an effect. <b>In the picture:</b> three panels, one per lever. The top half of each panel names the lever. The bottom half shows what Elliot and his colleagues did with it. The arrows lead to the goal at the bottom.',
'r-logic-4':'A <b>causal</b> claim says that one thing makes another thing happen. <b>X</b> is the letter researchers use for the possible cause and <b>Y</b> for the possible effect. Here X is the colour and Y is the puzzle score. A <b>criterion</b> is a condition that must be met (plural: criteria). <b>In the picture:</b> a road from X to Y with three gates. A causal claim only gets through if all three gates open. The gold boxes under the gates show which part of the experiment opens each one.',
'r-logic-5':'<b>Extraneous</b> means "coming from outside": something that is not what you are studying. To <b>covary</b> means to change together. <b>Midterms</b> are the exams halfway through a term. <b>In the picture:</b> on the left, a calendar of three weeks with the test sessions as coloured dots. Week 1 is midterm week. On the right, the average puzzle score of each colour group. Use the buttons to plan the sessions in two ways and to switch between two imaginary worlds: one where red does nothing, one where red really lowers scores.',
'r-logic-6':'The <b>research environment</b> is everything around the participant during the study: the room, the time, the materials and the person running the session (the <b>experimenter</b>). <b>Systematic</b> means "following a pattern", as opposed to random ups and downs. <b>In the picture:</b> the blue box holds things that can be kept the same for everyone. The gold box holds things that cannot be the same and are spread equally instead. The purple band shows the four tools that keep the experimenter from treating conditions differently.',
'r-logic-7':'<b>Participant characteristics</b> are the ways people differ before the study starts, such as ability, confidence or intelligence. A <b>design</b> is the plan of a study: who does what, in which condition. <b>In the picture:</b> three boxes, one per colour group. Each dot is a volunteer; darker dots are better at anagrams. Under each box you see the average ability of that group. Use the buttons to assign the volunteers in two ways and to change how many there are.',
'r-logic-9':'This last step repeats nothing new. It puts the pieces of steps 3 to 7 in one picture. <b>In the picture:</b> the top row reads from left to right: the three levers of control make it possible to meet the three criteria, which allows the conclusion that X influences Y. The red box below shows what threatens that conclusion, a confounding variable, and the protection against each of its two sources.'
};
$$('.walk').forEach(w=>{const id=w.id.slice(2);$$('.step',w).forEach((st,i)=>{const z=ZERO[id+'-'+(i+1)];if(!z)return;const t=st.querySelector('.scr>.teach');
 const ps=t?Array.from(t.children).filter(x=>x.tagName==='P'):[];
 if(ps.length>=2){const p=document.createElement('p');p.className='zero';p.innerHTML=z;ps[0].before(p)}
 else{const b=document.createElement('div');b.className='zerobox';b.innerHTML='<b>🧭 From zero</b>'+z;const sc=st.querySelector(':scope>.scr');(sc||st.lastElementChild).before(b)}})});

/* =====================================================================
   Labs for sections 2 to 5
   ===================================================================== */
const setGhost=(sel,fn)=>$$(sel).forEach(b=>b.classList.toggle('ghost',!fn(b)));
const axisY=(x0,top,bot,y0,y1,st,fmt)=>{let h='';const Y=v=>bot-(v-y0)/(y1-y0)*(bot-top);for(let v=y0;v<=y1+1e-6;v+=st)h+=`<line x1="${x0-4}" y1="${Y(v)}" x2="${x0}" y2="${Y(v)}" stroke="#6b7280"/>`+T(x0-8,Y(v)+4,fmt?fmt(v):v,'text-anchor="end" font-size="11" fill="#6b7280"');return h+`<line x1="${x0}" y1="${top-4}" x2="${x0}" y2="${bot}" stroke="#6b7280"/>`};

/* ---------- Section 2 · Asch: choose your group sizes ---------- */
(function(){const s=$('#aschSvg');if(!s)return;
 const A={1:3,2:13,3:30,4:33.5,5:34,6:34.5,7:36,8:35.5,9:34.5,10:34,11:33.3,12:32.5,13:31.5,14:31,15:30};
 let sel=new Set([1,15]);const bx=$('#aschBtns');
 for(let n=1;n<=15;n++){const b=document.createElement('button');b.type='button';b.className='btn sm ghost';b.style.minWidth='38px';b.style.padding='6px 8px';b.textContent=n;b.onclick=()=>{if(sel.has(n)){if(sel.size>2)sel.delete(n)}else sel.add(n);draw()};bx.appendChild(b)}
 function draw(){const x0=70,top=44,bot=262,X=n=>x0+18+(n-1)*31.5,Y=v=>bot-v/60*(bot-top);
  let h=T(300,24,'Conformity by group size, through the sizes you chose',`${mid} class="t-h"`)+axisY(x0,top,bot,0,60,10)+`<line x1="${x0}" y1="${bot}" x2="540" y2="${bot}" stroke="#6b7280"/>`;
  for(let n=1;n<=15;n++)h+=`<line x1="${X(n)}" y1="${bot}" x2="${X(n)}" y2="${bot+4}" stroke="#6b7280"/>`+T(X(n),bot+18,n,`${mid} font-size="11" fill="#6b7280"`);
  h+=T(300,bot+40,'Number of other group members',`${mid} class="t-s"`)+T(18,150,'Percentage',`font-size="11" fill="#6b7280" transform="rotate(-90 18 150)" ${mid}`)+T(32,150,'of errors',`font-size="11" fill="#6b7280" transform="rotate(-90 32 150)" ${mid}`);
  const pts=[...sel].sort((a,b)=>a-b);
  if(pts.length===2&&pts[0]===1&&pts[1]===15)h+=`<path d="M${X(1)} ${Y(A[1])} L${X(15)} ${Y(A[15])}" stroke="#c0392b" stroke-width="3" stroke-dasharray="7 6" fill="none"/>`;
  else h+=`<path d="M${pts.map(n=>X(n)+' '+Y(A[n])).join(' L')}" stroke="#34466b" stroke-width="3" fill="none" stroke-linejoin="round"/>`;
  pts.forEach(n=>{h+=`<circle cx="${X(n)}" cy="${Y(A[n])}" r="6" fill="${pts.length===2?'#c0392b':'#34466b'}"/>`});
  s.innerHTML=h;$$('button',bx).forEach((b,i)=>b.classList.toggle('ghost',!sel.has(i+1)));
  const o=$('#aschOut'),lowIn=pts.filter(n=>n>=2&&n<=4).length,hiIn=pts.filter(n=>n>=5).length;
  if(pts.length===2){o.className='out no';o.innerHTML='<b style="color:'+K.R+'">Two group sizes ('+pts.join(' and ')+').</b> Your graph is a straight line, and it could not be anything else: two points always make a straight line. From this design you cannot tell whether conformity rises steadily, jumps early or jumps late. <b>Add one or two sizes in between.</b>'}
  else if(pts.length>=15){o.className='out ok';o.innerHTML='<b style="color:'+K.C+'">The full line of Figure 8.2.</b> Conformity rises steeply as the group grows from about one to four other members. After that, further increases in group size have little effect. A nonlinear relation.'}
  else if(lowIn>=1&&hiIn>=1){o.className='out ok';o.innerHTML='<b style="color:'+K.C+'">'+pts.length+' group sizes.</b> The line now bends: a steep rise among the small groups, and little change among the larger ones. With three or more levels the nonlinear relation becomes visible.'+(lowIn<3?' Add sizes 2, 3 and 4 to see exactly where the rise stops.':'')}
  else{o.className='out';o.innerHTML='<b>'+pts.length+' group sizes.</b> The line is no longer forced to be straight, so you can see that the relation is not a steady rise. But your sizes skip part of the range'+(lowIn?'':' between 2 and 4, where most of the change happens')+'. Where you place the levels decides what you can see.'}}
 $('#aschTwo').onclick=()=>{sel=new Set([1,15]);draw()};$('#aschAll').onclick=()=>{sel=new Set(Object.keys(A).map(Number));draw()};draw()})();

/* ---------- Section 2 · Figure 8.3 redraw ---------- */
(function(){const s=$('#fig83');if(!s)return;const x0=78,top=30,bot=220,Y=v=>bot-(v+2)/3*(bot-top),X=i=>x0+34+i*84;const V=[-0.02,0.05,0.13,-0.8],L=['None','Low','Moderate','High'];
 let h=axisY(x0,top,bot,-2,1,1)+`<line x1="${x0}" y1="${bot}" x2="380" y2="${bot}" stroke="#6b7280"/>`;
 L.forEach((l,i)=>{h+=T(X(i),bot+18,l,`${mid} font-size="12" fill="#2b2f3a"`)});
 h+=T(230,bot+42,'Alcohol dose',`${mid} class="t-s"`)+T(16,125,'Self-rated performance change',`font-size="11" fill="#6b7280" transform="rotate(-90 16 125)" ${mid}`);
 h+=`<line x1="${x0}" y1="${Y(0)}" x2="380" y2="${Y(0)}" stroke="#d9d2c3" stroke-dasharray="3 4"/>`;
 h+=`<path d="M${X(0)} ${Y(V[0])} L${X(3)} ${Y(V[3])}" stroke="#c0392b" stroke-width="2.5" stroke-dasharray="7 6" fill="none"/>`;
 h+=`<path d="M${V.map((v,i)=>X(i)+' '+Y(v)).join(' L')}" stroke="#34466b" stroke-width="3" fill="none" stroke-linejoin="round"/>`;
 V.forEach((v,i)=>{h+=`<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="#34466b"/>`});
 h+=`<line x1="252" y1="36" x2="282" y2="36" stroke="#34466b" stroke-width="3"/>`+T(288,40,'4 dosage levels','font-size="11" fill="#2b2f3a"')+`<line x1="252" y1="54" x2="282" y2="54" stroke="#c0392b" stroke-width="2.5" stroke-dasharray="7 6"/>`+T(288,58,'2 dosage levels','font-size="11" fill="#2b2f3a"');
 s.innerHTML=h})();

/* ---------- Section 3 · participants needed ---------- */
(function(){const s=$('#partSvg');if(!s)return;let k=4,n=30;
 function ppl(x,y,w,hgt,count,col){const per=Math.ceil(Math.sqrt(count*w/hgt)),rows=Math.ceil(count/per),gx=w/per,gy=hgt/rows,r=Math.max(1.6,Math.min(6,Math.min(gx,gy)/2-1));let h='';for(let i=0;i<count;i++)h+=`<circle cx="${(x+gx*(i%per+.5)).toFixed(1)}" cy="${(y+gy*(Math.floor(i/per)+.5)).toFixed(1)}" r="${r.toFixed(1)}" fill="${col}"/>`;return h}
 function draw(){const bt=k*n;let h=T(280,24,k+' conditions, '+n+' people per condition',`${mid} class="t-h"`);
  h+=R(14,42,258,240,'#fbecea',K.R,16,'stroke-width="2"')+T(143,66,'BETWEEN-SUBJECTS',`${mid} class="t-r" font-size="13"`)+T(143,84,'a new group for every condition',`${mid} class="t-s"`)+ppl(30,96,226,130,bt,K.R)+T(143,262,bt+' participants',`${mid} font-size="20" font-weight="700" fill="${K.R}" font-family="Georgia,serif"`);
  h+=R(288,42,258,240,'#e2f1e6',K.C,16,'stroke-width="2"')+T(417,66,'WITHIN-SUBJECTS',`${mid} class="t-ok" font-size="13"`)+T(417,84,'the same group does every condition',`${mid} class="t-s"`)+ppl(304,96,226,130,n,K.C)+T(417,262,n+' participants',`${mid} font-size="20" font-weight="700" fill="${K.C}" font-family="Georgia,serif"`);
  h+=R(60,298,440,40,'#fff',K.D,12,'stroke-width="2"')+T(280,323,'Both give '+n+' sets of scores in each of the '+k+' conditions',`${mid} class="t-b"`);
  s.innerHTML=h;setGhost('[data-pk]',b=>+b.dataset.pk===k);setGhost('[data-pn]',b=>+b.dataset.pn===n);
  const o=$('#partOut');o.className='out';o.innerHTML='<b>'+k+' × '+n+' = '+bt+'</b> participants between-subjects, against <b>'+n+'</b> within-subjects: '+(k)+' times as many. '+(k===4&&n===30?'This is the chapter\'s own example.':'Every condition you add costs another '+n+' people in a between-subjects design, and none in a within-subjects design.')}
 $$('[data-pk]').forEach(b=>b.onclick=()=>{k=+b.dataset.pk;draw()});$$('[data-pn]').forEach(b=>b.onclick=()=>{n=+b.dataset.pn;draw()});draw()})();

/* ---------- Section 3 · coin flips ---------- */
(function(){const s=$('#coinSvg');if(!s)return;let n=2;
 function run(){const RUNS=2000,c=new Array(n+1).fill(0);for(let r=0;r<RUNS;r++){let hd=0;for(let i=0;i<n;i++)if(Math.random()<.5)hd++;c[hd]++}
  const x0=60,top=50,bot=262,w=470,bw=w/(n+1),mx=Math.max(...c)/RUNS,Y=v=>bot-v/Math.max(mx,.05)*(bot-top);
  let h=T(280,24,'2,000 runs of '+n+' coin flips: how many heads?',`${mid} class="t-h"`)+`<line x1="${x0}" y1="${bot}" x2="${x0+w}" y2="${bot}" stroke="#6b7280"/>`;
  c.forEach((v,i)=>{const p=v/RUNS,ext=(i===0||i===n),lop=Math.abs(i-n/2)>=n*0.3&&n>2;h+=`<rect x="${x0+bw*i+bw*.12}" y="${Y(p)}" width="${bw*.76}" height="${Math.max(0,bot-Y(p))}" rx="3" fill="${ext?K.R:(lop?'#e9c9c3':'#cfd8ea')}" stroke="${ext?K.R:'#8fa0c4'}"/>`;
   if(n<=10||i%2===0)h+=T(x0+bw*(i+.5),bot+16,i,`${mid} font-size="11" fill="#6b7280"`);if(n<=10&&p>0)h+=T(x0+bw*(i+.5),Y(p)-5,(p*100).toFixed(p<.01?1:0)+'%',`${mid} font-size="11" fill="#2b2f3a"`)});
  h+=T(x0+w/2,bot+38,'number of heads in one run',`${mid} class="t-s"`)+T(x0+w/2,318,'red = all tails or all heads · pale red = badly lopsided',`${mid} class="t-s"`);
  s.innerHTML=h;setGhost('[data-coin]',b=>+b.dataset.coin===n);
  const allH=c[n]/RUNS*100,o=$('#coinOut');let even='';if(n===20)even=' Exactly 10 heads and 10 tails came up in '+(c[10]/RUNS*100).toFixed(1)+'% of the runs (the chapter: only 17.6%), so perfectly equal groups are not what chance usually gives either.';
  o.className='out';o.innerHTML='<b>'+n+' coins.</b> All heads in <b>'+allH.toFixed(allH<1?2:1)+'%</b> of the runs. '+(n===2?'The chapter: 25%. With two flips an extreme outcome is common. Think of two participants: quite often both land in the same group.':n===10?'The chapter: less than 1 in 1,000. Rare, but notice the lopsided runs (2 or 8 heads) that still occur now and then.':'With 20 flips, all heads practically never happens and badly lopsided runs have become rare.')+even+' <b>Read it as people:</b> each coin is a participant, heads is "ends up in the red group". The more participants, the less often chance stacks one group.'}
 $$('[data-coin]').forEach(b=>b.onclick=()=>{n=+b.dataset.coin;run()});run()})();

/* ---------- Section 3 · block randomization ---------- */
(function(){const s=$('#brSvg');if(!s)return;const COL=[K.R,K.C,'#222'],NM=['red','green','black'];let mode='block';
 const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 function deal(){let seq=[];if(mode==='block'){for(let b=0;b<6;b++)seq=seq.concat(sh([0,1,2]))}else{for(let i=0;i<18;i++)seq.push(Math.floor(Math.random()*3))}
  const days=['Monday','Tuesday','Wednesday'],tm=['9','10','11','1','2','3'];
  let h=T(280,24,mode==='block'?'Block randomization: six blocks of three':'Simple random assignment: 18 separate draws',`${mid} class="t-h"`);
  h+=T(190,50,'morning',`${mid} class="t-s"`)+T(364,50,'afternoon',`${mid} class="t-s"`);
  tm.forEach((t,i)=>{h+=T(132+i*58+(i>2?0:0),68,t+(i<3?' a.m.':' p.m.'),`${mid} font-size="11" fill="#6b7280"`)});
  days.forEach((d,r)=>{h+=T(18,104+r*52,d,'class="t-b"');for(let b=0;b<2;b++){h+=R(104+b*174,80+r*52,170,40,mode==='block'?'#f6eedd':'#fff',mode==='block'?K.G:'#d9d2c3',10)}
   for(let i=0;i<6;i++){const c=seq[r*6+i];h+=`<circle cx="${132+i*58}" cy="${100+r*52}" r="13" fill="${COL[c]}"/>`}});
  const tot=[0,0,0],am=[0,0,0];seq.forEach((c,i)=>{tot[c]++;if(i%6<3)am[c]++});
  let run=1,mxr=1;for(let i=1;i<18;i++){if(seq[i]===seq[i-1]){run++;mxr=Math.max(mxr,run)}else run=1}
  h+=R(14,244,532,104,'#fff','#d9d2c3',12)+T(150,266,'total',`${mid} class="t-s"`)+T(280,266,'in the morning',`${mid} class="t-s"`)+T(410,266,'in the afternoon',`${mid} class="t-s"`);
  [0,1,2].forEach(c=>{const y=288+c*20;h+=`<circle cx="40" cy="${y-4}" r="7" fill="${COL[c]}"/>`+T(54,y,NM[c],'font-size="12" fill="#2b2f3a"')+T(150,y,tot[c],`${mid} class="t-b"`)+T(280,y,am[c],`${mid} class="t-b"`)+T(410,y,tot[c]-am[c],`${mid} class="t-b"`)});
  s.innerHTML=h;$('#brSimple').classList.toggle('ghost',mode!=='simple');$('#brBlock').classList.toggle('ghost',mode!=='block');
  const eq=tot[0]===6&&tot[1]===6&&tot[2]===6,o=$('#brOut');
  if(mode==='block'){o.className='out ok';o.innerHTML='<b style="color:'+K.C+'">Block randomization.</b> Each gold box is one block: red, green and black once each, in a random order. So after three days every colour has been run exactly 6 times, 3 times in the morning and 3 in the afternoon, and each day holds every colour twice. Deal again: the orders change, the balance does not.'}
  else{o.className='out no';o.innerHTML='<b style="color:'+K.R+'">Simple random assignment.</b> Group sizes this time: '+tot.join(', ')+(eq?' (equal, by luck this time; deal again)':'')+'. Longest streak of the same colour in a row: '+mxr+'. Mornings: '+am.join(', ')+'. Nothing forces the colours to be spread evenly over the time slots. With many more participants this would even out; with 18 it often does not.'}}
 $('#brSimple').onclick=()=>{mode='simple';deal()};$('#brBlock').onclick=()=>{mode='block';deal()};deal()})();

/* ---------- Section 3 · matched groups ---------- */
(function(){const s=$('#mgSvg');if(!s)return;const SC=[9.4,9.1,8.8,7.6,7.4,7.1,5.9,5.6,5.5,3.8,3.5,3.1];const COL=[K.R,K.C,'#222'],NM=['Red','Green','Black'];let mode='match';
 const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 function deal(){let g=new Array(12);if(mode==='match'){for(let k=0;k<4;k++){const o=sh([0,1,2]);for(let i=0;i<3;i++)g[k*3+i]=o[i]}}else{const o=sh([0,0,0,0,1,1,1,1,2,2,2,2]);for(let i=0;i<12;i++)g[i]=o[i]}
  let h=T(280,24,mode==='match'?'Matched in sets of three, then assigned by chance':'Plain random assignment of the same twelve',`${mid} class="t-h"`)+T(280,46,'volunteers ranked by their earlier anagram score (out of 10)',`${mid} class="t-s"`);
  for(let i=0;i<12;i++){const x=26+i*43+Math.floor(i/3)*9;if(mode==='match'&&i%3===0)h+=R(x-19,58,43*3-4,92,'#f6eedd',K.G,10);
   h+=`<circle cx="${x+2}" cy="92" r="16" fill="${COL[g[i]]}"/>`+T(x+2,97,SC[i].toFixed(1),`${mid} font-size="11" font-weight="700" fill="#fff"`)+T(x+2,134,'#'+(i+1),`${mid} font-size="11" fill="#6b7280"`)}
  const M=[0,1,2].map(c=>{const a=SC.filter((_,i)=>g[i]===c);return a.reduce((p,q)=>p+q,0)/a.length});
  [0,1,2].forEach(c=>{const x=40+c*170;h+=R(x,176,150,96,'#fff',COL[c],14,'stroke-width="2"')+T(x+75,200,NM[c]+' group',`${mid} font-size="12" font-weight="700" fill="${COL[c]}"`)+T(x+75,220,'average earlier score',`${mid} class="t-s"`)+R(x+12,230,126,12,'#eef0f3','none',6)+R(x+12,230,(M[c]/10*126).toFixed(1),12,COL[c],'none',6,'opacity=".8"')+T(x+75,262,M[c].toFixed(2),`${mid} class="t-b"`)});
  const gap=Math.max(...M)-Math.min(...M);h+=R(60,292,440,36,gap>0.6?'#fbecea':'#e2f1e6',gap>0.6?K.R:K.C,10)+T(280,315,'Gap between the strongest and the weakest group: '+gap.toFixed(2)+' points',`${mid} class="t-b"`);
  s.innerHTML=h;$('#mgDeal').classList.toggle('ghost',mode!=='match');$('#mgPlain').classList.toggle('ghost',mode!=='plain');const o=$('#mgOut');
  if(mode==='match'){o.className='out ok';o.innerHTML='<b style="color:'+K.C+'">Matched groups.</b> Each gold box is a matched set: three people with nearly the same earlier score. Chance decides which of the three gets which colour. Every group receives one person from each ability level, so the group averages can differ only a little. Deal again and watch the gap stay small.'}
  else{o.className='out';o.innerHTML='<b>Plain random assignment.</b> The same twelve people, four per colour, with no matching. Sometimes the groups come out close; sometimes two of the three strongest land in one group. Deal a few times and compare the gap with the matched version. With only twelve people chance has little room to even things out; with a large sample it usually would, which is why many researchers skip matching.'}}
 $('#mgDeal').onclick=()=>{mode='match';deal()};$('#mgPlain').onclick=()=>{mode='plain';deal()};deal()})();

/* ---------- Section 4 · order effects and counterbalancing ---------- */
(function(){const s=$('#ordSvg');if(!s)return;let plan='fix',world=0;const seenW={fix:new Set(),cb:new Set()};
 const NM=['Handheld','Hands-free','No phone'],POS=[8,6.5,5];/* errors by position 1,2,3: practice lowers errors */
 function draw(){seenW[plan].add(world);const eff=world?[2,1.2,0]:[0,0,0];
  const m=plan==='fix'?[POS[0]+eff[0],POS[1]+eff[1],POS[2]+eff[2]]:eff.map(e=>6.5+e);
  let h=T(280,24,plan==='fix'?'Everyone: handheld, then hands-free, then no phone':'Six orders, each used equally often',`${mid} class="t-h"`);
  h+=R(14,42,250,200,'#fff','#d9d2c3',12)+T(139,62,'Order of the three drives',`${mid} class="t-b"`);
  const ORD=plan==='fix'?[[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2],[0,1,2]]:[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];const C=['#34466b','#6d5a9e','#2f8a57'],AB=['HH','HF','NO'];
  h+=T(92,84,'1st',`${mid} font-size="11" fill="#6b7280"`)+T(152,84,'2nd',`${mid} font-size="11" fill="#6b7280"`)+T(212,84,'3rd',`${mid} font-size="11" fill="#6b7280"`);
  ORD.forEach((o,r)=>{h+=T(30,108+r*24,'👤','font-size="13"');o.forEach((c,i)=>{h+=R(66+i*60,94+r*24,52,20,C[c],'none',6)+T(92+i*60,108+r*24,AB[c],`${mid} font-size="11" font-weight="700" fill="#fff"`)})});
  const x0=320,bot=232,top=60,Y=v=>bot-v/11*(bot-top);h+=axisY(x0,top,bot,0,10,2)+`<line x1="${x0}" y1="${bot}" x2="544" y2="${bot}" stroke="#6b7280"/>`+T(430,52,'Mean driving errors (illustrative)',`${mid} class="t-s"`);
  m.forEach((v,i)=>{const cx=x0+40+i*72;h+=`<rect x="${cx-24}" y="${Y(v)}" width="48" height="${bot-Y(v)}" rx="4" fill="${C[i]}" opacity=".85"/>`+T(cx,Y(v)-6,v.toFixed(1),`${mid} class="t-b"`)+T(cx,bot+16,NM[i],`${mid} font-size="11" fill="#2b2f3a"`)});
  h+=T(139,262,'HH = handheld · HF = hands-free · NO = no phone',`${mid} class="t-s"`);
  h+=R(14,290,532,62,'#fff','#d9d2c3',12)+T(280,314,world?'World B: talking on a phone truly causes more errors':'World A: phones have no effect on driving at all',`${mid} class="t-b"`)+T(280,336,'In both worlds, people make fewer errors each time they drive the route again.',`${mid} class="t-s"`);
  s.innerHTML=h;$('#ordFix').classList.toggle('ghost',plan!=='fix');$('#ordCb').classList.toggle('ghost',plan!=='cb');$('#ordW0').classList.toggle('ghost',world!==0);$('#ordW1').classList.toggle('ghost',world!==1);
  const o=$('#ordOut');
  if(plan==='fix'){o.className='out no';o.innerHTML='<b style="color:'+K.R+'">One fixed order.</b> '+(world?'Handheld is worst and no phone is best, and here phones really do impair driving.':'Handheld looks worst and no phone looks best, although in this world phones do nothing. Practice did it: the handheld drive was always the first, the no-phone drive always the third.')+(seenW.fix.size<2?' <b>Switch to the other world</b> and compare.':' <b>Compare the two worlds:</b> the same staircase appears in both. Position in the sequence changes together with the phone condition, so order is a confounding variable.')}
  else{o.className='out ok';o.innerHTML='<b style="color:'+K.C+'">Counterbalanced.</b> Each condition is now driven first, second and third equally often, so each gets the same share of the practice effect. '+(world?'The bars differ, and practice cannot be the reason.':'The bars are equal: practice still happens, but it no longer favours any condition.')+(seenW.cb.size<2?' <b>Switch to the other world.</b>':' <b>Compare the two worlds:</b> now the bars differ only when phones really have an effect.')}}
 $('#ordFix').onclick=()=>{plan='fix';draw()};$('#ordCb').onclick=()=>{plan='cb';draw()};$('#ordW0').onclick=()=>{world=0;draw()};$('#ordW1').onclick=()=>{world=1;draw()};draw()})();

/* drink chips shared by the cola labs */
const DK={C:['#fbecea','#c0392b'],P:['#e3ecf7','#34466b'],R:['#f6eedd','#a8854a'],S:['#e2f1e6','#2f8a57']};
const chip=(x,y,l,w=22,hgt=26,dim=false,hi=false)=>`<g opacity="${dim?.25:1}">`+R(x,y,w,hgt,DK[l][0],DK[l][1],5,hi?'stroke-width="3"':'')+T(x+w/2,y+hgt/2+4.5,l,`${mid} font-size="12" font-weight="700" fill="${DK[l][1]}"`)+'</g>';
const perms=a=>a.length<=1?[a]:a.flatMap((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).map(p=>[x].concat(p)));

/* ---------- Section 4 · all possible orders ---------- */
(function(){const s=$('#allSvg');if(!s)return;let n=4;const F=[1,1,2,6,24,120,720,5040];
 function draw(){let h=T(280,24,n+' conditions: '+n+'! = '+F[n].toLocaleString('en-US')+' possible orders',`${mid} class="t-h"`);
  if(n<=4){const P=perms(['C','P','R','S'].slice(0,n)),cols=n===4?4:(n===3?3:2),cw=532/cols,rows=Math.ceil(P.length/cols);
   P.forEach((p,i)=>{const col=Math.floor(i/rows),row=i%rows,x=14+col*cw+(cw-n*26)/2,y=52+row*(n===4?44:60);p.forEach((l,j)=>{h+=chip(x+j*26,y,l)})});
   h+=T(280,338,n===4?'Six orders begin with each drink. Minimum: 24 participants, one per order.':'Every order is used by the same number of participants.',`${mid} class="t-s"`)}
  else{const bars=[2,3,4,5,6,7],mx=Math.log(5040);bars.forEach((b,i)=>{const x=60+i*78,hh=Math.log(F[b])/mx*210;h+=R(x,280-hh,54,hh,b===n?K.R:'#cfd8ea',b===n?K.R:'#8fa0c4',5)+T(x+27,272-hh,F[b].toLocaleString('en-US'),`${mid} class="t-b"`)+T(x+27,298,b+' cond.',`${mid} font-size="11" fill="#6b7280"`)});
   h+=T(280,326,'Number of orders, and so the minimum number of participants',`${mid} class="t-s"`)+T(280,344,'(bar heights are compressed; the numbers are exact)',`${mid} class="t-s"`)}
  s.innerHTML=h;setGhost('[data-alln]',b=>+b.dataset.alln===n);const o=$('#allOut');
  o.className=n<=4?'out ok':'out no';o.innerHTML=n<=4?'<b style="color:'+K.C+'">'+F[n]+' orders.</b> '+(n===2?'Coke then Pepsi, and Pepsi then Coke. Half of the participants get each.':n===3?'Six orders: two begin with each drink.':'The 24 orders of Table 8.4. Check Goal 1 with your eyes: each letter stands in the first place in six orders, and the same holds for every other place.')+' Feasible.':'<b style="color:'+K.R+'">'+F[n].toLocaleString('en-US')+' orders.</b> You would need at least '+F[n].toLocaleString('en-US')+' participants, one per order. '+(n===5?'Maybe possible with a huge subject pool.':'Not realistic.')+' This is why the design is mostly used with two, three or four conditions.'}
 $$('[data-alln]').forEach(b=>b.onclick=()=>{n=+b.dataset.alln;draw()});draw()})();

/* ---------- Section 4 · Williams Latin square (Table 8.5) ---------- */
(function(){const s=$('#latSvg');if(!s)return;const NAMES=['Bria','Jinsoo','Beatriz','Tamara'],SQ=[['P','S','C','R'],['S','R','P','C'],['R','C','S','P'],['C','P','R','S']],FULL={P:'Pepsi',S:'Shasta',C:'Coke',R:'RC'};let pick=[];
 function draw(){let h=T(280,24,'Table 8.5 · a Williams Latin square for four colas',`${mid} class="t-h"`);
  ['Trial 1','Trial 2','Trial 3','Trial 4'].forEach((t,i)=>{h+=T(190+i*92,58,t,`${mid} font-size="12" font-weight="700" fill="#6b7280"`)});
  SQ.forEach((row,r)=>{h+=T(40,104+r*58,NAMES[r],'class="t-b"');row.forEach((l,c)=>{const on=pick.length===0||pick.includes(l);let hi=false;
    if(pick.length===2){const a=pick[0],b=pick[1];if(c<3&&((row[c]===a&&row[c+1]===b)||(row[c]===b&&row[c+1]===a)))hi=true;if(c>0&&((row[c-1]===a&&row[c]===b)||(row[c-1]===b&&row[c]===a)))hi=true}
    h+=`<g opacity="${on?1:.22}">`+R(150+c*92,78+r*58,80,42,DK[l][0],DK[l][1],8,hi?'stroke-width="4"':'')+T(190+c*92,105+r*58,FULL[l],`${mid} font-size="13" font-weight="700" fill="${DK[l][1]}"`)+'</g>'})});
  s.innerHTML=h;setGhost('[data-lat]',b=>pick.includes(b.dataset.lat));const o=$('#latOut');
  if(pick.length===0){o.className='out';o.innerHTML='<b>Four rows, four orders.</b> Read across a row to see what one participant tastes, in sequence. Read down a column to see what is tasted in that position. <b>Tap one drink</b> to check Goal 1.'}
  else if(pick.length===1){const l=pick[0];const pos=SQ.map(r=>r.indexOf(l)+1);o.className='out ok';o.innerHTML='<b style="color:'+K.C+'">Goal 1 holds for '+FULL[l]+'.</b> It appears once in every row and once in every column: in position '+pos.map((p,i)=>p+' for '+NAMES[i]).join(', ')+'. So it is 1st, 2nd, 3rd and 4th exactly once each. <b>Now tap a second drink</b> to check Goal 2.'}
  else{const a=pick[0],b=pick[1];let ab=[],ba=[];SQ.forEach((r,ri)=>{for(let c=0;c<3;c++){if(r[c]===a&&r[c+1]===b)ab.push([ri,c]);if(r[c]===b&&r[c+1]===a)ba.push([ri,c])}});
   const d=x=>x.map(v=>NAMES[v[0]]+', positions '+(v[1]+1)+' to '+(v[1]+2)).join('; ');const same=ab[0]&&ba[0]&&ab[0][1]===ba[0][1];
   o.className='out ok';o.innerHTML='<b style="color:'+K.C+'">Goal 2 holds for '+FULL[a]+' and '+FULL[b]+'.</b> '+FULL[a]+' comes right before '+FULL[b]+' '+ab.length+' time ('+d(ab)+'), and '+FULL[b]+' right before '+FULL[a]+' '+ba.length+' time ('+d(ba)+'). The thick borders show both spots. <b>Goal 3:</b> '+(same?'for this pair the two spots happen to be in the same pair of positions.':'the two spots are in different pairs of positions, so the balance does not hold within each pair of positions. That is the one goal this design gives up.')}}
 $$('[data-lat]').forEach(b=>b.onclick=()=>{const l=b.dataset.lat;if(pick.includes(l))pick=pick.filter(x=>x!==l);else{if(pick.length>=2)pick=[];pick.push(l)}draw()});$('#latClear').onclick=()=>{pick=[];draw()};draw()})();

/* ---------- Section 4 · random-selected orders ---------- */
(function(){const s=$('#rsoSvg');if(!s)return;let n=12;const L=['C','P','R','S'],FULL={P:'Pepsi',S:'Shasta',C:'Coke',R:'RC'};
 function deal(){const c={C:0,P:0,R:0,S:0};const smp=[];for(let i=0;i<n;i++){const a=L.slice();for(let k=3;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}c[a[0]]++;if(i<4)smp.push(a)}
  const x0=70,top=50,bot=230,Y=v=>bot-v/100*(bot-top);let h=T(280,24,n+' participants, one random order each: who is tasted first?',`${mid} class="t-h"`)+axisY(x0,top,bot,0,100,25,v=>v+'%')+`<line x1="${x0}" y1="${bot}" x2="530" y2="${bot}" stroke="#6b7280"/>`;
  h+=`<line x1="${x0}" y1="${Y(25)}" x2="530" y2="${Y(25)}" stroke="#a8854a" stroke-width="2" stroke-dasharray="7 5"/>`+T(526,Y(25)-6,'perfect balance: 25%','text-anchor="end" font-size="11" fill="#a8854a" font-weight="700"');
  L.forEach((l,i)=>{const p=c[l]/n*100,cx=x0+70+i*105;h+=R(cx-32,Y(p),64,Math.max(0,bot-Y(p)),DK[l][0],DK[l][1],5,'stroke-width="2"')+T(cx,Y(p)-6,p.toFixed(0)+'%',`${mid} class="t-b"`)+T(cx,bot+18,FULL[l]+' first',`${mid} font-size="12" fill="#2b2f3a"`)});
  h+=T(70,272,'First orders drawn:','class="t-s"');smp.forEach((a,i)=>{a.forEach((l,j)=>{h+=chip(70+i*118+j*25,282,l)})});
  s.innerHTML=h;setGhost('[data-rso]',b=>+b.dataset.rso===n);const v=L.map(l=>c[l]/n*100),sp=Math.max(...v)-Math.min(...v),o=$('#rsoOut');
  o.className=sp>20?'out no':'out ok';o.innerHTML='<b style="color:'+(sp>20?K.R:K.C)+'">'+n+' participants.</b> The drink tasted first most often leads the least often by '+sp.toFixed(0)+' percentage points. '+(n<=4?'With four participants a drink can easily never come first at all. Chance has had no room to balance anything. Deal again a few times.':n<=12?'Still far from 25% each. Deal again: it jumps around.':n<=60?'Closer to 25% each, though not exact.':'Very close to 25% each, without anyone having planned the orders.')+' This is what "relying on the laws of probability" means, and why the design should not be used with few participants.'}
 $$('[data-rso]').forEach(b=>b.onclick=()=>{n=+b.dataset.rso;deal()});deal()})();

/* ---------- Section 4 · ABBA ---------- */
(function(){const s=$('#abbaSvg');if(!s)return;let wall=false;const SEQ=['P','S','C','R','R','C','S','P'],FULL={P:'Pepsi',S:'Shasta',C:'Coke',R:'RC'};
 function draw(){const pen=SEQ.map((_,i)=>wall?(i>=6?6:0):i);let h=T(280,24,'Zach: a random order, then its mirror image',`${mid} class="t-h"`);
  SEQ.forEach((l,i)=>{const x=38+i*62;h+=T(x+24,52,'taste '+(i+1),`${mid} font-size="11" fill="#6b7280"`)+chip(x,60,l,48,40)+R(x+8,176-pen[i]*9,32,pen[i]*9+1,'#e9c9c3',K.R,3)+T(x+24,192,pen[i]?'-'+pen[i]:'0',`${mid} font-size="11" fill="#c0392b" font-weight="700"`)});
  h+=`<line x1="282" y1="50" x2="282" y2="200" stroke="#a8854a" stroke-width="2" stroke-dasharray="5 4"/>`+T(282,214,'mirror',`${mid} font-size="11" fill="#a8854a" font-weight="700"`)+T(18,150,'disadvantage',`font-size="11" fill="#6b7280" transform="rotate(-90 18 150)" ${mid}`);
  const tot={P:pen[0]+pen[7],S:pen[1]+pen[6],C:pen[2]+pen[5],R:pen[3]+pen[4]};
  h+=T(280,244,'What each drink collects over its two tastings',`${mid} class="t-b"`);
  ['P','S','C','R'].forEach((l,i)=>{const x=40+i*126,pos=l==='P'?'1st and 8th':l==='S'?'2nd and 7th':l==='C'?'3rd and 6th':'4th and 5th';h+=R(x,256,112,92,'#fff',DK[l][1],12,'stroke-width="2"')+T(x+56,276,FULL[l],`${mid} font-size="12" font-weight="700" fill="${DK[l][1]}"`)+T(x+56,294,pos,`${mid} class="t-s"`)+T(x+56,312,'average position 4.5',`${mid} class="t-s"`)+T(x+56,336,'disadvantage: '+tot[l],`${mid} font-size="13" font-weight="700" fill="${tot[l]===Math.max(...Object.values(tot))&&wall?K.R:'#2b2f3a'}"`)});
  s.innerHTML=h;$('#abLin').classList.toggle('ghost',wall);$('#abWall').classList.toggle('ghost',!wall);const o=$('#abOut');
  if(!wall){o.className='out ok';o.innerHTML='<b style="color:'+K.C+'">Linear order effects.</b> Each further taste adds the same small amount of "sweetness fatigue". Pepsi is tasted first (no disadvantage) and last (the largest). RC sits in the middle twice. Add each pair up and all four drinks collect exactly the same total: 7. Equal average position gives equal treatment.'}
  else{o.className='out no';o.innerHTML='<b style="color:'+K.R+'">Nonlinear order effects.</b> Nothing happens for six tastes, then Zach "hits the wall". Shasta and Pepsi, tasted 7th and 8th, take the whole hit; Coke and RC take none. The average positions are still all 4.5, but the drinks are no longer treated equally. The assumption behind ABBA has failed.'}}
 $('#abLin').onclick=()=>{wall=false;draw()};$('#abWall').onclick=()=>{wall=true;draw()};draw()})();

/* ---------- Section 5 · the chance machine ---------- */
(function(){const s=$('#chSvg');if(!s)return;let D=null,found=1;
 const rn=()=>{let u=0;for(let i=0;i<12;i++)u+=Math.random();return 6+(u-6)*2};
 function run(){D=[];for(let r=0;r<1000;r++){let a=0,b=0;for(let i=0;i<20;i++){a+=rn();b+=rn()}D.push(a/20-b/20)}draw()}
 function draw(){const x0=40,w=480,top=50,bot=250,X=v=>x0+(v+3)/6*w;let h=T(280,24,'1,000 experiments where the treatment does nothing',`${mid} class="t-h"`)+`<line x1="${x0}" y1="${bot}" x2="${x0+w}" y2="${bot}" stroke="#6b7280"/>`;
  for(let v=-3;v<=3;v++)h+=`<line x1="${X(v)}" y1="${bot}" x2="${X(v)}" y2="${bot+4}" stroke="#6b7280"/>`+T(X(v),bot+18,(v>0?'+':'')+v,`${mid} font-size="11" fill="#6b7280"`);
  h+=T(280,bot+40,'difference between the two group means (group A minus group B)',`${mid} class="t-s"`);
  const o=$('#chOut');
  if(!D){h+=T(280,150,'Press "Run 1,000 experiments"',`${mid} class="t-b"`);s.innerHTML=h;o.className='out';o.innerHTML='<b>Nothing has been run yet.</b> Each experiment will draw two groups of 20 people from the same population and subtract one group mean from the other. Since both groups come from one population, the true difference is 0.';return}
  const bins=new Array(30).fill(0);D.forEach(d=>{const k=Math.floor((d+3)/0.2);if(k>=0&&k<30)bins[k]++});const mx=Math.max(...bins);
  bins.forEach((c,k)=>{const lo=-3+k*0.2,ext=Math.abs(lo+0.1)>=found-1e-9;h+=`<rect x="${X(lo)+1}" y="${bot-c/mx*(bot-top)}" width="${w/30-2}" height="${c/mx*(bot-top)}" fill="${ext?K.R:'#cfd8ea'}" stroke="${ext?K.R:'#8fa0c4'}"/>`});
  [found,-found].forEach(v=>{h+=`<line x1="${X(v)}" y1="${top-6}" x2="${X(v)}" y2="${bot}" stroke="#a8854a" stroke-width="2" stroke-dasharray="6 4"/>`});h+=T(X(found)+4,top+4,'what you found: '+found.toFixed(1),'font-size="11" fill="#a8854a" font-weight="700"');
  h+=T(280,312,'red = chance alone produced a difference at least as large as yours (in either direction)',`${mid} class="t-s"`);
  s.innerHTML=h;setGhost('[data-chd]',b=>+b.dataset.chd===found);
  const p=D.filter(d=>Math.abs(d)>=found).length/10;o.className=p<5?'out ok':'out no';
  o.innerHTML='<b style="color:'+(p<5?K.C:K.R)+'">A difference of '+found.toFixed(1)+' or more turned up by chance in '+p.toFixed(1)+'% of the experiments.</b> '+(p<5?'That is below 5%. By the traditional standard, a difference this large would be called statistically significant: chance alone is an unlikely explanation.':'That is not below 5%. Chance produces differences of this size too often for you to rule it out. Not statistically significant.')+' <span class="mini">Try the other sizes, and run the experiments again to see that the percentage hardly changes.</span>'}
 $('#chRun').onclick=run;$$('[data-chd]').forEach(b=>b.onclick=()=>{found=+b.dataset.chd;draw()});draw()})();

/* ---------- Section 5 · Figure 8.7 redraw ---------- */
(function(){const s=$('#fig87');if(!s)return;const V=[4.3,7.6,6.5],NM=['No phone','Handheld','Hands-free'];let pair='';
 function draw(){const x0=110,top=36,bot=250,Y=v=>bot-v/10*(bot-top);let h=axisY(x0,top,bot,0,10,2)+`<line x1="${x0}" y1="${bot}" x2="500" y2="${bot}" stroke="#6b7280"/>`+T(40,140,'Mean number',`${mid} font-size="11" fill="#6b7280"`)+T(40,156,'of lane errors',`${mid} font-size="11" fill="#6b7280"`);
  V.forEach((v,i)=>{const cx=x0+75+i*120,on=!pair||pair.includes(String(i));h+=`<rect x="${cx-30}" y="${Y(v)}" width="60" height="${bot-Y(v)}" fill="${on?'#e9b97a':'#eee6d6'}" stroke="${on?K.D:'#d9d2c3'}" stroke-width="${pair&&on?3:1}"/>`+T(cx,bot+18,NM[i],`${mid} font-size="12" fill="#2b2f3a"`)});
  if(pair){const a=+pair[0],b=+pair[1],xa=x0+75+a*120,xb=x0+75+b*120,y=Y(Math.max(V[a],V[b]))-18;h+=`<path d="M${xa} ${y+8} L${xa} ${y} L${xb} ${y} L${xb} ${y+8}" fill="none" stroke="${K.N}" stroke-width="2.5"/>`+T((xa+xb)/2,y-6,'post-hoc comparison',`${mid} font-size="11" font-weight="700" fill="${K.N}"`)}
  else h+=`<path d="M${x0+45} 30 L${x0+345} 30" stroke="${K.N}" stroke-width="2.5"/>`+T(x0+195,22,'ANOVA: do the three means differ overall?',`${mid} font-size="11" font-weight="700" fill="${K.N}"`);
  h+=T(305,bot+44,'Cell phone condition',`${mid} class="t-s"`);s.innerHTML=h;setGhost('[data-ph]',b=>b.dataset.ph===pair);const o=$('#phOut');
  const Q={'':'<b>Step 1 · the overall test.</b> The ANOVA looks at all three means together and asks whether the number of lane errors differs significantly depending on the phone condition. It does not say which conditions differ.','01':'<b>Follow-up 1 · no phone versus handheld.</b> Does driving while holding a phone go with a different number of lane errors than driving without a phone?','02':'<b>Follow-up 2 · no phone versus hands-free.</b> Does talking hands-free still differ from not talking at all?','12':'<b>Follow-up 3 · handheld versus hands-free.</b> Do the two ways of phoning differ from each other? The bars are the closest together here, so this is the comparison where a test matters most before saying anything.'};
  o.className='out';o.innerHTML=Q[pair]+(pair?' <span class="mini">Done only if the overall ANOVA was significant.</span>':'')}
 $$('[data-ph]').forEach(b=>b.onclick=()=>{pair=b.dataset.ph;draw()});draw()})();

/* ---------- Figure 8.1 redraw (values approximate, read from the figure) ---------- */
const F81={a:{y0:3.5,y1:6.5,st:0.5,lab:['Mean number of','anagrams solved'],bars:[['Red',4.4,4.0,4.85],['Green',5.65,5.3,6.05],['Black',5.8,5.45,6.2]]},
           b:{y0:9.5,y1:14,st:0.5,lab:['Mean number of','analogies solved'],bars:[['Red',10.4,9.9,10.95],['Green',13.2,12.7,13.75],['White',12.75,12.25,13.25]]}};
function barPanel(d,x0,w,top,bot,tag,hi){const Y=v=>bot-(v-d.y0)/(d.y1-d.y0)*(bot-top);let h='';
 for(let v=d.y0;v<=d.y1+1e-6;v+=d.st){const y=Y(v);h+=`<line x1="${x0-4}" y1="${y}" x2="${x0}" y2="${y}" stroke="#6b7280"/>`+T(x0-8,y+4,v.toFixed(1),'text-anchor="end" font-size="11" fill="#6b7280"')}
 h+=`<line x1="${x0}" y1="${top-6}" x2="${x0}" y2="${bot}" stroke="#6b7280"/><line x1="${x0}" y1="${bot}" x2="${x0+w}" y2="${bot}" stroke="#6b7280"/>`;
 const bw=w/3*0.5;d.bars.forEach((b,i)=>{const cx=x0+w/3*(i+.5),y=Y(b[1]);
  h+=`<rect x="${cx-bw/2}" y="${y}" width="${bw}" height="${bot-y}" fill="${hi&&i===0?'#e9c9c3':'#cfd8ea'}" stroke="#8fa0c4"/>`
   +`<path d="M${cx} ${Y(b[2])} L${cx} ${Y(b[3])} M${cx-7} ${Y(b[2])} L${cx+7} ${Y(b[2])} M${cx-7} ${Y(b[3])} L${cx+7} ${Y(b[3])}" stroke="#222" stroke-width="1.6" fill="none"/>`
   +T(cx,bot+17,b[0],`${mid} font-size="12" fill="#2b2f3a"`)});
 if(tag)h+=T(x0-44,top-14,tag,'font-size="13" font-weight="700" fill="#2b2f3a"');
 h+=T(x0+w/2,bot+38,d.lab[0]+' '+d.lab[1],`${mid} class="t-s"`);return h}
(function(){const s=$('#fig81');if(!s)return;
 s.innerHTML=barPanel(F81.a,62,190,40,236,'(a)')+barPanel(F81.b,340,190,40,236,'(b)')+T(157,292,'U.S. undergraduates · ID code colour',`${mid} class="t-s"`)+T(435,292,'German undergraduates · cover colour',`${mid} class="t-s"`)})();

/* ---------- Step 5: the confound lab ---------- */
(function(){const s=$('#cfSvg');if(!s)return;let plan='week',world=0;const seenW={week:new Set(),bal:new Set()};
 const COL=[K.R,K.C,K.B],NM=['Red','Green','Black'];
 function draw(){seenW[plan].add(world);
  let h=T(280,26,plan==='week'?'Plan: one colour per week':'Plan: every colour in every week',`${mid} class="t-h"`);
  ['Week 1','Week 2','Week 3'].forEach((wk,i)=>{const x=16+i*84;
   h+=R(x,46,78,214,i===0?'#fbecea':'#fff',i===0?K.R:'#d9d2c3',12)+T(x+39,68,wk,`${mid} class="t-b"`)+T(x+39,84,i===0?'midterms':(i===1?'1 week after':'2 weeks after'),`${mid} class="${i===0?'t-r':'t-s'}" font-size="11"`);
   for(let r=0;r<3;r++)for(let c=0;c<3;c++){const col=plan==='week'?COL[i]:COL[r];h+=`<circle cx="${x+18+c*21}" cy="${116+r*44}" r="8.5" fill="${col}"/>`}});
  h+=T(138,282,'each dot = a group of test sessions',`${mid} class="t-s"`);
  const base=5.8,mt=1.2,red=1.3;const m=plan==='week'?[base-mt-(world?red:0),base,base]:[base-.4-(world?red:0),base-.4,base-.4];
  const x0=318,bot=260,top=60,Y=v=>bot-v/7*(bot-top);
  for(let v=0;v<=7;v++){h+=`<line x1="${x0-4}" y1="${Y(v)}" x2="${x0}" y2="${Y(v)}" stroke="#6b7280"/>`+T(x0-8,Y(v)+4,v,'text-anchor="end" font-size="11" fill="#6b7280"')}
  h+=`<line x1="${x0}" y1="${top}" x2="${x0}" y2="${bot}" stroke="#6b7280"/><line x1="${x0}" y1="${bot}" x2="544" y2="${bot}" stroke="#6b7280"/>`;
  m.forEach((v,i)=>{const cx=x0+38+i*74;h+=`<rect x="${cx-24}" y="${Y(v)}" width="48" height="${bot-Y(v)}" rx="4" fill="${COL[i]}" opacity=".85"/>`+T(cx,Y(v)-6,v.toFixed(1),`${mid} class="t-b"`)+T(cx,bot+17,NM[i],`${mid} font-size="12" fill="#2b2f3a"`)});
  h+=T(430,54,'Mean anagrams solved (illustrative)',`${mid} class="t-s"`);
  h+=R(16,298,528,58,'#fff','#d9d2c3',12)+T(280,320,world?'World B: red truly lowers scores':'World A: red has no effect at all',`${mid} class="t-b"`)+T(280,340,'In both worlds, midterm stress lowers the score of anyone tested in week 1.',`${mid} class="t-s"`);
  s.innerHTML=h;
  $('#cfA').classList.toggle('ghost',plan!=='week');$('#cfB').classList.toggle('ghost',plan!=='bal');$('#cfW0').classList.toggle('ghost',world!==0);$('#cfW1').classList.toggle('ghost',world!==1);
  const o=$('#cfOut');let t;
  if(plan==='week'){t='<b style="color:'+K.R+'">Confounded plan.</b> '+(world?'Red is lowest, and here red really does hurt.':'Red is lowest, although in this world red does nothing. Midterm stress did it.')+(seenW.week.size<2?' <b>Now switch to the other world</b> and compare the picture.':' <b>Compare the two worlds:</b> in both, the red bar is the lowest. A researcher who only sees the bars cannot know which world is the real one. Colour and midterm week changed together, so their effects cannot be separated.');o.className='out no'}
  else{t='<b style="color:'+K.C+'">Balanced plan.</b> '+(world?'Red is lower than green and black. Midterm stress pulled all three bars down by the same amount, so it cannot explain the gap.':'All three bars are equal. Midterm stress is still there (every bar is a little lower), but it weighs equally on each colour.')+(seenW.bal.size<2?' <b>Now switch to the other world.</b>':' <b>Compare the two worlds:</b> now the bars differ only when red really has an effect. With this plan, the picture tells you which world you are in.');o.className='out ok'}
  o.innerHTML=t}
 $('#cfA').onclick=()=>{plan='week';draw()};$('#cfB').onclick=()=>{plan='bal';draw()};$('#cfW0').onclick=()=>{world=0;draw()};$('#cfW1').onclick=()=>{world=1;draw()};draw()})();

/* ---------- Step 7: the random assignment lab ---------- */
(function(){const s=$('#raSvg');if(!s)return;let N=30,mode='rand',deals=0,gaps=[];
 const COL=[K.R,K.C,K.B],NM=['Red group','Green group','Black group'];
 const rn=()=>{let u=0;for(let i=0;i<6;i++)u+=Math.random();return Math.max(1,Math.min(10,6+(u-3)*2.1))};
 const shade=a=>{const t=(a-1)/9;const c=(p,q)=>Math.round(p+(q-p)*t);return `rgb(${c(226,40)},${c(232,58)},${c(244,100)})`};
 function deal(){let P=Array.from({length:N},rn);let G=[[],[],[]];
  if(mode==='rand'){for(let i=P.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[P[i],P[j]]=[P[j],P[i]]}P.forEach((a,i)=>G[i%3].push(a))}
  else{P=P.map(a=>[a+ (Math.random()-.5)*2.5,a]).sort((x,y)=>y[0]-x[0]).map(x=>x[1]);const g=N/3;P.forEach((a,i)=>G[i<g?1:(i<2*g?2:0)].push(a))}
  const M=G.map(g=>g.reduce((p,q)=>p+q,0)/g.length),gap=Math.max(...M)-Math.min(...M);deals++;gaps.push(gap);
  let h=T(280,26,mode==='rand'?'Random assignment: chance deals the volunteers':'By sign-up order: early birds green, latecomers red',`${mid} class="t-h"`);
  G.forEach((g,i)=>{const x=16+i*180;h+=R(x,44,168,196,'#fff',COL[i],14,'stroke-width="2"')+T(x+84,64,NM[i]+' · '+g.length,`${mid} font-size="12" font-weight="700" fill="${COL[i]}"`);
   const per=g.length<=10?5:(g.length<=30?6:10),rows=Math.ceil(g.length/per),r=Math.min(13,Math.min(150/per/2-1.5,160/rows/2-1.5)),gx=150/per,gy=Math.min(40,160/rows);
   g.forEach((a,k)=>{h+=`<circle cx="${x+9+gx*(k%per+.5)}" cy="${76+gy*(Math.floor(k/per)+.5)}" r="${r.toFixed(1)}" fill="${shade(a)}" stroke="#8fa0c4" stroke-width=".6"/>`});
   h+=T(x+84,262,'average ability',`${mid} class="t-s"`)+R(x+14,270,140,14,'#eef0f3','none',7)+R(x+14,270,(M[i]/10*140).toFixed(1),14,COL[i],'none',7,'opacity=".8"')+T(x+84,304,M[i].toFixed(1)+' out of 10',`${mid} class="t-b"`)});
  h+=R(60,318,440,32,gap>1?'#fbecea':'#e2f1e6',gap>1?K.R:K.C,10)+T(280,339,'Gap between the strongest and the weakest group: '+gap.toFixed(1)+' points',`${mid} class="t-b"`);
  s.innerHTML=h;
  $('#raBias').classList.toggle('ghost',mode!=='bias');$('#raRand').classList.toggle('ghost',mode!=='rand');$$('[data-ran]').forEach(b=>b.classList.toggle('ghost',+b.dataset.ran!==N));
  const o=$('#raOut');
  if(mode==='bias'){o.className='out no';o.innerHTML='<b style="color:'+K.R+'">Biased assignment.</b> In this illustration the keenest puzzle solvers sign up first and get green; the latecomers get red. Before anyone has seen a colour, the red group is already weaker. If red then scores lowest, you cannot tell whether colour or ability did it: ability has become a confounding variable.'}
  else{const big=N>=300,small=N<=6;o.className='out ok';o.innerHTML='<b style="color:'+K.C+'">Random assignment'+(deals>1?' · deal '+deals:'')+'.</b> Darker dots are stronger solvers. Chance has spread them over the three groups'+(small?', but with only 6 volunteers one strong or weak person can tilt a whole group. Deal a few times and watch the gap jump.':big?'. With 300 volunteers the three averages are almost the same on every deal.':'. The averages are close, not identical. Deal again a few times: the gap changes, but there is no pattern in who is favoured.')+' <span class="mini">The chapter returns to this in the section on between-subjects designs: the more participants, the more likely random assignment creates equivalent groups.</span>'}}
 $('#raBias').onclick=()=>{mode='bias';deal()};$('#raRand').onclick=()=>{mode='rand';deal()};$$('[data-ran]').forEach(b=>b.onclick=()=>{N=+b.dataset.ran;deals=0;deal()});deal()})();

/* ---------- Step 8: Study Replay Lab · Elliot et al. (2007), experiment 1 ---------- */
(function(){const box=$('#rpLab');if(!box)return;
 const ST=['🎬 Mission','🧪 Hypotheses','🕹️ Do it','📊 Predict, reveal','⚖️ Verdict on H0','🧠 So what','🎯 Transfer'];
 const S=Object.assign({stage:0,max:0,color:null,score:null,noticed:null},store.get('rp',{}));
 const save=()=>store.set('rp',{stage:S.stage,max:S.max,color:S.color,score:S.score,noticed:S.noticed});
 const INK={red:K.R,green:K.C,black:'#222'};
 let timer=null;
 function head(){return '<div class="chips" style="margin:6px 0 12px">'+ST.map((t,i)=>'<button type="button" data-st="'+i+'" class="'+(i===S.stage?'on':'')+'" '+(i>S.max?'disabled style="opacity:.45;cursor:default"':'')+'>'+(i<S.max&&i!==S.stage?'✓ ':'')+t+'</button>').join('')+'</div><div class="pbar" style="margin:0 0 14px"><i style="width:'+(100*(S.stage+1)/ST.length)+'%"></i></div>'}
 function go(i){if(timer){clearInterval(timer);timer=null}S.stage=i;S.max=Math.max(S.max,i);save();render()}
 const nextBtn=(lbl)=>'<p style="margin:14px 0 0"><button class="btn" type="button" data-next>'+lbl+'</button></p>';
 /* generic single-answer question: opts=[text,isCorrect,feedback] */
 function ask(el,q,opts,done){el.innerHTML='<div class="card-q">'+q+'</div><div class="opts" style="flex-direction:column;align-items:stretch"></div><div class="out" hidden></div>';
  const ob=el.querySelector('.opts'),out=el.querySelector('.out');let solved=false;
  opts.forEach(o=>{const b=document.createElement('button');b.type='button';b.style.textAlign='left';b.innerHTML=o[0];b.onclick=()=>{if(solved)return;out.hidden=false;
    if(o[1]){solved=true;b.classList.add('ok');out.className='out ok';out.innerHTML='<b style="color:'+K.C+'">Yes.</b> '+o[2];done&&done()}
    else{b.classList.add('no');out.className='out no';out.innerHTML='<b style="color:'+K.R+'">Not this one.</b> '+o[2]+' <i>Try again.</i>'}};ob.appendChild(b)})}
 function render(){let h=head();const s=S.stage;
  if(s===0){h+='<div class="card-q"><b>You are the researcher. Your question:</b> does seeing the colour red, without thinking about it, make people do worse on a thinking task?</div>'
   +'<p>You will go through the first colour experiment of Elliot et al. (2007) in the order a study is really run. First you write down what you expect. Then you sit in the participant\'s chair and take a short version of the test. Then you return to the researcher\'s desk, predict the result, see the real one and decide what it allows you to say.</p>'
   +'<p class="mini">By the end you can say in your own words: what was asked, what H0 and H1 were, how it was tested, what was found, and what it does and does not mean.</p>'+nextBtn('Write down the hypotheses →')}
  else if(s===1){h+='<p>Elliot and his colleagues reasoned from classical conditioning: from childhood, red goes together with danger and with mistakes marked by a teacher. A <b class="tm" data-g="hypothesis">hypothesis</b> turns such an idea into a prediction you can check. A statistical test needs two of them. <b class="tm" data-g="h0">H0</b> is the "nothing happens" statement that the test tries to knock down. <b class="tm" data-g="h1">H1</b> is the statement that goes against it, and it carries the researchers\' prediction. The chapter gives the prediction in words; the H0 and H1 labels are added here because your statistics course uses them.</p>'
   +'<h4>1 · Build H1, the researchers\' prediction</h4><div id="rpQ1"></div><div id="rpQ2w" hidden><h4>2 · Now H0, the statement the test tries to knock down</h4><div id="rpQ2"></div></div><div id="rpQ3w" hidden><h4>3 · What kind of prediction is H1?</h4><div id="rpQ3"></div></div><div id="rpN1"></div>'}
  else if(s===2){h+='<div id="rpDo"></div>'}
  else if(s===3){h+='<p>Back at the researcher\'s desk. All participants have been tested, and you have the mean (average) number of anagrams solved in each colour group. <b>Before you look: which picture do you expect</b> if the researchers\' prediction is right?</p><div id="rpPred" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px"></div><div class="out" id="rpPredOut" hidden></div><div id="rpReveal" hidden></div>'}
  else if(s===4){h+='<p>A difference between bars is not yet a finding. Groups of people always differ a little by chance, as you saw in the random assignment lab. So the researcher asks: is this difference bigger than chance alone would easily produce?</p><p>The chapter reports the outcome of that check for the first experiment: the number of anagrams solved <b>differed significantly</b> depending on the colour condition.</p><div id="rpV1"></div><div id="rpV2w" hidden><h4>What does "statistically significant" tell you? Judge each sentence.</h4><div id="rpV2"></div></div><div id="rpN4"></div>'}
  else if(s===5){h+='<div id="rpSo"></div>'}
  else if(s===6){h+='<p>Two practice questions in exam wording, in new settings. Answer first; the explanation comes after. <span class="mini">Both studies and the figure are made up for practice.</span></p><div id="rpT1"></div><div id="rpT2w" hidden style="margin-top:18px"><div id="rpT2"></div></div><div id="rpEnd"></div>'}
  box.innerHTML=h;
  $$('[data-st]',box).forEach(b=>b.onclick=()=>{const i=+b.dataset.st;if(i<=S.max)go(i)});
  const nb=box.querySelector('[data-next]');if(nb)nb.onclick=()=>go(s+1);
  if(s===1)stageHyp();if(s===2)stageDo();if(s===3)stagePred();if(s===4)stageVerdict();if(s===5)stageSo();if(s===6)stageTransfer()}

 function stageHyp(){
  ask($('#rpQ1'),'Students who see a <b style="color:'+K.R+'">red</b> ID code will solve <b>_____</b> anagrams than students who see a green or black code.',[
   ['more',0,'That would also be a prediction, but not theirs. Their idea is that red signals danger and failure, which should hurt performance.'],
   ['the same number of',0,'That is the "nothing happens" statement. Keep it in mind for the next question.'],
   ['fewer',1,'This is the researchers\' prediction: perceiving red impairs achievement on a cognitive task.']],()=>{$('#rpQ2w').hidden=false});
  ask($('#rpQ2'),'Which sentence is H0 for this study?',[
   ['Students with a red code solve fewer anagrams than students with a green or black code.',0,'That is H1 itself, the prediction.'],
   ['The colour of the code makes no difference: the mean number of anagrams solved is the same in the red, green and black conditions.',1,'H0 says the independent variable (colour) does nothing to the dependent variable (anagrams solved). Formally, the statement against it (H1) is "the means are not all the same". The researchers go one step further and say which way: red lower.'],
   ['Colour makes no difference for students who are good at anagrams.',0,'H0 is about the same people and the same variables as H1. It does not add a new variable such as ability.'],
   ['Students who solve fewer anagrams prefer red.',0,'That turns cause and effect around. In this study colour comes first and performance is measured afterwards.']],()=>{$('#rpQ3w').hidden=false});
  ask($('#rpQ3'),'H1 says: the red group will solve <i>fewer</i> anagrams than the other groups. What kind of prediction is that?',[
   ['A relationship between two scores measured on the same people, with no direction given',0,'Nothing here is measured twice on the same people. Colour is a condition people are put in, and the prediction names a direction.'],
   ['A difference between groups, with the direction given (red lower)',1,'It compares group means (a difference) and says which way the difference goes (directional). A prediction that only said "the groups will differ" would be two-sided.'],
   ['A difference between groups, with no direction given',0,'Look at the word "fewer". The prediction says which group will be lower.']],()=>{$('#rpN1').innerHTML=nextBtn('Now take the test yourself →');$('#rpN1 [data-next]').onclick=()=>go(2)})}

 const ITEMS=[['NIDRK','DRINK'],['OSUEH','HOUSE'],['RTAIN','TRAIN'],['HCRIA','CHAIR'],['TLIGH','LIGHT'],['CSMUI','MUSIC']];
 function stageDo(){const el=$('#rpDo');
  if(S.score!==null&&S.noticed!==null){return afterDo(el)}
  if(S.score!==null){return debrief(el)}
  el.innerHTML='<div class="card-q"><b>You are now a participant.</b> You have signed up for a study on "solving word puzzles". The experimenter gives you a page with six five-letter anagrams and asks you to check that your participant code is on the page. You have 60 seconds. Type each solution and solve as many as you can.</div><p class="mini">The real test had 15 anagrams and lasted five minutes. NIDRK is the chapter\'s example; the other five items, the cover story and the question you get afterwards are ours.</p><p><button class="btn" type="button" id="rpGo">I have checked my code. Start →</button></p>';
  $('#rpGo').onclick=()=>{S.color=['red','green','black'][Math.floor(Math.random()*3)];save();runTest(el)}}
 function runTest(el){let left=60;
  el.innerHTML='<div style="background:#fff;border:1px solid #b9b2a3;border-radius:6px;padding:18px 20px;max-width:520px;margin:0 auto;box-shadow:0 6px 18px rgba(52,70,107,.08)"><div style="display:flex;justify-content:space-between;align-items:baseline"><b>Anagram test</b><span style="font-family:\'Segoe Script\',\'Bradley Hand\',cursive;font-size:1.35rem;font-weight:700;color:'+INK[S.color]+'">No. 47</span></div><div id="rpItems" style="display:grid;gap:8px;margin:14px 0 6px"></div><div class="pbar"><i id="rpBar" style="width:100%"></i></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px"><span class="mini" id="rpLeft">60 seconds left</span><button class="btn sm" type="button" id="rpStop">I am done</button></div></div>';
  $('#rpItems').innerHTML=ITEMS.map((it,i)=>'<label style="display:grid;grid-template-columns:90px 1fr;gap:10px;align-items:center"><b style="letter-spacing:.2em;font-size:1.05rem">'+it[0]+'</b><input class="inp" data-i="'+i+'" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" style="text-transform:uppercase;letter-spacing:.15em"></label>').join('');
  const fin=()=>{if(timer){clearInterval(timer);timer=null}S.score=$$('#rpItems input').filter(x=>x.value.trim().toUpperCase()===ITEMS[+x.dataset.i][1]).length;save();debrief(el)};
  timer=setInterval(()=>{left--;const b=$('#rpBar');if(!b){clearInterval(timer);timer=null;return}b.style.width=(100*left/60)+'%';$('#rpLeft').textContent=left+' seconds left';if(left<=0)fin()},1000);
  $('#rpStop').onclick=fin;const f=$('#rpItems input');if(f)f.focus()}
 function debrief(el){el.innerHTML='<div class="card-q"><b>Time is up. You solved '+S.score+' of 6.</b><br>One question before the experimenter explains the study: what colour was the code number on your page?</div><div class="opts">'+['red','green','black','I did not notice'].map(c=>'<button type="button" data-c="'+c+'">'+c+'</button>').join('')+'</div>';
  $$('[data-c]',el).forEach(b=>b.onclick=()=>{S.noticed=b.dataset.c;save();afterDo(el)})}
 function afterDo(el){const right=S.noticed===S.color;
  el.innerHTML='<div class="out '+(right?'ok':'no')+'" style="margin-top:0"><b>Your code was '+S.color+'.</b> '+(right?'You remembered it. In the real study you would not have known that the colour mattered: in the debriefing sessions, not a single participant suspected the true purpose.':(S.noticed==='I did not notice'?'You did not notice, and that fits the study: the colour was meant to work without conscious awareness, and in the debriefing sessions not a single participant suspected the true purpose.':'You remembered a different colour. In the real study, too, nobody was told that colour mattered, and in the debriefing sessions not a single participant suspected the true purpose.'))+'</div>'
   +'<h4>What you just went through, and what researchers call it</h4>'
   +'<div class="tw"><table class="tb"><thead><tr><th>What happened to you</th><th>Its name</th></tr></thead><tbody>'
   +'<tr><td>The ink of your code was <b style="color:'+INK[S.color]+'">'+S.color+'</b>. Other participants get another colour. This is the one thing the researcher changes.</td><td><b class="tm" data-g="iv">Independent variable</b>: colour of the ID code, with three conditions</td></tr>'
   +'<tr><td>Your score was counted: '+S.score+' solved.</td><td><b class="tm" data-g="dv">Dependent variable</b>: number of anagrams solved</td></tr>'
   +'<tr><td>The page chose your colour by chance. You did not choose it and neither did the experimenter.</td><td><b class="tm" data-g="randassign">Random assignment</b></td></tr>'
   +'<tr><td>You saw one colour only.</td><td><b class="tm" data-g="between">Between-subjects design</b>: different people in each condition</td></tr>'
   +'<tr><td>You saw the colour first and solved the anagrams afterwards.</td><td><b class="tm" data-g="temporal">Temporal order</b>: the cause comes before the effect</td></tr>'
   +'<tr><td>Same items, same instructions and same time limit for everyone.</td><td>Extraneous factors <b>held constant</b></td></tr></tbody></table></div>'
   +'<div class="keyl" style="margin-top:12px"><b>★ NOTICE</b> · Your own score of '+S.score+' says nothing about colour. You may be quick or slow at anagrams whatever the ink. The effect of colour can only show up when the <b>average</b> of many people with red is compared with the average of many people with green or black.</div>'
   +'<p style="margin:14px 0 0;display:flex;gap:8px;flex-wrap:wrap"><button class="btn" type="button" id="rpNx">Back to the researcher\'s desk →</button><button class="btn ghost" type="button" id="rpAgain">Take the test again</button></p>';
  $('#rpNx').onclick=()=>go(3);$('#rpAgain').onclick=()=>{S.score=null;S.noticed=null;S.color=null;save();stageDo()}}

 function mini(v,lab){const top=14,bot=92,Y=x=>bot-(x-3)/(7-3)*(bot-top);const C=['#c0392b','#2f8a57','#222'];
  return '<svg viewBox="0 0 150 122" style="width:100%;display:block">'+`<line x1="14" y1="${bot}" x2="140" y2="${bot}" stroke="#6b7280"/>`+v.map((x,i)=>`<rect x="${24+i*40}" y="${Y(x)}" width="26" height="${bot-Y(x)}" fill="${C[i]}" opacity=".8" rx="3"/>`+T(37+i*40,106,['R','G','B'][i],`${mid} font-size="11" fill="#6b7280"`)).join('')+'</svg><span style="display:block;font-size:.84rem;color:#34466b;font-weight:600">'+lab+'</span>'}
 function stagePred(){const P=[[[5.6,5.6,5.6],'All three the same',0,'This is what H0 expects: colour does nothing. The researchers predicted something else.'],
   [[4.4,5.7,5.8],'Red lower, the two others alike',1,'This is the pattern H1 predicts: red stands apart, and nothing is said about a difference between green and black.'],
   [[6.4,5.2,5.0],'Red higher than the others',0,'That would mean red helps. The conditioning idea says red signals danger and failure, so it should hurt.'],
   [[3.6,5.0,6.4],'A staircase: red, then green, then black',0,'The prediction is only about red against the other colours. It gives no reason for green and black to differ from each other.']];
  const g=$('#rpPred'),out=$('#rpPredOut');let done=false;
  P.forEach(p=>{const b=document.createElement('button');b.type='button';b.className='tile';b.style.textAlign='center';b.innerHTML=mini(p[0],p[1]);b.onclick=()=>{if(done)return;out.hidden=false;
    if(p[2]){done=true;b.style.borderColor=K.C;b.style.background='#eaf6ee';out.className='out ok';out.innerHTML='<b style="color:'+K.C+'">That is the prediction.</b> '+p[3];reveal()}
    else{b.style.borderColor=K.R;b.style.background='#fbecea';out.className='out no';out.innerHTML='<b style="color:'+K.R+'">Not this one.</b> '+p[3]+' <i>Try again.</i>'}};g.appendChild(b)})}
 function reveal(){const r=$('#rpReveal');r.hidden=false;
  r.innerHTML='<h4 style="margin-top:16px">The real result · Figure 8.1(a), book p. 227</h4><div style="display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:16px;align-items:start" class="fig1grid"><figure class="fig" style="margin:0"><svg viewBox="0 0 330 290" role="img" aria-label="Mean number of anagrams solved per colour condition">'+barPanel(F81.a,84,220,40,236,'',true)+'</svg><figcaption>Redrawn after Figure 8.1(a) in Passer (2021), from Elliot et al. (2007). U.S. undergraduates. Values approximate, read from the figure.</figcaption></figure><div><p style="margin-top:0">Read each bar as a sentence. Students with a <b style="color:'+K.R+'">red</b> code solved about 4.4 anagrams on average. Students with a green code solved about 5.7 and students with a black code about 5.8.</p><p class="mini">The thin I-shaped lines are 95% confidence interval bars. They reflect how much the scores vary within each condition. Note that the axis starts at 3.5. Comparing whether the lines overlap is our reading aid, not a rule from the chapter: overlap alone does not prove that two groups are the same.</p><div id="rpRead"></div></div></div><div id="rpN3"></div>';
  ask($('#rpRead'),'Use the I-shaped lines. Which statement fits the figure best?',[
   ['All three colours clearly differ from each other.',0,'Look at green and black: their intervals overlap almost completely.'],
   ['Green and black clearly differ; red is in between.',0,'Red is the lowest bar, not the middle one, and green and black overlap.'],
   ['Red stands apart from both other colours; green and black look alike.',1,'The red interval lies below the two others, while the green and black intervals overlap almost completely. That is the pattern H1 predicted.']],()=>{$('#rpN3').innerHTML=nextBtn('Decide about H0 →');$('#rpN3 [data-next]').onclick=()=>go(4)})}

 function stageVerdict(){
  ask($('#rpV1'),'<b>Do you reject H0</b> ("colour makes no difference to the mean number of anagrams solved")?',[
   ['No. The three groups were different people, so the difference could be anything.',0,'Different people is exactly what random assignment deals with: it spreads their differences over the groups without bias. What remains is chance, and the test says chance is an unlikely explanation.'],
   ['Yes. The difference between the colour conditions was statistically significant.',1,'A statistically significant difference is one that is unlikely to be due simply to chance. So "no difference" is rejected: the means are not all the same. The figure shows which way they differ: red was the lowest, as the researchers predicted.'],
   ['No. H0 can only be rejected when every red participant scores below every other participant.',0,'The comparison is between group averages. Individual scores in the groups overlap; that is normal.']],()=>{$('#rpV2w').hidden=false});
  const st=[['It is unlikely that chance alone produced the difference between the colour groups.',true,'That is the meaning of statistically significant. Traditionally, a finding counts as significant when there is less than a 5% probability that chance factors alone could be responsible.'],
   ['Every student with a red code solved fewer anagrams than every student with a green code.',false,'Significance is about the means of the groups. Many individual scores overlap. Your own score in stage 3 showed that one person tells you nothing.'],
   ['It is now certain that red harms performance.',false,'"Unlikely to be chance" is not "certain". That is why it matters that the team repeated the experiment several times and found the same result each time.']];
  const box2=$('#rpV2');let ok=0;
  st.forEach((x,i)=>{const d=document.createElement('div');d.style.margin='8px 0';d.innerHTML='<div class="card-q">'+x[0]+'</div><div class="opts"><button type="button" data-v="1">True</button><button type="button" data-v="0">False</button></div><div class="out" hidden></div>';
   let fin=false;d.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(fin)return;const pick=b.dataset.v==='1',o=d.querySelector('.out');o.hidden=false;
     if(pick===x[1]){fin=true;b.classList.add('ok');o.className='out ok';o.innerHTML='<b style="color:'+K.C+'">Right.</b> '+x[2];if(++ok===st.length){$('#rpN4').innerHTML='<p class="mini" style="margin-top:10px">With three conditions, researchers typically first test whether the overall pattern of differences among the means is significant (analysis of variance). If it is, they often go on to compare specific conditions (post-hoc tests). Section 5 of the chapter explains this common approach, and notes it is not the only one. The chapter does not say which tests Elliot\'s team used.</p>'+nextBtn('So what does it mean? →');$('#rpN4 [data-next]').onclick=()=>go(5)}}
     else{b.classList.add('no');o.className='out no';o.innerHTML='<b style="color:'+K.R+'">Look again.</b> '+x[2]}});box2.appendChild(d)})}

 function stageSo(){const el=$('#rpSo');
  el.innerHTML='<p>The red group scored lower and chance is an unlikely explanation. Before concluding that <i>colour</i> did it, a careful researcher asks the gate 3 question: could something else explain the difference?</p><div id="rpS1"></div><div id="rpS2" hidden></div>';
  ask($('#rpS1'),'Which of these rival explanations still fits the experiment as the chapter describes it?',[
   ['The red group contained the weaker students.',0,'Random assignment spread strong and weak students over the three groups in an unbiased way, so this is not a plausible explanation.'],
   ['The red group had a different task or different instructions.',0,'Task instructions were always the same, and the chapter notes that all participants got the same, single set of anagrams.'],
   ['Low scores made participants get a red code.',0,'The colour came first and the task afterwards. Performance cannot have caused the colour.'],
   ['None of these. The design rules each of them out.',1,'Covariation: the scores differed by colour. Temporal order: colour first. Alternative explanations: made implausible by constant instructions and random assignment.']],()=>{const d=$('#rpS2');d.hidden=false;
   d.innerHTML='<div class="goldb">★ The conclusion: the variation in ink colour, rather than some other aspect of the situation, was the most plausible explanation for why performance differed across the three colour conditions (section "Exercising control over variables").</div>'
    +'<p><b>In plain words:</b> the only thing that differed systematically between the groups was the colour of a number, and the red group did worse by more than chance would easily produce. So seeing red is the best explanation for the lower scores.</p>'
    +'<p><b>What supports it further:</b> the team repeated the experiment with American, German and French undergraduates and German high school students, with other comparison colours, with numerical, analogy and memory tasks, and with a coloured cover sheet. Participants exposed to red performed worse overall every time.</p>'
    +'<div class="trapb"><b>⚠ What this experiment does not show</b><span class="w">✗ It does not show <i>why</i> red lowers performance. The idea that red raises a sense of threat is the theory behind the prediction; this chapter reports only performance scores.</span><span class="w" style="margin-top:4px">✗ It does not show that every person is affected. The finding is about group averages, in students who took part in these studies.</span><span class="r">✓ It does show that, in this setting, colour was the most plausible cause of the difference between the groups.</span></div>'
    +'<p><b>How it fits the theme:</b> this is what "being sure that the one thing you changed caused the difference" looks like in practice. Not certainty, but a design in which every other explanation has been made implausible.</p>'+nextBtn('Try two exam-style questions →');d.querySelector('[data-next]').onclick=()=>go(6)})}

 function stageTransfer(){
  ask($('#rpT1'),'<b>Question 1.</b> A researcher wants to know whether the scent of a room affects reading speed. Ninety volunteers each read the same text in a room that smells of lemon, of lavender or of nothing. A computer decides at random which scent each volunteer gets. All lemon sessions are held on Monday mornings, all lavender sessions on Wednesday afternoons and all no-scent sessions on Friday evenings. Volunteers in the lemon room read fastest. Which conclusion is best supported?',[
   ['Lemon scent increases reading speed, because the volunteers were assigned at random.',0,'Random assignment protects against differences between the people in the groups. It does not protect against something in the setting that differs between the conditions.'],
   ['No causal conclusion about scent can be drawn, because each volunteer experienced only one scent.',0,'Using different people per condition is a normal design and does not block a causal conclusion, as long as assignment is random and nothing else differs.'],
   ['No causal conclusion about scent can be drawn, because the time of testing differed along with the scent.',1,'<b>Symptom:</b> a second thing (day and time) changes together with the scent. <b>Diagnosis:</b> a confounding variable. <b>Treatment:</b> balance it, by running every scent in every time slot. As it stands, Monday-morning freshness explains the result as well as lemon does.'],
   ['Lemon scent increases reading speed, because the same text was used for everyone.',0,'Holding the text constant removes one rival explanation, but another one is left wide open: look at when each scent was tested.']],()=>{$('#rpT2w').hidden=false});
  const d={y0:8,y1:14,st:1,lab:['Mean number of','words recalled'],bars:[['Silence',12.1,11.3,12.9],['Rain',11.8,11.0,12.6],['Speech',9.2,8.4,10.0]]};
  $('#rpT2').innerHTML='<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:16px;align-items:start" class="fig1grid"><figure class="fig" style="margin:0"><svg viewBox="0 0 330 290" role="img" aria-label="Practice figure: mean words recalled for three sound conditions">'+barPanel(d,84,220,40,236,'')+'</svg><figcaption>Practice figure, made-up data. Bars show means; I-shaped lines show 95% confidence intervals.</figcaption></figure><div id="rpT2q"></div></div>';
  ask($('#rpT2q'),'<b>Question 2.</b> Participants were randomly assigned to learn a word list in silence, with the sound of rain, or with background speech. The figure shows the mean number of words recalled per group. Which statement does the figure support best?',[
   ['Recall in silence was more than twice as high as with background speech.',0,'Check the vertical axis: it starts at 8. The means are about 12.1 and 9.2, nowhere near double.'],
   ['Rain improved recall compared with silence.',0,'The rain bar is slightly lower than the silence bar, and the two intervals overlap almost completely.'],
   ['Each participant recalled the most words in silence.',0,'Each participant was in one condition only, and the bars are group means. Nothing can be said about what an individual would do in another condition.'],
   ['Background speech lowered recall compared with both other conditions, which do not clearly differ from each other.',1,'<b>Symptom:</b> a bar chart with interval bars and three groups. <b>Diagnosis:</b> read the means and, as a reading aid, whether the intervals overlap. <b>Treatment:</b> the speech interval lies below the other two; silence and rain overlap. It is the same reading you used for the red, green and black bars.']],()=>{S.max=6;save();
   $('#rpEnd').innerHTML='<div class="endb" style="margin-bottom:0"><h3>✅ Your replay in five lines</h3><p><b>The question:</b> does perceiving red impair performance on a cognitive task?</p><p><b>H0 and H1:</b> H0: colour makes no difference to the mean number of anagrams solved. H1: colour does make a difference, and the researchers predicted the direction: students who see red solve fewer.</p><p><b>How it was tested:</b> students were randomly assigned to a red, green or black ID code (independent variable) and the number of anagrams solved in five minutes was counted (dependent variable), with everything else kept as constant as possible.</p><p><b>What was found:</b> the red group solved fewer anagrams (about 4.4 against about 5.7 and 5.8, read from Figure 8.1), a statistically significant difference, replicated several times.</p><p><b>What it means, and does not:</b> colour is the most plausible cause of the difference. It is not proof beyond doubt, it is about averages, and the chapter gives no data on why red has this effect.</p></div>'})}
 render()})();

/* MORE SCENES */
/* ---------- enlarge buttons on walk-through figures ---------- */
$$('.walk .scr>.fig').forEach(f=>{if(!f.querySelector('svg'))return;const b=document.createElement('button');b.type='button';b.className='zoom';b.textContent='⤢ Enlarge';f.appendChild(b);
 b.onclick=()=>{const svgs=$$('svg',f).map(s=>s.outerHTML).join('');const cap=f.querySelector('figcaption');lb.querySelector('.in').innerHTML=svgs+(cap?'<p class="mini" style="text-align:center">'+cap.innerHTML+'</p>':'');lb.hidden=false}});

/* ---------- guided reading ---------- */
const LBL={4:['Context','The idea','The evidence','So what'],3:['Context','The idea','So what'],2:['Context','The idea'],5:['Context','The idea','The evidence','More evidence','So what']};
$$('.walk .scr>.teach').forEach(t=>{let ps=Array.from(t.children).filter(x=>x.tagName==='P');if(ps.length<2)return;
 t.classList.add('guided');const zp=ps[0].classList.contains('zero')?ps.shift():null;let L=t.dataset.lbl?t.dataset.lbl.split('|'):(LBL[ps.length]||ps.map((_,i)=>'Part '+(i+1)));
 const card=t.querySelector(':scope>dl.idcard');if(card){const w=document.createElement('div');card.before(w);w.appendChild(card);ps=[w].concat(ps);L=['The section at a glance'].concat(L)}
 if(zp){ps=[zp].concat(ps);L=['🧭 From zero'].concat(L)}
 const pg=document.createElement('div');pg.className='pager';
 pg.innerHTML='<div class="pl"><i>1</i><span></span></div>';ps[0].before(pg);
 ps.forEach(p=>{p.classList.add('pg');pg.appendChild(p)});
 const nav=document.createElement('div');nav.className='pn2';nav.innerHTML='<div class="dots">'+ps.map((_,i)=>'<button type="button" aria-label="'+L[i]+'"></button>').join('')+'</div><span class="cnt"></span><button type="button" class="pv">◀</button><button type="button" class="nx">Next ▶</button>';pg.appendChild(nav);
 let i=0;const seenP=new Set([0]);
 function go(k){i=Math.max(0,Math.min(ps.length-1,k));seenP.add(i);ps.forEach((p,j)=>p.classList.toggle('on',j===i));
  pg.querySelector('.pl i').textContent=i+1;pg.querySelector('.pl span').textContent=L[i];
  $$('.dots button',pg).forEach((d,j)=>{d.classList.toggle('on',j===i);d.classList.toggle('seen',seenP.has(j)&&j!==i)});
  pg.querySelector('.cnt').textContent=(i+1)+' / '+ps.length;pg.querySelector('.pv').disabled=i===0;
  const nx=pg.querySelector('.nx');nx.textContent=i===ps.length-1?'✓ Done':'Next ▶';nx.disabled=i===ps.length-1}
 pg.go=go;pg.cur=()=>i;
 $$('.dots button',pg).forEach((d,j)=>d.onclick=()=>go(j));pg.querySelector('.pv').onclick=()=>go(i-1);pg.querySelector('.nx').onclick=()=>go(i+1);go(0);
 const extra=Array.from(t.children).filter(x=>x.matches('.trapb,.exq,.goldb,.tiles,.verdict,.vtiles'));
 if(extra.length){const ab=document.createElement('div');ab.className='afterbox';extra.forEach(x=>ab.appendChild(x));t.closest('.scr').after(ab)}
});
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
 const st=document.querySelector('.panel.on .step.on');if(!st)return;const pg=st.querySelector('.pager');if(!pg)return;e.preventDefault();pg.go(pg.cur()+(e.key==='ArrowRight'?1:-1))});

/* ---------- My notebook (assets/notebook.js, private, in this browser only) ---------- */
const NBSHORT={start:'Start here','r-logic':'Section 1 · The logic of experimentation','r-manip':'Section 2 · Manipulating independent variables','r-between':'Section 3 · Between-subjects designs','r-within':'Section 4 · Within-subjects designs','r-results':'Section 5 · Examining the results','r-lecture':'Section 6 · From the lecture'};
window.SezNotebookHere=function(){const pn=document.querySelector('.panel.on');if(!pn)return null;const id=pn.id.slice(2),steps=$$('.step',pn),on=pn.querySelector('.step.on');
 let label='Theme 1 · '+(NBSHORT[id]||id),hash=id;if(on){label+=' · '+on.dataset.t;hash=id+'-'+(steps.indexOf(on)+1)}
 return {label,hash,course:'Psychological Science'}};
window.SezNotebookGo=function(h){show(h||'start');history.replaceState(null,'','#'+(h||'start'))};
const nbBtn=document.querySelector('.nb[data-nb]');if(nbBtn)nbBtn.addEventListener('click',()=>{if(window.SezNotebook)window.SezNotebook.open()});
if(location.hash==='#words'||location.hash==='#notebook'){history.replaceState(null,'','#start');const t=setInterval(()=>{if(window.SezNotebook){clearInterval(t);window.SezNotebook.open()}},200);setTimeout(()=>clearInterval(t),8000)}

if(location.hash)show(location.hash.slice(1));
})();

