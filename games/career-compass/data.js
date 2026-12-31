/* The eight lanes: names and order never change. Facts trace to SOURCES.md. */
var BLS=' a year (median, U.S. Bureau of Labor Statistics, May 2024)';
/* ch: where the lane starts in Your Aviation Blueprint, by paperback page. Pay comes from the same pages and Appendix M. */
var LANES=[
{n:'Airline and Commercial Pilot',like:'You like clear goals, travel and being in charge of a flight.',c:'Commercial pilot certificate. Airlines also need an airline transport pilot certificate.',t:'At least 250 flight hours for a commercial airplane certificate (age 18+). The airline certificate usually needs 1,500 hours.',p:'Pilots: $226,600'+BLS,ch:'page 14, then Chapter 6'},
{n:'Aircraft Mechanic (A&P)',like:'You like tools, fixing things and knowing it was done right.',c:'FAA mechanic certificate with airframe and powerplant (A&P) ratings.',t:'An FAA-certificated school, or 30 months of work on both airframes and engines (18 months for just one). Age 18+.',p:'$78,680'+BLS,ch:'page 20'},
{n:'Air Traffic Controller',like:'You stay calm, think fast and like seeing the whole picture.',c:'FAA hiring, then the FAA Academy. U.S. citizens only. The FAA has an age cutoff to apply.',t:'The FAA Academy, then on-the-job training that usually lasts more than 12 months.',p:'$144,580'+BLS,ch:'page 18'},
{n:'Drone Operator (Part 107)',like:'You like cameras, maps, new tech and working outside.',c:'FAA Remote Pilot Certificate (Part 107).',t:'Pass one FAA knowledge test. No set number of training hours. Age 16+.',p:'Averages on five salary websites run from $48,000 to $131,000 a year (Pilot Institute, November 2026). Beginners and part-time pilots can earn less',ch:'page 26'},
{n:'Avionics Technician',like:'You like electronics, puzzles and finding what went wrong.',c:'Often an FAA-approved certificate program.',t:'Many programs take 12 to 18 months. Some technical college programs take two years.',p:'$81,390'+BLS,ch:'page 29'},
{n:'Military Aviation',like:'You like teamwork, structure and serving something bigger.',c:'Join a branch: high school diploma or GED, ASVAB test, medical exam and fitness test. Pilot jobs have added steps.',t:'Age 17+. Training time depends on the branch and the job. Ask a recruiter.',p:'Depends on rank, years and location. One example: a Navy lieutenant pilot in a high-cost area, in year four, gets about $110,000 to $130,000 a year in pay and allowances (2026 military pay tables)',ch:'page 32, then Chapter 8'},
{n:'Flight Instruction',like:'You like helping people learn something hard.',c:'FAA flight instructor certificate.',t:'Earn a commercial pilot certificate first, plus an instrument rating for airplanes. Then pass the instructor tests. Age 18+.',p:'Most instructors are paid by the hour. Flight schools commonly pay $25 to $45 an hour (ValidGrad and Angle of Attack, 2026)',ch:'page 36, then Chapter 7'},
{n:'Dispatch and Ground Careers',like:'You like planning, weather and keeping things on time.',c:'FAA aircraft dispatcher certificate for dispatch. Many other ground jobs train you after you start.',t:'An approved dispatcher course has at least 200 hours. Take the test at 21, get the certificate at 23.',p:'Dispatchers commonly start at $40,000 to $52,000 a year (US Aviation Academy and Pilot Institute, 2026). Other ground jobs vary',ch:'page 28'}];
/* Each answer: [words, lane worth 2 points, lane worth 1 point]. Lanes are counted from 0. */
var QS=[
['A free Saturday. What sounds best?',['Flying in a small plane',0,6],['Fixing a bike or an engine',1,4],['Filming from the sky',3,4],['Planning a trip for friends',7,2]],
['Your group has a big project. You…',['Watch every piece and call the next move',2,7],['Teach the part others find hard',6,0],['Keep the team moving together',5,0],['Make the tech work',4,1]],
['Which class would you pick?',['Electronics',4,3],['Shop or auto',1,4],['Maps and weather',7,3],['Leadership or ROTC',5,2]],
['Something stops working. You…',['Take it apart',1,4],['Test it one wire at a time',4,1],['Stay calm and switch to plan B',2,0],['Show someone else how to fix it',6,1]],
['Where would you like to work?',['In a cockpit',0,5],['Outside, in new places',3,5],['In a tower or a radar room',2,7],['On a base or a ship',5,1]],
['What feels like a win?',['A smooth landing',0,2],['Someone says, “Now I get it!”',6,5],['Everything left on time',7,2],['A perfect photo or map',3,7]],
['How do you like to learn?',['With my hands',1,3],['By practicing until it is automatic',0,5],['By explaining it to others',6,7],['With screens and gadgets',3,4]],
['Pick a tool.',['A headset with many voices',2,6],['A meter that finds the fault',4,1],['A checklist and a crew',5,0],['A weather screen',7,0]],
['Pressure is on. You are the one who…',['Speaks clearly and stays steady',2,6],['Follows the training',5,0],['Makes the final call',0,2],['Checks the plan again',7,1]],
['In ten years, you want to say:',['“I fly my own drone jobs.”',3,7],['“I keep planes safe to fly.”',1,4],['“I know the systems inside.”',4,3],['“I helped new pilots get their wings.”',6,2]]];
function score(ans){var s=[0,0,0,0,0,0,0,0];ans.forEach(function(a,i){var o=QS[i][a+1];s[o[1]]+=2;s[o[2]]+=1});
  /* Highest score wins. A tie goes to the lane listed first. */
  var r=[0,1,2,3,4,5,6,7].sort(function(a,b){return s[b]-s[a]||a-b});return{s:s,r:r}}
if(typeof module!=='undefined')module.exports={LANES:LANES,QS:QS,score:score};
