// low|high|question. The range is all the imposter sees, so it should cover
// most honest answers without giving the question away.
const QUESTIONS = `4|12|How many hours of sleep do you need to feel human?
1|15|How many slices of pizza could you eat in one sitting?
2|30|How many pairs of shoes is too many?
1|60|How many minutes late is actually rude?
1|14|How many days can you wear the same jeans before washing them?
1|10|How good a driver are you, or would you be, out of 10?
1|10|How attractive is a mullet, out of 10?
1|10|How likely are you to survive a zombie apocalypse, out of 10?
1|10|How good is pineapple on pizza, out of 10?
1|10|How scared are you of spiders, out of 10?
1|10|How good a liar are you, out of 10?
1|10|How good is your singing, out of 10?
1|10|How messy is your room right now, out of 10?
1|10|How famous would you like to be, out of 10?
1|10|How much do you trust the person on your left, out of 10?
1|10|How competitive are you, out of 10?
1|10|How good a cook are you, out of 10?
1|10|How funny do you think you are, out of 10?
0|20|How many alarms do you need to wake up?
1|12|How many hours a day are you on your phone?
0|50|How many unread messages do you have right now?
5|90|How many minutes does it take you to get ready?
1|30|How many minutes is a normal shower?
1|40|How many chicken nuggets could you eat in one go?
18|50|What is the ideal age to get married?
16|40|At what age should you move out of your parents' house?
20|80|At what age is someone officially old?
5|18|At what age should a kid get their first phone?
60|120|What age would you like to live to?
0|10|How many kids is the perfect number?
1|20|How many close friends does a person need?
1|100|How many five-year-olds could you beat in a fight?
1|30|How many push-ups could you do right now?
5|120|How many seconds can you hold your breath?
0|42|How many kilometres could you run without stopping?
10|40|What is the perfect outdoor temperature in Celsius?
14|26|What temperature in Celsius should a bedroom be?
0|10|How many coffees or energy drinks a day is too many?
1|24|How many hours could you go without your phone?
1|50|How many countries do you want to visit in your life?
5|300|How much would you pay for a haircut?
10|500|How much would you pay for a concert ticket to your favourite artist?
5|200|How much should you spend on a friend's birthday present?
20|400|What is the most you'd pay for one pair of shoes?
5|100|How much should a first date cost?
1|50|How much is too much for a burger?
50|5000|How much money would you need to shave your head?
100|10000|How much money would you need to delete all your social media for a year?
10|1000|How much money would you need to eat a live cricket?
10|2000|How much money would you need to spend a night in a haunted house alone?
1|30|How many days could you last on a deserted island?
1|14|How many days could you go without showering before a friend says something?
1|30|How many days after a breakup is it okay to date again?
1|10|How many dates before you meet the parents?
1|48|How many hours can you wait to text back before it's rude?
0|15|How many years of age gap is okay in a relationship?
1|10|How many times can you wear a hoodie before washing it?
1|20|How many times a year should you wash your bedsheets?
1|12|How many times a year should you go to the dentist?
1|10|How many seconds can food be on the floor and still be fine to eat?
1|14|How many days is leftover pizza still okay?
1|25|How many tabs do you usually have open?
1|10|How many hours is the longest you'd drive to see a friend?
1|15|How many episodes of a show can you watch in one day?
1|6|How many hours should the perfect movie last?
1|30|How many people is the perfect size for a party?
1|10|How many languages would you like to speak?
0|20|How many tattoos is too many?
1|10|How many pillows should be on a bed?
1|8|How many meals a day is ideal?
1|10|How many pets is too many?
1|100|What percent of your life have you spent looking for things you lost?
1|100|What percent chance is there that aliens have visited Earth?
1|100|What percent chance do you have of becoming a millionaire?
1|100|What percent of people here could you beat in an arm wrestle?
1|100|What percent battery makes you start to panic?
1|20|How many times do you hit snooze in a week?
1|10|How many red flags are too many on a first date?
1|50|How many photos do you take to get one good selfie?
2|20|How many hours is the longest you've slept in one go?`.split("\n").map(l => {
  const [low, high, text] = l.split("|");
  return { low: +low, high: +high, text };
});
