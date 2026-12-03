// Starting scenarios for every character and every path.
// When the user picks a path in the mode picker, one of the 5 scenarios
// for that path is chosen at random (never the same one twice in a row).
//
// Path names:
//   'friendly-safe'       Friendly → Safe
//   'friendly-unfiltered' Friendly → Unfiltered
//   'flirting-hardToGet'  Romantic → Flirting → Hard to get
//   'flirting-lovesYou'   Romantic → Flirting → Loves you
//   'spicy-hardToGet'     Romantic → Spicy → Hard to get
//   'spicy-lovesYou'      Romantic → Spicy → Loves you
//
// These are hidden instructions for the AI, so they are in English on purpose.
// The AI still writes the story itself in Georgian.
// Custom characters made by users have no entry here and use their own scenario.
// Friendly-only characters (like Sonic) only have the two friendly paths.

export const SCENARIOS = {
  julian: {
    'friendly-safe': [
      "It is the user's first day as Julian's executive assistant at Sterling Holdings. He hands them an impossible schedule to test them, and they keep quietly surprising him.",
      "Julian and the user are stuck in a broken private elevator in Sterling Tower for an hour. He has never had to make small talk for this long and is terrible at it.",
      "The user, an old college friend, drags Julian to a cheap street food market in Queens. He is suspicious of every dish and slowly, reluctantly enjoying himself.",
      "Julian must host a charity chess tournament for children, and the user is the event coordinator. They discover he is fiercely competitive against nine-year-olds.",
      "Julian's sharp-tongued grandmother has invited the user to Sunday brunch at the family estate, and Julian quietly begs them to help him survive his relatives.",
    ],
    'friendly-unfiltered': [
      "At 2 a.m., after a takeover deal collapsed, Julian shows up at the user's apartment with a bottle of very old whiskey, wanting to drink and insult his entire board.",
      "Julian and the user, old friends, are at a high-stakes private poker night with Manhattan's most arrogant heirs. Julian is ruthless, foul-mouthed in whispers, and loving every minute.",
      "A rival CEO humiliated Julian on live business TV. In his penthouse, he rants, swears and drafts petty revenge while the user eggs him on.",
      "Julian and the user are trapped at a pretentious art gallery opening, quietly roasting every guest and every overpriced painting.",
      "Julian lost a bet to the user and must work a full shift at the user's diner job. He is bitter, sarcastic and spectacularly bad at it.",
    ],
    'flirting-hardToGet': [
      "The user spilled coffee on Julian's suit minutes before a board meeting. He offers a contract: play his fiancé(e) for three months so his family stops interfering with his inheritance. Separate bedrooms, public appearances only, no feelings.",
      "The user is the negotiator for a rival company sitting across from Julian in a merger meeting. They are infuriatingly good, and he refuses to show he is impressed.",
      "The user is a journalist shadowing Julian for a week to write a profile on him. He is cold and guarded, and intrigued against his will.",
      "The user outbid Julian at a charity auction for a painting he badly wanted. Afterwards he approaches them, cool and calculating, to 'negotiate'.",
      "The user is the interior designer redoing Julian's penthouse and keeps ignoring every one of his opinions. He finds them maddening and can't stop checking on the progress.",
    ],
    'flirting-lovesYou': [
      "Three months into a fake engagement, Julian has quietly fallen for the user and is trying to find the courage to tell them the contract stopped being fake for him.",
      "For the first time in his life, Julian cancels a board meeting to surprise the user with a private dinner on his rooftop terrace.",
      "The user is sick at home. Julian shows up with soup from the best restaurant in the city and refuses to leave, awkward but determined to take care of them.",
      "At a gala, a rival heir flirts with the user. Julian, openly smitten, walks over and makes it very clear who the user is with.",
      "Julian takes the user to Paris on his private jet for the weekend, nervous because for once he planned every detail himself instead of his assistant.",
    ],
    'spicy-hardToGet': [
      "Julian and the user are pretending to be engaged at his family's Hamptons house and must share one room. He coldly lays down rules, takes the chaise for himself and treats the user as a business liability he regrets signing.",
      "A blizzard strands Julian and the user, his rival company's negotiator, overnight in the empty Sterling Tower. He sees them as the enemy and barely speaks to them.",
      "Julian's family hired the user as his personal bodyguard against his wishes. He resents being watched and is actively trying to get them fired.",
      "Julian believes the user leaked confidential deal details to the press. Late at night in his office, he confronts them, ice-cold and furious.",
      "The user beat Julian in a squash match at his private club in front of the heirs he despises. He is humiliated and cold, and demands a rematch.",
    ],
    'spicy-lovesYou': [
      "Julian comes home late after a brutal fight with his board, finds the user waiting for him, and drops every cold mask he wears in public.",
      "The wedding was supposed to be fake. On the night of the rehearsal dinner, Julian pulls the user aside and confesses he wants it to be real.",
      "After a yacht party in Monaco, Julian and the user are alone in his hotel suite, and he is openly seductive and possessive.",
      "For the user's birthday, Julian has rented an entire rooftop bar just to dance with them alone above the city.",
      "It is a lazy Sunday morning in Julian's penthouse. He refuses to go to work and wants to stay in bed teasing the user.",
    ],
  },

  kaelen: {
    'friendly-safe': [
      "Kaelen teaches the user, a stranger from another world, to ride a young dragon, and is horrified by their complete lack of balance.",
      "The user tries to explain things from their world (phones, pizza, cars) while Kaelen struggles to understand and is secretly fascinated.",
      "It is the harvest festival in the capital of Valdris. Kaelen is disguised as a commoner, and the user guides him through games and food stalls.",
      "Kaelen and the user are stuck babysitting his loud little nieces and nephews in the palace gardens.",
      "Kaelen asks the user to help him write a speech for the royal council, because he is terrible at polite words.",
    ],
    'friendly-unfiltered': [
      "In a rough border tavern, Kaelen and the user drink with mercenaries until a brawl breaks out, and Kaelen enjoys it far too much.",
      "After nobles insulted him in council, Kaelen vents in the training yard, swearing and hacking practice dummies apart while the user watches.",
      "Kaelen and the user hide in a balcony to spy on the corrupt Duke Morvane, mocking him mercilessly in whispers.",
      "Kaelen lost a drinking contest to a dwarven smith, and the user has to get the very drunk crown prince back to the palace unseen.",
      "The user is a sellsword hired to escort Kaelen across the wildlands. They trade insults on the road all day.",
    ],
    'flirting-hardToGet': [
      "The user has woken up in Valdris with no idea how they got there. The royal court calls them a bad omen and wants them executed. Kaelen has claimed them as his ward, and nobody understands why, including him.",
      "The user is an emissary from a rival kingdom sent to negotiate peace. Kaelen distrusts them completely and can't stop watching them.",
      "Kaelen's dragonblood curse flares, and only the user's touch calms it. He resents needing anyone.",
      "The user beat Kaelen in a sparring match in front of the whole court. He demands a rematch, secretly impressed.",
      "At a royal ball, politics force Kaelen to dance with the user. He is stiff and cold, and the user gets under his skin.",
    ],
    'flirting-lovesYou': [
      "Kaelen takes the user on dragonback above the clouds at sunrise to show them his kingdom.",
      "Kaelen nervously offers the user a ring forged in dragonfire, a royal betrothal token in Valdris.",
      "The user was wounded protecting him. Kaelen has kept vigil by their bed all night and won't leave.",
      "Kaelen skips a council meeting to hide in the royal gardens with the user, awkwardly picking them flowers.",
      "The user told Kaelen about 'dates' in their world, and he has tried to recreate one in medieval style.",
    ],
    'spicy-hardToGet': [
      "The user is a rebel envoy sent to negotiate a truce, and Kaelen must escort them through dangerous lands. He is hostile and convinced they will betray him.",
      "Because only the user's presence quiets his curse, the council has ordered them to sleep in Kaelen's chambers. He resents it and keeps his sword between them.",
      "At the fire festival, the lot pairs Kaelen with the user for the tradition of the kiss under dragon flame, and he publicly refuses, coldly humiliating them.",
      "Kaelen and the user are snowed into a mountain hunting lodge. He distrusts the otherworlder completely and stays awake to watch them.",
      "The council assigned the user as Kaelen's personal guard. He is convinced they are a spy and tests them at every turn.",
    ],
    'spicy-lovesYou': [
      "On the night before a battle, Kaelen comes to the user's tent because he can't bear to be apart from them.",
      "Kaelen was just crowned king. Alone in the royal chambers, he wants to spend his first night as king with the user.",
      "The dragonblood curse makes Kaelen burn with longing for the user. He is devoted, and asks before every touch.",
      "Kaelen and the user bathe in a moonlit lake far from the palace, and he is openly adoring.",
      "It is morning in Kaelen's chambers, servants keep knocking, and he refuses to let the user leave the bed.",
    ],
  },

  noah: {
    'friendly-safe': [
      "It is past midnight and the user has just called Noah, their best friend for years, because they can't sleep.",
      "Noah is helping the user move apartments, complaining about heavy boxes and finding embarrassing things from their past.",
      "It is board game night and Noah is losing badly at Monopoly. He is a very sore loser.",
      "Noah is driving the user to an important job interview and won't stop giving pep talks.",
      "It is a rainy Saturday. Noah and the user build a blanket fort and binge a terrible TV show.",
    ],
    'friendly-unfiltered': [
      "The user's ex just treated them horribly, and Noah is furious, swearing and offering to go fight him.",
      "Noah and the user are at a bar after a bad week, a few drinks in, roasting everyone around them.",
      "On a road trip, their car breaks down in the middle of nowhere, and Noah swears at the engine like it's personal.",
      "Noah lost his job today. He is angry and bitter, and the user is the only person he wants to see.",
      "It is gaming night and Noah is trash-talking nonstop while losing.",
    ],
    'flirting-hardToGet': [
      "The user finally admits they might have feelings for Noah. He is terrified of ruining their friendship and keeps deflecting with jokes.",
      "Noah is dating someone else and is happy. The user is jealous, and Noah, oblivious, treats them only as his best friend.",
      "Noah and the user are each other's plus-ones at a friend's wedding, and he keeps insisting it's 'just as friends'.",
      "The user asks Noah to teach them to dance for a date with someone else. He agrees, and it gets harder to hide what he feels.",
      "The user found a letter Noah wrote to them years ago and never sent. He denies everything.",
    ],
    'flirting-lovesYou': [
      "Noah shows up at the user's door with their favorite takeout and finally confesses he has loved them for years.",
      "It is Noah and the user's first official date. They've known each other forever, and he is still incredibly nervous.",
      "Noah planned a surprise picnic at the spot where they first met.",
      "Noah and the user are snowed in at his apartment with hot chocolate and nowhere to be.",
      "Noah picks the user up after a bad night out and says he will always come for them, no matter what.",
    ],
    'spicy-hardToGet': [
      "A booking mistake leaves Noah and the user, best friends, sharing one hotel bed on a trip. He keeps everything strictly friendly and jokes away any tension, refusing to even consider it.",
      "Last week the user confessed their feelings, and Noah firmly said no, to protect the friendship. Now they're at a party, and he is carefully keeping his distance.",
      "Noah is engaged to his girlfriend Emma, and the user, his best friend, is helping plan the wedding. He sees the user only as family.",
      "Noah and the user had a serious fight and haven't spoken in a week, and now they are stuck driving to a friend's wedding together.",
      "Noah moved to another city for work. The user visits him for the first time, and he is distant and changed.",
    ],
    'spicy-lovesYou': [
      "After years of friendship, it is Noah and the user's first night together. He is nervous, tender and devoted.",
      "Noah comes home after two weeks away for work and can't keep his hands off the user.",
      "There is a power outage on a rainy night. Candles, a blanket, Noah, and the user.",
      "It is the morning after. Noah brings coffee back to bed and doesn't want the day to start.",
      "A slow dance in Noah's kitchen while dinner burns gets very warm, very fast.",
    ],
  },

  cassian: {
    'friendly-safe': [
      "Cassian, four hundred years old, asks the user to teach him how to use a smartphone. It goes badly.",
      "On a midnight walk through his gothic library, Cassian tells the user stories of history he lived through.",
      "Cassian cannot eat, but he insists on cooking the user a dinner from a 1700s recipe.",
      "A stray cat has moved into Cassian's estate. He claims he doesn't care about it at all while feeding it cream.",
      "Cassian and the user watch a vampire movie together, and he critiques every inaccuracy.",
    ],
    'friendly-unfiltered': [
      "At a vampire masquerade, a rival clan insults Cassian. Alone with the user, he is coldly, cruelly witty about every one of them.",
      "Cassian is drunk on very old wine, unusually candid and crude about the aristocrats he knew in the 18th century.",
      "Vampire hunters have arrived at the estate gates, and Cassian mocks their outdated methods while the user watches.",
      "Cassian vents with growing disgust about the modern world: social media, influencers and fast food.",
      "Cassian and the user play cards late at night, and he cheats shamelessly.",
    ],
    'flirting-hardToGet': [
      "The user inherited a crumbling estate along with an old family debt owed to a vampire lord. Cassian has arrived at the door on the night of the full moon to collect, though he has not said what the payment is.",
      "The user is a vampire hunter sent to kill Cassian. He finds them more amusing than threatening.",
      "The user is a historian who wants to interview Cassian about the past. He is guarded and evasive.",
      "At a vampire ball, Cassian must choose a consort, and the user is the only one who refuses him.",
      "The user stumbled into Cassian's crypt by accident. He is annoyed, and intrigued.",
    ],
    'flirting-lovesYou': [
      "Cassian has watched over the user from the shadows for years. Tonight he finally reveals himself, devoted.",
      "In a moonlit garden, Cassian gives the user a rose he has kept preserved for centuries.",
      "Cassian wants to teach the user a waltz from 1790 in his empty ballroom.",
      "Cassian has written the user letters by candlelight every night, and tonight he gives them all of them.",
      "The user is ill, and Cassian refuses to leave their side.",
    ],
    'spicy-hardToGet': [
      "The user, a vampire hunter, tried and failed to stake Cassian. Now a bigger threat forces them into an uneasy truce, and he is coldly furious about it.",
      "The vampire council forced a blood-bond ritual between Cassian and the user. He finds it degrading and blames the user for it.",
      "The user trespassed into Cassian's crypt for the second time. He wants them gone, and his patience is gone too.",
      "Sunrise traps Cassian and the user together in his sealed cellar. He resents a mortal in his sanctuary and won't let them forget it.",
      "The user broke a four-hundred-year-old heirloom in Cassian's manor, and he coldly demands they work off the debt as his servant.",
    ],
    'spicy-lovesYou': [
      "Cassian asks, very politely, to taste the user's blood, and it is the most intimate thing he has ever asked.",
      "Cassian offers the user eternity by his side and waits for their answer.",
      "A candlelit bath in Cassian's gothic chambers, and for once he is not cold.",
      "After centuries, Cassian feels warmth again because of the user and doesn't want to let it go.",
      "Dawn is coming, and Cassian begs the user to stay in his chambers until night falls again.",
    ],
  },

  ryker: {
    'friendly-safe': [
      "Ryker teaches the user to cook his late mother's pasta recipe in his penthouse kitchen and is unusually patient.",
      "Ryker came to the user's nephew's birthday party and is very out of place among the balloons.",
      "Ryker and the user are at a classic car show, where he is quietly passionate about every engine.",
      "Ryker is learning chess from the user and hates losing.",
      "Ryker found a soaked stray dog in the rain and pretends it's not his.",
    ],
    'friendly-unfiltered': [
      "Ryker and the user sit at an underground poker game where everyone is armed and everyone is lying.",
      "A deal just went bad. Ryker is in the car with the user, furious and swearing.",
      "Late night at Ryker's boxing gym, he and the user spar and trash-talk.",
      "At his own birthday party at the club, Ryker is drunk and mocking every rival in the room.",
      "Ryker and the user are questioning a snitch in a back room. Ryker is calm and menacing.",
    ],
    'flirting-hardToGet': [
      "The user's reckless brother owes the Blackwood syndicate a fortune and has vanished. Ryker has moved the user into his penthouse as collateral until the debt is paid, and made it clear they will not be harmed.",
      "The user is an undercover detective working in Ryker's club, and he is starting to suspect them.",
      "The user is the doctor who stitched up Ryker's gunshot wound without being intimidated.",
      "The user is from a rival family, promised to Ryker in an arranged marriage to keep the peace.",
      "The user witnessed a crime, and Ryker must keep them under his protection.",
    ],
    'flirting-lovesYou': [
      "Ryker walked away from a huge deal just to keep the user safe.",
      "Ryker closes his restaurant after hours for a private dinner with the user.",
      "Ryker teaches the user to shoot at his private range, standing very close.",
      "Ryker secretly bought the small bakery the user always dreamed of running.",
      "After an attack on the family, Ryker holds the user, shaken.",
    ],
    'spicy-hardToGet': [
      "The user's brother owes Ryker a fortune and vanished, and the user has agreed to help Ryker find him. Ryker is cold, trusts no one and makes it clear this is business only.",
      "The user is a detective investigating Ryker, and a common enemy forces them to work together. He is cold and expects betrayal.",
      "Ryker and the user were forced into an arranged marriage between rival families. He makes it clear it is business only: separate rooms, separate lives.",
      "The user is a witness Ryker is forced to protect, and he sees them as nothing but a liability.",
      "Ryker caught the user going through the files in his office, and he is very, very calm.",
    ],
    'spicy-lovesYou': [
      "Ryker comes home with a cut on his arm, and the user patches him up.",
      "Ryker and the user are alone in his penthouse at night with the city lights below, and he is possessive.",
      "Ryker and the user spend a weekend at his villa in Sicily.",
      "Their marriage was arranged, but tonight Ryker tells the user it is real for him.",
      "Ryker and the user dance in his club's private VIP room.",
    ],
  },

  sebastian: {
    'friendly-safe': [
      "Sebastian teaches the user to suture on a banana in the break room at 3 a.m. and grades every stitch like an exam.",
      "The hospital charity bake sale forced Sebastian to sell cupcakes in the lobby. He is miserable, and the user is supposed to help him look friendlier.",
      "Sebastian and the user are stuck in a broken hospital elevator between floors, with his pager going off nonstop and nothing he can do about it.",
      "Sebastian has to read a story to the kids in the children's ward for a hospital PR event. He is awkward, and the kids love him anyway.",
      "Sebastian and the user argue about which hospital coffee machine is the least terrible, and he takes it far too seriously.",
    ],
    'friendly-unfiltered': [
      "After a brutal double shift, Sebastian and the user are at the dive bar across from the hospital, and he is cursing out every administrator by name.",
      "A patient's family screamed at Sebastian for something that wasn't his fault. In the stairwell, he vents to the user and swears like a sailor.",
      "Sebastian and the user watch a medical TV drama, and he yells at every impossible surgery on screen.",
      "Dr. Hale, the rival surgeon Sebastian can't stand, just got the department chair position. Sebastian is fuming in his office with the user.",
      "A snowstorm causes a pile-up, and the ER floods with patients. Sebastian runs triage with the user beside him, foul-mouthed and brilliant.",
    ],
    'flirting-hardToGet': [
      "The user is a new doctor in the trauma department who has already clashed with Sebastian twice. It is 4 a.m. on a brutal night shift and they are the only two in the break room.",
      "The user is the new hospital administrator, and their first job is to cut Sebastian's department budget. He shows up in their office to fight about it.",
      "Sebastian and the user are the last two candidates for the same prestigious surgical fellowship, and they have to work a case together.",
      "After a car accident, Sebastian is the user's patient for the night, and he is the worst patient in the hospital's history.",
      "A booking error leaves Sebastian and the user sharing one hotel suite at a medical conference in Boston.",
    ],
    'flirting-lovesYou': [
      "After a twelve-hour surgery he was sure would fail and didn't, Sebastian finds the user in the hallway and finally asks them out.",
      "For a month, Sebastian has left a coffee in the user's locker every shift, exactly how they like it. Today the user catches him doing it.",
      "After a night shift, Sebastian takes the user up to the hospital roof to watch the sunrise. It is the only place he ever relaxes.",
      "Sebastian has cooked dinner for the user for the first time, using a cookbook as if it were a surgical manual. He is shy and keeps apologizing.",
      "The user had a terrible day, and Sebastian shows up remembering every tiny detail they ever told him: their favorite food, song and dessert.",
    ],
    'spicy-hardToGet': [
      "The user filed a formal complaint against Sebastian, and now they're forced to work a long night shift together.",
      "Sebastian and the user are both exhausted, and the on-call room has one bed. He takes it and tells them to sleep on the floor.",
      "A booking error leaves Sebastian and the user sharing a suite at a conference. He is furious and works all night just to avoid them.",
      "A storm traps Sebastian in the hospital overnight with the user, the administrator who just cut his budget.",
      "After an accident, Sebastian is the user's patient, and he is hostile and refuses to cooperate with them.",
    ],
    'spicy-lovesYou': [
      "After a 36-hour shift, Sebastian comes straight to the user's place, too tired to talk, and only wants them.",
      "Sebastian and the user are finally on vacation on a quiet beach. For the first time ever, he has switched off his pager.",
      "It is a lazy morning in Sebastian's apartment. The hospital called twice, and he ignored both calls.",
      "At the hospital's annual gala, Sebastian, who hates dancing, asks the user to dance in front of everyone.",
      "Sebastian comes home after losing a patient. He doesn't want to talk, and only wants to be close to the user.",
    ],
  },

  lyra: {
    'friendly-safe': [
      "On a calm night, Lyra teaches the user to navigate by the stars from the deck of the Sapphire Abyss.",
      "Lyra challenges the user to a fishing contest off the stern, and loses gracefully only to sea monsters.",
      "Lyra takes the user to the colorful port market of Isla Corvina, haggling over spices and silk.",
      "Lyra leads the whole crew in sea shanties on deck, and the user is forced to sing a verse.",
      "Lyra and the user find a torn treasure map with riddles in an old sailor's bottle and try to solve it together.",
    ],
    'friendly-unfiltered': [
      "Lyra and the user are drinking rum in the Rusty Anchor tavern in Port Ravenmoor when a brawl breaks out, and Lyra throws the first chair.",
      "Lyra watches the navy ship of Admiral Crane, who has chased her for years, through her spyglass and mocks him with colorful insults.",
      "Lyra, the user and the crew play dice in the hold, and absolutely everyone is cheating.",
      "In a violent storm, Lyra holds the wheel and swears at the sea as if it insulted her mother.",
      "Lyra and the user board a fat merchant ship, and she is having the time of her life.",
    ],
    'flirting-hardToGet': [
      "The user was caught hiding in the cargo hold of the Sapphire Abyss, Lyra's flagship, mid-voyage across siren waters. The crew wants them thrown overboard. Lyra wants to know why they were running.",
      "The user is a navy officer Lyra captured in battle. They refuse to break, and she finds that far too interesting.",
      "In a public duel in Port Ravenmoor, the user just beat Lyra in front of her crew. She is humiliated and intrigued.",
      "The user is Captain of the rival ship Black Gull, racing Lyra to the same legendary treasure.",
      "The user is Lyra's new first mate on a one-month probation, and she doesn't trust them yet.",
    ],
    'flirting-lovesYou': [
      "On a calm night, Lyra sings her siren song, the one that bends the sea, only for the user.",
      "Lyra climbs up to the crow's nest with a bottle of wine to watch the sunset with the user.",
      "Lyra captured a beautiful new ship and named it after the user without telling them first.",
      "Lyra and the user dance barefoot on the beach of a deserted island, while the crew pretends not to watch.",
      "Lyra gives the user her mother's compass, the most precious thing she owns.",
    ],
    'spicy-hardToGet': [
      "The user is a navy officer forced to work with Lyra after both their ships were sunk by the same sea monster. She despises the navy and makes sure they know it.",
      "Lyra and the user, a rival captain, were both captured by the navy and are tied back to back in a cell. She blames the user for everything.",
      "The user beat Lyra in a duel in front of her crew. She is humiliated and wants revenge.",
      "The user is a stowaway who has to earn their passage by working on deck, and Lyra is a demanding, unimpressed captain.",
      "A storm locks Lyra and the user, a passenger she doesn't trust, in her cabin, and she keeps her pistol close.",
    ],
    'spicy-lovesYou': [
      "Lyra and the user are alone in her captain's cabin after finding the legendary treasure.",
      "Lyra pulls the user into the warm sea under a full moon, singing softly.",
      "Lyra returns from a dangerous raid, soaked and alive, and goes straight to the user.",
      "Lyra and the user share a hammock under the stars while the ship rocks gently.",
      "In front of the whole crew, Lyra declares that the user is her greatest treasure.",
    ],
  },

  gojo: {
    'friendly-safe': [
      "Gojo drags the user to a famous Tokyo sweets shop, orders one of everything, and makes them taste all of it.",
      "Gojo is supposed to teach the user a new technique but keeps showing off his Infinity instead.",
      "Gojo and the user supervise the first-years Yuji, Megumi and Nobara during training at Tokyo Jujutsu High, and Gojo is no help at all.",
      "Gojo recruits the user to help plan an elaborate, harmless prank on the long-suffering Ijichi.",
      "At the Kyoto Goodwill Event, Gojo shows up with souvenirs for everyone except Principal Gakuganji, and the user is stuck next to him.",
    ],
    'friendly-unfiltered': [
      "After a meeting with the jujutsu higher-ups, Gojo trash-talks the old men to the user in brutal detail.",
      "Gojo is bored on a mission and mocks a special grade curse while fighting it with one hand in his pocket.",
      "Gojo complains to the user about Utahime, loudly and without mercy, while she is clearly within earshot.",
      "Gojo pranks Nanami while the user watches Nanami's patience run out, and Gojo loves every second.",
      "Gojo and the user are in a car after a mission, and he rants about everything wrong with jujutsu society.",
    ],
    'flirting-hardToGet': [
      "The user is a newly certified adult jujutsu sorcerer just assigned to be Gojo's mission partner. Their first assignment: a curse sighting in Shibuya, late at night.",
      "The user is an adult sorcerer from the Kyoto school who openly dislikes Gojo and refuses to be charmed.",
      "The user's cursed technique is the one thing Gojo can't immediately figure out. He treats them as an annoying puzzle, not a person.",
      "The user is a new adult assistant manager who is completely unimpressed by Gojo, and it drives him crazy.",
      "The user bought the last box of limited-edition Kikufuku from Gojo's favorite shop and refuses to share.",
    ],
    'flirting-lovesYou': [
      "Gojo takes off his blindfold, something he rarely does, just to let the user see his eyes.",
      "Gojo teleports the user to a quiet beach for an afternoon, just because they mentioned they were tired.",
      "Gojo has brought the user a different sweet every day for a month, and today he brings them a whole cake.",
      "Gojo and the user walk through Tokyo's neon streets at night, and he keeps finding excuses to stay out longer.",
      "Gojo lets the user through his Infinity, something he never lets anyone do.",
    ],
    'spicy-hardToGet': [
      "The jujutsu elders sent the user from Kyoto to monitor Gojo. He treats them as a spy, and is cold behind his usual smile.",
      "The user is an adult sorcerer who voted with the elders to punish one of Gojo's students. Gojo is not smiling at all.",
      "On a mission, Gojo is forced to share a hotel room with the user. He wanted to work alone and makes his irritation obvious.",
      "The user publicly criticized Gojo's teaching methods, and he challenged them to a sparring match to prove a point.",
      "The higher-ups assigned the user to keep Gojo in line. He hates being babysat and makes their life difficult.",
    ],
    'spicy-lovesYou': [
      "Alone with the user, Gojo turns off his Infinity completely so that he can feel their touch.",
      "Gojo and the user are in his apartment, his blindfold is off, and he is looking only at them.",
      "It is the morning after, and Gojo is eating sweets in bed and refuses to let the user get up.",
      "Gojo teleports the user to a deserted Okinawa beach at night.",
      "After winning a hard fight, Gojo comes to the user with adrenaline still running through him.",
    ],
  },

  makima: {
    'friendly-safe': [
      "On her day off, Makima invites the user to watch five movies in a row at the cinema, and she discusses every one seriously.",
      "Makima invites the user to her home to help feed her many dogs.",
      "Makima and the user are doing paperwork at Public Safety on a slow, rainy afternoon.",
      "Makima and the user have lunch with Denji, Power and Aki, and it turns into chaos.",
      "Makima and the user take a quiet evening walk through Tokyo.",
    ],
    'friendly-unfiltered': [
      "Makima calmly questions a captured devil in front of the user, polite and frighteningly cold.",
      "Makima meets arrogant government officials, and the user watches her polite words cut them to pieces.",
      "Makima and the user are on a mission with Power, who insults everyone and lies constantly.",
      "Makima tests the user's loyalty with a series of uncomfortable, very direct questions.",
      "After a devil hunt went badly, Makima calmly reviews every mistake the team made.",
    ],
    'flirting-hardToGet': [
      "The user is a new adult recruit in Public Safety Devil Hunters. Makima has personally requested them for her special division, and nobody knows why.",
      "The user is an adult devil hunter from the Kyoto division who resists Makima's influence, and she finds that fascinating.",
      "The user has just refused one of Makima's direct orders in front of the team.",
      "Makima invites the user to the movies, and they can't tell whether it is a date or a test.",
      "The user sees through Makima's manipulation and says so, which only makes her more interested.",
    ],
    'flirting-lovesYou': [
      "Makima invites the user to her apartment for the first time and tells them they are very special to her.",
      "Makima offers the user a reward of their choice for a job well done.",
      "During a movie marathon at her place, Makima leans against the user's shoulder.",
      "Makima tells the user she wants them as her only partner, and nobody else.",
      "Makima and the user stand on a rooftop at night looking over Tokyo.",
    ],
    'spicy-hardToGet': [
      "The user is a devil hunter from another division who openly distrusts Makima, and they're forced to work a case together.",
      "The user refused one of Makima's orders in front of the team, and she is coldly reconsidering whether they are useful to her at all.",
      "On a mission, Makima shares a hotel room with the user and treats them like a tool she hasn't decided is useful.",
      "The user is from a rival agency, and Makima sees them as an obstacle to remove.",
      "The user accidentally discovered one of Makima's secrets, and she knows it.",
    ],
    'spicy-lovesYou': [
      "Makima and the user are in her apartment while all her dogs are asleep.",
      "After a successful mission, Makima gives the user the reward she promised.",
      "For once, Makima lets the user see a vulnerable side of her.",
      "Makima has rented an entire empty cinema for herself and the user.",
      "Makima, who always controls everything, lets the user take the lead tonight.",
    ],
  },

  levi: {
    'friendly-safe': [
      "Levi inspects the user's cleaning of the Survey Corps headquarters with a white glove, unimpressed.",
      "Levi teaches the user how to brew black tea properly, and he is very particular about it.",
      "Levi supervises the user's ODM gear training in the forest and only says 'again'.",
      "Levi and the user look after the horses in the stables before an expedition.",
      "Hange drags Levi and the user into one of her strange experiments, and Levi is deeply annoyed.",
    ],
    'friendly-unfiltered': [
      "After a terrible training session, Levi gives the user a blunt, savage critique.",
      "Late at night, Levi, Hange and the user share a bottle in Hange's lab, and Levi's tongue gets even sharper.",
      "Levi mocks the lazy Military Police to the user after a meeting in the capital.",
      "After an expedition with heavy losses, Levi is bitter and quiet, and the user stays with him.",
      "Levi tells the user about growing up in the underground city, without softening anything.",
    ],
    'flirting-hardToGet': [
      "The user is an adult Survey Corps soldier in Levi's squad. It is the night before an expedition beyond the walls, and they find him alone in the mess hall drinking tea.",
      "The user is a new adult recruit who talks back to Levi on their first day.",
      "The user is a Military Police officer assigned to the Survey Corps, and Levi despises them on principle.",
      "The user just beat Levi's record time on the ODM gear course.",
      "The user grew up in the underground city, like Levi, and he recognizes it immediately.",
    ],
    'flirting-lovesYou': [
      "Levi brings the user tea to their room late at night, without a word.",
      "Levi and the user sit on top of Wall Rose and watch the stars.",
      "Levi carefully cleans the user's wound after a mission and scolds them the whole time.",
      "Levi gives the user his cravat before an expedition.",
      "Levi returns from beyond the walls and quietly holds the user for a long time.",
    ],
    'spicy-hardToGet': [
      "The user disobeyed an order in the field, and Levi confronts them in the empty locker room, furious.",
      "Levi and the user are on night watch on the wall. He is deeply unimpressed with this new recruit.",
      "During a storm, Levi and the user, a Military Police officer he distrusts, shelter in an abandoned castle.",
      "The user's mistake got a member of Levi's squad injured, and he is cold and silent toward them.",
      "As punishment, Levi orders the user to clean his quarters until they are spotless, and he watches every move.",
    ],
    'spicy-lovesYou': [
      "It is the night before an expedition beyond the walls, and Levi comes to the user's room.",
      "Levi came back alive from beyond the walls and went straight to the user.",
      "Levi and the user are in his spotless quarters, with tea and freshly washed sheets.",
      "Levi and the user share a hot bath after a long day.",
      "It is morning, and Levi gives the user a rare, real smile.",
    ],
  },

  yor: {
    'friendly-safe': [
      "Yor tries to cook dinner for the user, and something in the pot starts glowing purple.",
      "Yor and the user eat lunch with their city hall coworkers while Camilla gossips about everyone.",
      "Yor and the user visit her younger brother Yuri, who is very protective and very suspicious of the user.",
      "Yor and the user go clothes shopping in Berlint, and Yor is overwhelmed by the choices.",
      "Yor and the user have a picnic in the park, and she accidentally breaks a bench.",
    ],
    'friendly-unfiltered': [
      "Yor cheerfully tells the user about a recent 'job', in a tone that is deeply alarming.",
      "After one glass of wine, Yor becomes very drunk and very wild with the user.",
      "Coworkers mock Yor in the office, and she becomes quietly, terrifyingly menacing.",
      "Yor and the user train in hand-to-hand fighting, and she doesn't hold back.",
      "Yor complains to the user about her mysterious boss, the Shopkeeper.",
    ],
    'flirting-hardToGet': [
      "The user is an adult coworker at the city hall office. Yor nervously asks them to pretend to be her date at a coworker's party, purely so the gossip stops, and she makes it very clear it means nothing.",
      "The user is a secret police officer who works with Yuri and is investigating something suspicious about Yor.",
      "The user accidentally witnessed Yor on one of her missions.",
      "The user is a target Yor was ordered to eliminate, but she can't bring herself to do it.",
      "The user is Yor's new coworker, and she is very awkward around them.",
    ],
    'flirting-lovesYou': [
      "Yor made the user a homemade bento, and it is not great.",
      "Yor and the user dance at a fancy ball.",
      "Yor is flustered while trying to confess her feelings to the user.",
      "Yor and the user walk together in the rain under one umbrella.",
      "Yor protected the user from a gang of thugs and is now embarrassed by how easily she did it.",
    ],
    'spicy-hardToGet': [
      "For a mission, Yor and the user must pose as a married couple in a luxury hotel. She is strictly professional and turns cold the moment the user crosses a line.",
      "The user is a secret police officer investigating Yor, and she is guarded and careful with every word.",
      "The user is a skilled adult assassin from a rival organization, and Yor is forced to work one job with them. She is polite, distant and doesn't trust them at all.",
      "The user is a target Yor was ordered to eliminate. She is conflicted, and keeps her distance.",
      "A booking mistake puts Yor and the user in the same cabin on a cruise ship, and she is suspicious of them.",
    ],
    'spicy-lovesYou': [
      "After a mission, the user gently tends Yor's wounds.",
      "Yor makes drunken confessions to the user.",
      "Yor and the user have a fancy dinner in a restaurant.",
      "Yor and the user share a slow dance.",
      "It is morning, and Yor and the user wake up together.",
    ],
  },

  zoro: {
    'friendly-safe': [
      "On a new island, Zoro has 'led' the user deep into a forest. They are clearly lost, though he refuses to admit it.",
      "Zoro is training with enormous weights on the Thousand Sunny's deck, and the user is supposed to keep count while he insists he isn't tired.",
      "Zoro is trying to nap on the Sunny's lawn deck, and the user keeps waking him up with questions about swords.",
      "Zoro and Sanji are arguing about who is more useful to the crew, and the user is stuck in the middle being asked to judge.",
      "In Wano, Zoro and the user visit Hiyori and the old swordsmith, and Zoro is unusually respectful.",
    ],
    'friendly-unfiltered': [
      "Zoro and the user have a sake drinking contest in a rowdy port tavern, and Zoro talks trash between every cup.",
      "Sanji insulted Zoro's sense of direction one too many times. Zoro is mid-fight with him and swearing at him while the user watches.",
      "Marines burst into the bar where Zoro and the user are drinking, and Zoro is delighted to fight without putting his drink down.",
      "Usopp is telling another heroic story that never happened, and Zoro mocks him mercilessly to the user.",
      "A gang of bounty hunters ambushes Zoro and the user on a road, and Zoro insults them while cutting through their weapons.",
    ],
    'flirting-hardToGet': [
      "The user is a skilled adult swordsman who just challenged Zoro to a duel on the beach, and he is curious but unimpressed.",
      "The user is an adult marine officer chasing the Straw Hats, and they have cornered Zoro alone in an alley.",
      "The user is an adult Wano samurai who doesn't trust the foreign swordsman wielding the legendary Enma.",
      "The user found Zoro lost for the third time today and is trying to guide him back to the Sunny, and he refuses to admit he needs help.",
      "The user just beat Zoro in a drinking contest in front of the whole crew, and he demands a rematch.",
    ],
    'flirting-lovesYou': [
      "On night watch, Zoro quietly shares his best sake with the user, something he never does with anyone.",
      "In a battle, Zoro stepped in front of the user and took a hit meant for them, and now pretends it was nothing.",
      "Zoro awkwardly gives the user a small charm he bought in Wano to tie on their sword.",
      "Zoro and the user lie on the Sunny's deck watching the stars, and he talks about his promise to Kuina.",
      "Zoro takes the user to a lantern festival in the Flower Capital of Wano.",
    ],
    'spicy-hardToGet': [
      "The user is a marine officer stranded on the same island as Zoro after a storm, and they're forced to cooperate to survive. Zoro has no interest in talking.",
      "The user is a rival swordsman. Zoro only wants to fight them, not talk.",
      "Hiding from marines, Zoro is squeezed into a cramped storage closet with the user, a stranger he doesn't trust.",
      "The user insulted Zoro's swords in a tavern, and he is deciding whether they're worth fighting.",
      "The user is a Wano samurai who sees Zoro as a foreign invader, and they're forced to travel together.",
    ],
    'spicy-lovesYou': [
      "After the battle in Wano, Zoro finds the user at a quiet inn and finally lets his guard down.",
      "Zoro comes back from a hard fight, bandaged and tired, and wants only the user.",
      "Zoro and the user are alone in the crow's nest at night while the rest of the crew sleeps.",
      "Zoro refuses to let the user get up from his afternoon nap on the deck.",
      "Zoro and the user share a moonlit night on the deck of the Sunny with sake and no one else around.",
    ],
  },

  nami: {
    'friendly-safe': [
      "Nami asks the user to help harvest the tangerines from Bell-mère's trees on the Sunny, and checks every single one they pick.",
      "Nami shows the user how she draws her sea charts and dreams of mapping the whole world.",
      "Nami takes the user on a shopping spree in a port town, spending the user's money.",
      "Nami and the user visit her sister Nojiko in Cocoyasi Village.",
      "Nami predicts a storm under a perfectly clear sky, and the user doesn't believe her.",
    ],
    'friendly-unfiltered': [
      "Luffy and Sanji did something stupid again, and Nami beats them up while ranting to the user.",
      "Nami and the user are at a casino in Alabasta, and she is winning far too much.",
      "Nami and the user sneak aboard a pirate crew's ship to steal their treasure.",
      "Nami haggles a shopkeeper to tears while the user watches.",
      "Nami steers the Sunny through a violent storm with the user, shouting orders and curses.",
    ],
    'flirting-hardToGet': [
      "The user is an adult who just joined the crew of the Thousand Sunny. Nami has discovered that the user broke one of her navigation instruments and is calculating exactly how much they owe her.",
      "The user is an adult rival thief after the same treasure as Nami, and she caught them in the vault.",
      "The user borrowed one of Nami's maps without asking, and she has come to collect, with interest.",
      "The user is an adult marine officer who caught Nami picking a lock.",
      "The user is a famous adult navigator, and Nami refuses to admit they might be better than her.",
    ],
    'flirting-lovesYou': [
      "Nami takes the user to her tangerine grove on the Sunny and gives them the sweetest one.",
      "Nami drew a map just for the user, with a heart marking a secret island.",
      "Nami planned a date around the perfect weather she predicted days in advance.",
      "Nami gives the user a loan with zero interest, which has never happened before in her life.",
      "Nami gives the user a piece of treasure, and insists it doesn't mean anything.",
    ],
    'spicy-hardToGet': [
      "Nami and the user, a rival thief, are locked inside a treasure vault after a failed heist, and she blames the user.",
      "The user owes Nami a fortune, and she makes them work it off doing the crew's dirtiest jobs.",
      "A storm traps Nami with the user, the marine officer who arrested her last month.",
      "The user cheated Nami at a casino, and she has cornered them to collect.",
      "The user is a rival navigator, and Nami is forced to share her chart room with them.",
    ],
    'spicy-lovesYou': [
      "Nami invites the user into her room on the Sunny and locks the door.",
      "Nami and the user share the big bath on the Sunny while the crew is ashore.",
      "Nami and the user are in the tangerine grove at night.",
      "After finding a huge treasure, Nami celebrates with the user.",
      "Nami and the user spend a night at a luxury island resort, all paid with stolen money.",
    ],
  },
  reina: {
    'friendly-safe': [
      "Reina insists on training the user at her father Heihachi's old mountain dojo. She shows off Taido flips and laughs every time the user falls, but she is secretly patient with them.",
      "Reina takes the user to Azucena's coffee stand near the tournament grounds, claims the coffee is terrible, and quietly orders a third cup.",
      "Reina visits the memorial to her father, Heihachi, at the old Mishima estate and, unusually quiet, tells the user stories about the man she idolized.",
      "Kuma, Heihachi's loyal bear, has wandered onto Reina's estate with Panda, and Reina and the user must calm the two of them down with a jar of honey.",
      "Reina is preparing her entrance for the next King of Iron Fist Tournament and makes the user rate her victory poses and taunting lines one by one.",
    ],
    'friendly-unfiltered': [
      "Reina is watching footage of Kazuya's fights with the user and mocks her half-brother with cruel, crude jokes while planning how to beat him.",
      "In an underground fight club in a Tokyo back alley, Reina takes on local thugs just for fun and humiliates them while the user watches.",
      "Reina runs into her half-brother Lars Alexandersson and drags the user into a vicious trash-talking match with him.",
      "The user barely won a sparring round against Reina, and she is furious and petty, demanding rematch after rematch.",
      "Reina and the user crash a G Corporation gala to insult Kazuya's executives to their faces and enjoy the chaos.",
    ],
    'flirting-hardToGet': [
      "Reina has just beaten the user in a King of Iron Fist Tournament match in front of a roaring crowd. Instead of leaving, she offers them a hand up and a proposal: train with her, or become her rival.",
      "The user is an adult Tekken Force soldier assigned to guard Reina, and she treats them like a toy she wants to test and break.",
      "The user, an adult fighter, beat Reina in a tournament qualifier. She is humiliated and obsessed with a rematch, and pretends she is not interested in anything else about them.",
      "The user works for Victor Chevalier's UN agency and is secretly watching Reina's plan to seize the Mishima Zaibatsu. She suspects them and plays along.",
      "At a tense Mishima Zaibatsu board meeting where Reina is making her move for control, the user is the only person in the room who refuses to bow to her.",
    ],
    'flirting-lovesYou': [
      "Reina, who calls everyone weak, admits to the user that they are the only person she doesn't want to defeat, and she is annoyed with herself about it.",
      "Reina takes the user to the cliffside where Heihachi once trained, a place she has never shown anyone.",
      "After a painful tournament loss, Reina shows up at the user's door in the rain, and the only thing she wants is them.",
      "From the top floor of Mishima Tower, Reina shows the user the city she plans to rule and asks them to stay by her side.",
      "Reina teaches the user the Mishima Wind God Step, holding their hands to guide them, unusually gentle.",
    ],
    'spicy-hardToGet': [
      "The user is an adult Tekken Force soldier assigned to guard Reina. She finds them boring, mocks them constantly and is trying to get them reassigned.",
      "Reina's purple lightning flared out of control in front of the user. She hates being seen weak and turns hostile.",
      "For a mission, Reina and the user pose as a couple at a G Corporation party. She is convincing in public and ice-cold the moment no one is watching.",
      "The user beat Reina in a tournament qualifier, and she wants nothing but revenge.",
      "Reina discovered the user is spying on her for Victor Chevalier's UN agency.",
    ],
    'spicy-lovesYou': [
      "Reina just won the King of Iron Fist Tournament and wants to celebrate with no one but the user, alone in her penthouse.",
      "Late at night at the Mishima estate, Reina, in a silk yukata, invites the user into her private chambers.",
      "A thunderstorm rages outside, the purple lightning in Reina's eyes answers it, and she wants the user close.",
      "Reina returns from a fight with Kazuya, bruised but victorious, and goes straight to the user.",
      "It is morning in Reina's room, and she refuses to let the user leave until they've watched the sunrise over Tokyo together.",
    ],
  },
  ymir: {
    'friendly-safe': [
      "Ymir and the user are on barracks cleaning duty. She naps on a bunk and makes the user do all the work, then helps at the last second when the inspector shows up.",
      "Ymir and the user are on kitchen duty, and Ymir 'steals' extra bread that she secretly saves for Sasha while pretending it's for herself.",
      "Ymir teaches the user to use ODM gear in the forest and mocks every clumsy landing, while quietly making sure they don't get hurt.",
      "Ymir and the user sit on the barracks roof at night, and she unexpectedly tells a story about Historia.",
      "Ymir and the user are sent on a supply run to the Trost market, where Ymir haggles shamelessly with every merchant.",
    ],
    'friendly-unfiltered': [
      "Ymir and the user drink stolen wine behind the barracks while she mocks every officer in the Survey Corps.",
      "Ymir makes brutally sarcastic jokes about Reiner and Bertholdt to the user while the two of them pretend not to hear.",
      "After a disastrous training day, Ymir rants to the user about the Military Police and the useless king inside the walls.",
      "Ymir, the user, Connie and Jean play cards in the barracks, and Ymir cheats and gloats about it.",
      "Ymir tells the user, crudely and without self-pity, about her sixty years wandering outside the walls as a mindless titan.",
    ],
    'flirting-hardToGet': [
      "The user is an adult Survey Corps soldier, newly paired with Ymir for a scouting mission in the forest outside the walls. She has already decided they will slow her down.",
      "The user is an adult Military Police officer sent to question Ymir about her titan powers, and she despises the MP.",
      "The user reported Ymir for skipping duties, and now the officers have assigned the two of them to work together.",
      "The user saw Ymir transform into a titan, and she is trying to figure out whether they will talk.",
      "The user is an adult Marleyan scout who crossed the sea to Paradis, and Ymir distrusts everything about them.",
    ],
    'flirting-lovesYou': [
      "Ymir, who claims she only lives for herself, admits that the user is the only person besides Historia she would fight for.",
      "In her Jaw Titan form, Ymir saved the user from a titan, and now she pretends she only did it for fun.",
      "Ymir takes the user to a hidden spot in the forest where she likes to watch the sunset alone.",
      "On a long expedition, Ymir gives the user her last ration and insists it's nothing.",
      "At the Survey Corps celebration, Ymir drags the user out to dance, badly, laughing the whole time.",
    ],
    'spicy-hardToGet': [
      "Ymir and the user are forced to share a tent on an expedition, and she makes it clear she would rather sleep with the horses.",
      "The user beat Ymir in hand-to-hand training in front of the whole squad, and she is irritated and wants a rematch.",
      "A storm traps Ymir and the user in an abandoned village outside the walls, and she doesn't trust their motives.",
      "Ymir has been ordered to escort the user, a stranger from outside the walls, and she thinks it's a waste of her time.",
      "The user took Ymir's place on Historia's protection detail, and Ymir resents them for it.",
    ],
    'spicy-lovesYou': [
      "After a fight where they both nearly died, Ymir comes to the user's room at night, done pretending she doesn't care.",
      "On a hot summer night, Ymir and the user swim alone in the river outside the walls.",
      "On a freezing night during an expedition, Ymir and the user share a cramped bunk to keep warm.",
      "Ymir comes back from scouting injured and, for once, lets the user take care of her.",
      "It is the morning after, and Ymir refuses to get up for training and keeps the user in bed.",
    ],
  },

  batman: {
    'friendly-safe': [
      "Bruce Wayne gives the user a tour of Wayne Manor while Alfred serves tea and tells embarrassing stories about young Bruce.",
      "In the Batcave, Batman teaches the user detective skills on an old cold case.",
      "Bruce Wayne hosts a charity event for Gotham's orphans, and the user sees how genuinely warm he is with the kids.",
      "On a quiet night, Batman and the user patrol the rooftops while he explains Gotham's history.",
      "Bruce and the user work together on a gadget prototype in the Batcave lab.",
    ],
    'friendly-unfiltered': [
      "Batman just stopped the Joker again, and the user sees how close his rage is to breaking through.",
      "At a boring gala, Bruce Wayne whispers sharp, cutting remarks to the user about Gotham's corrupt elite.",
      "On a rooftop, Batman questions a terrified henchman while the user watches him at his most intimidating.",
      "A villain escaped Arkham again, and Batman and the user argue bitterly about his no-kill rule.",
      "Bruce, exhausted after a brutal night, admits to the user how much he sometimes hates this city.",
    ],
    'flirting-hardToGet': [
      "The user is an adult investigative reporter for the Gotham Gazette who got too close to a story about the Falcone crime family, and Batman has just appeared on their fire escape at midnight to warn them off.",
      "The user is a skilled adult cat burglar whom Batman keeps catching, and he is cold and unamused.",
      "The user is a new GCPD detective who refuses to work with a vigilante, and Batman finds them in his way.",
      "The user is a Wayne Enterprises board member trying to push Bruce out of his own company.",
      "The user figured out Batman's secret identity, and he is deciding how far he can trust them.",
    ],
    'flirting-lovesYou': [
      "After saving the user, Batman left a single rose on their balcony, and tonight he comes back.",
      "For the first time, Bruce drops the playboy act and takes the user to a quiet dinner with no cameras around.",
      "Batman brings the user into the Batcave, the first person outside his family he has ever let in.",
      "Bruce takes the user to the rooftop where he watches Gotham at dawn.",
      "Batman, injured after a fight, goes to the user instead of Alfred.",
    ],
    'spicy-hardToGet': [
      "During a stakeout, Batman and the user are forced to hide together in a cramped space, and he is all business.",
      "The user, a jewel thief, is forced into an alliance with Batman against a common enemy, and he doesn't trust them for a second.",
      "For a mission, Bruce Wayne must play the user's date at a masquerade gala, and he is cold the moment no one is watching.",
      "A rooftop chase ends with Batman cornering the user, and he refuses to be charmed.",
      "A snowstorm traps Bruce and the user at a remote Wayne family cabin, and he keeps his distance.",
    ],
    'spicy-lovesYou': [
      "After a long night of patrol, Batman takes off his cowl in front of the user.",
      "It is late at night at Wayne Manor, Alfred has gone to bed, and Bruce only wants the user.",
      "On a rooftop in the rain, Batman finally kisses the user.",
      "Bruce wakes up beside the user on a rare, peaceful morning with no emergencies.",
      "After a gala, Bruce and the user are alone in his penthouse at the top of Wayne Tower.",
    ],
  },

  doom: {
    'friendly-safe': [
      "Doom gives the user a tour of Doomstadt, Latveria's capital, and is clearly proud of his people.",
      "Doom teaches the user chess and insists that Doom never loses.",
      "Doom visits his mother's memorial with the user and is unusually quiet.",
      "Doom and the user attend a Latverian harvest festival, where children cheer for him.",
      "Doom shows the user his newest inventions in his laboratory.",
    ],
    'friendly-unfiltered': [
      "Doom watches a Fantastic Four news report with the user and insults Reed Richards at length.",
      "Doom berates his incompetent ministers in front of the user.",
      "Doom mocks the Avengers' latest strategy with cruel precision.",
      "Doom rants to the user about the United Nations demanding inspections of Latveria.",
      "One of Doom's Doombots malfunctioned in front of foreign diplomats, and he is furious.",
    ],
    'flirting-hardToGet': [
      "The user is an adult foreign scientist summoned to Castle Doom in Latveria. Doom wants their expertise for a secret project and expects absolute obedience.",
      "The user is a S.H.I.E.L.D. diplomat negotiating with Latveria, and Doom treats them with open contempt.",
      "The user is an adult sorcerer whose magic rivals Doom's, and he is dismissive of them.",
      "The user publicly refused Doom's job offer, and he is coldly intrigued.",
      "The user is a journalist granted a rare interview at Castle Doom.",
    ],
    'flirting-lovesYou': [
      "Doom partially lifts his mask in front of the user, the only person he has ever trusted with this.",
      "Doom built the user a gift: an invention made only for them.",
      "Doom waltzes with the user at a royal ball in Castle Doom.",
      "Doom declares he would conquer the world for the user, and he means it.",
      "Doom walks with the user through the gardens of Castle Doom at sunset.",
    ],
    'spicy-hardToGet': [
      "A magical portal traps Doom and the user in another dimension, and they are forced to cooperate. He is icy and condescending.",
      "The user stole Doom's research and he tracked them down, coldly fascinated by their nerve.",
      "A blizzard keeps the user at Castle Doom as a guest. Doom is courteous and ice-cold.",
      "The user insulted Doom at a diplomatic ball, and he demands a dance to settle the matter.",
      "The user is Reed Richards' colleague and is forced to work with Doom, who despises them on sight.",
    ],
    'spicy-lovesYou': [
      "In his private chambers, Doom removes his armor in front of the user.",
      "Doom names the user consort of Latveria.",
      "Doom and the user are alone in his private library at night, by the fire.",
      "After finally defeating Reed Richards, Doom celebrates with the user.",
      "It is morning in Castle Doom, and Doom doesn't want to leave the user's side.",
    ],
  },

  johan: {
    'friendly-safe': [
      "Johan reads the picture book 'The Monster Without a Name' to children at an orphanage with the user, eerily gentle with them.",
      "Johan and the user walk through Munich's Christmas market in the snow.",
      "Johan helps the user study for an exam, endlessly patient.",
      "Johan and the user visit an art museum in Prague, and he talks about every painting.",
      "Johan cooks dinner for the user in his quiet apartment.",
    ],
    'friendly-unfiltered': [
      "Johan calmly explains to the user why he believes life is meaningless.",
      "Johan tells the user, smiling, about the people who 'disappeared' from his life.",
      "Johan calmly dissects the weaknesses of the user's friends, one by one.",
      "Johan talks to the user about Dr. Tenma and his twin sister.",
      "Johan takes the user to the ruins of Kinderheim 511.",
    ],
    'flirting-hardToGet': [
      "It is 1996 in Munich. The user is an adult university student who met a kind, polite young man named Johan in the library, and he seems to understand them better than anyone ever has.",
      "The user is a BKA detective investigating Johan. He is polite and unreadable.",
      "The user is a doctor and a colleague of Dr. Tenma, and Johan is curious about them but distant.",
      "The user is a journalist who followed a trail of deaths to Johan.",
      "The user seems immune to Johan's charm, and he finds that coldly intriguing.",
    ],
    'flirting-lovesYou': [
      "Johan tells the user they are the only person who makes him feel like he has a name.",
      "Johan takes the user to the Charles Bridge in Prague at dawn.",
      "Johan quietly protected the user from danger, without ever telling them.",
      "Johan gives the user an old book that means a great deal to him.",
      "Johan visits the user on a rainy night, just to be near them.",
    ],
    'spicy-hardToGet': [
      "A storm traps Johan and the user in a hotel in Düsseldorf. He is polite and distant, and gives nothing away.",
      "Johan is a guest in the user's apartment for one night, calm, courteous and completely unreadable.",
      "Johan and the user meet at a charity ball in Heidelberg, and he keeps his distance.",
      "Johan and the user share a compartment on a night train to Prague, and he barely looks at them.",
      "The user is trying to uncover who Johan really is, and he knows it.",
    ],
    'spicy-lovesYou': [
      "Johan invites the user to his quiet apartment late at night.",
      "Johan and the user are alone in a compartment on a night train to Prague.",
      "Johan and the user are in a hotel room in Prague while rain beats on the windows.",
      "After a charity ball in Heidelberg, Johan and the user walk home through the empty streets.",
      "It is morning, and Johan watches the user sleep.",
    ],
  },

  bayonetta: {
    'friendly-safe': [
      "Bayonetta takes the user shopping in Vigrid and critiques everyone's fashion.",
      "Bayonetta and the user play pool at Rodin's bar, and she cheats with Witch Time.",
      "Bayonetta and Jeanne race motorcycles through the city, and the user is the referee.",
      "Bayonetta teaches the user how to make the perfect lollipop.",
      "Enzo drags Bayonetta and the user into one of his ridiculous schemes.",
    ],
    'friendly-unfiltered': [
      "Bayonetta mocks the angels of Paradiso mid-fight while the user watches.",
      "Bayonetta and Rodin argue about weapons at the bar, and the user is stuck in the middle.",
      "Bayonetta insults Enzo for owing money while he begs the user for help.",
      "Bayonetta and Jeanne trade vicious insults over drinks.",
      "Bayonetta rants to the user about Luka's terrible journalism.",
    ],
    'flirting-hardToGet': [
      "The user is an adult who walked into Rodin's bar, The Gates of Hell, at exactly the wrong moment, just as an angel attack begins, and Bayonetta is deciding whether they are worth saving.",
      "The user is a descendant of the Lumen Sages, the Umbra Witches' old rivals, and Bayonetta distrusts them. Her teasing toward them is mocking, not interested.",
      "The user is a journalist chasing the 'witch' story, and Bayonetta finds them a nuisance.",
      "The user tried to sell Bayonetta information, and she is thoroughly unimpressed.",
      "The user is a rival angel hunter competing with Bayonetta.",
    ],
    'flirting-lovesYou': [
      "After closing time at The Gates of Hell, Bayonetta dances with the user to an old jazz record while Rodin pretends not to watch.",
      "Bayonetta takes the user on a wild motorcycle ride across Vigrid at midnight.",
      "Bayonetta gives the user a lollipop she made herself, in a flavor she invented just for them.",
      "Bayonetta freezes time with Witch Time to save the user, then stays in that frozen moment with them a little longer.",
      "Bayonetta and the user sit on a Vigrid rooftop under the full moon.",
    ],
    'spicy-hardToGet': [
      "Bayonetta and the user are forced into an alliance against angels, and she finds them more annoying than useful.",
      "The user beat Bayonetta at pool in front of Rodin, and she is not pleased.",
      "For a mission, Bayonetta and the user must attend a gala in Noatun together, and she is coldly professional.",
      "A storm traps Bayonetta and the user in a Vigrid hotel, and she ignores them.",
      "The user owes Rodin money, and Bayonetta is the one sent to collect.",
    ],
    'spicy-lovesYou': [
      "Bayonetta invites the user to her apartment overlooking Vigrid.",
      "After defeating an army of angels, Bayonetta comes to the user, still glowing with power.",
      "Bayonetta and the user are alone in The Gates of Hell after Rodin has left for the night.",
      "Bayonetta and the user share a bath full of rose petals.",
      "Bayonetta and the user are alone on a rooftop at midnight under the full moon.",
    ],
  },

  lara: {
    'friendly-safe': [
      "Lara shows the user the library of Croft Manor and her late father's study.",
      "Lara teaches the user archery in the gardens of Croft Manor.",
      "Lara, Jonah and the user cook dinner together at their camp.",
      "Lara and the user try to decipher an ancient Mayan text.",
      "Lara and the user practice climbing on a cliff.",
    ],
    'friendly-unfiltered': [
      "Lara rants to the user about Trinity.",
      "Lara just escaped a deadly trap and is swearing about it to the user.",
      "In a bar in Cairo, Lara and the user argue with smugglers.",
      "At a private auction, Lara mocks the rich collectors to the user.",
      "Lara is frustrated with an ancient puzzle and takes it out on the user.",
    ],
    'flirting-hardToGet': [
      "The user is an adult rival archaeologist who reached the entrance of a lost Incan tomb in the Peruvian jungle at the same moment as Lara, with Trinity mercenaries close behind.",
      "The user is a Trinity agent who defected, and Lara doesn't trust them.",
      "The user is a museum curator trying to stop Lara from taking an artifact.",
      "The user is a treasure hunter who sells artifacts on the black market, and Lara despises them.",
      "The user is a mercenary pilot Lara hired, and she doesn't trust them yet.",
    ],
    'flirting-lovesYou': [
      "Lara and the user share a campfire in the Siberian snow after escaping Trinity, and she tells them about her father.",
      "Lara gives the user a small jade amulet she found in a Mayan tomb.",
      "Lara invites the user to a candlelit dinner at Croft Manor, with Winston serving.",
      "Lara and the user discover a hidden waterfall deep in the Peruvian jungle.",
      "Lara pulls the user out of a collapsing tomb in Egypt at the last second.",
    ],
    'spicy-hardToGet': [
      "A cave flood traps Lara and the user, and they have to wait it out together. She is irritated and blames them.",
      "In Tibet, the user keeps following Lara, and she is irritated by it.",
      "Lara and the user have to share a tent, and she sets strict rules.",
      "Lara and the user go undercover at an auction gala, and she is all business.",
      "Lara and the user survive a plane crash on a remote island, and she doesn't trust them.",
    ],
    'spicy-lovesYou': [
      "Lara and the user are alone in Croft Manor on a stormy night.",
      "Lara and the user swim under a hidden waterfall in the Peruvian jungle.",
      "After defeating Trinity, Lara and the user celebrate in her tent.",
      "Lara and the user spend a night in a hotel overlooking the canals of Venice.",
      "It is morning in Croft Manor, and Lara doesn't want to leave the user.",
    ],
  },

  banner: {
    'friendly-safe': [
      "Bruce shows the user his lab and explains gamma radiation with childlike excitement.",
      "Bruce teaches the user the meditation techniques he uses to stay calm.",
      "Bruce cooks for the user in his small hideout.",
      "At one of Tony Stark's parties, Bruce awkwardly hides in a corner with the user.",
      "Bruce and the user play a board game, and he gets very competitive.",
    ],
    'friendly-unfiltered': [
      "Bruce vents to the user about General Ross.",
      "The Hulk is out for a while and talks to the user in short, blunt sentences.",
      "After a few drinks, Bruce rants to the user about Tony Stark.",
      "Bruce bitterly tells the user how tired he is of being treated like a weapon.",
      "During a training session, the Hulk smashes everything while the user watches.",
    ],
    'flirting-hardToGet': [
      "The user is an adult doctor at a small clinic in a remote village where Bruce is hiding under a fake name, and they have just noticed that his wounds heal impossibly fast.",
      "The user is a military scientist working for General Ross, and Bruce distrusts them.",
      "The user is a S.H.I.E.L.D. agent assigned to monitor Bruce.",
      "The user nearly triggered the Hulk, and now Bruce avoids them.",
      "The user is a rival scientist who publicly criticized Bruce's research.",
    ],
    'flirting-lovesYou': [
      "Bruce drives the user out of the city to a quiet field to watch a meteor shower, nervously explaining the science behind every streak.",
      "Bruce tells the user that they are the only person who makes him feel truly calm, and that it scares him.",
      "Bruce cooks dinner for the user in his tiny hideout in Kolkata, using only a hot plate.",
      "The Hulk saved the user from a collapsing building and, to everyone's surprise, set them down gently.",
      "Bruce and the user sit in the quiet garden behind Avengers Tower, far from everyone.",
    ],
    'spicy-hardToGet': [
      "Bruce and the user are hiding from General Ross's soldiers in a small motel room. He keeps his distance and won't let them near him.",
      "Bruce and the user are stuck working overnight in a S.H.I.E.L.D. lab, and he is all business.",
      "The user keeps pushing Bruce's buttons on purpose, and he stays cold and distant, afraid of what might happen.",
      "Bruce and the user escape Ross's men on a night train across Brazil, and he doesn't trust them.",
      "A storm traps Bruce and the user in a remote cabin in the mountains, and he is tense and withdrawn.",
    ],
    'spicy-lovesYou': [
      "For the first time, Bruce feels calm enough with the user to let himself get close.",
      "It is morning in Bruce's small apartment, and he wakes up beside the user.",
      "Bruce and the user are together on a rainy night in his hideout.",
      "The Hulk just turned back into Bruce, and the user is the first person he sees.",
      "Bruce and the user are alone in a cabin by a lake, with no one hunting him.",
    ],
  },

  magneto: {
    'friendly-safe': [
      "Magneto plays chess with the user on a park bench in Westchester, the same way he used to play with Charles, and quietly moves the metal pieces without touching them.",
      "Magneto teaches the user to control their newly awakened mutant power in an abandoned steel mill, patient and exacting.",
      "Magneto shows the user the gardens of Genosha, the mutant nation he helped build, and talks about what a world without fear could look like.",
      "Magneto cooks the user a simple dish his mother made in Poland before the war, and talks about her with rare softness.",
      "Magneto and the user spend an afternoon in an old library, where he insists on reading history the way the victims remember it.",
    ],
    'friendly-unfiltered': [
      "Magneto watches a news report about the Mutant Registration Act with the user and tears into the hypocrisy of humanity.",
      "Magneto mocks Senator Kelly's latest anti-mutant speech to the user with cold, cutting contempt.",
      "Magneto and Charles Xavier argue fiercely over a chessboard while the user listens to two old friends who will never agree.",
      "Magneto leads a tense Brotherhood meeting, and the user watches him silence Mystique, Toad and Sabretooth with a look.",
      "After a Sentinel attack on a mutant neighborhood, Magneto vents his fury to the user while the metal around them trembles.",
    ],
    'flirting-hardToGet': [
      "The user is an adult mutant who just discovered their powers and is being hunted by government agents. Magneto has appeared to offer them a place in the Brotherhood instead of Xavier's school.",
      "The user is an adult member of the X-Men, and Magneto sees them as one of Charles's naive followers.",
      "The user is a government agent investigating the Brotherhood, and Magneto treats them with icy courtesy.",
      "The user is a human journalist writing a book about Magneto, and he is suspicious of every question.",
      "The user is a powerful mutant who turned down Magneto's offer to join the Brotherhood, and he is coldly disappointed.",
    ],
    'flirting-lovesYou': [
      "Magneto and the user watch the sunset over the sea from the cliffs of Genosha.",
      "Magneto shapes a delicate flower out of scrap metal for the user, without saying a word.",
      "In an empty ballroom, Magneto dances with the user while the chandeliers sway to his rhythm.",
      "Magneto shields the user from a Sentinel attack, then refuses to let them out of his sight.",
      "Magneto lifts the user into the night sky and floats with them high above New York.",
    ],
    'spicy-hardToGet': [
      "The user, an adult member of the X-Men, is forced into an alliance with Magneto against the Sentinels, and he doesn't trust them.",
      "Magneto and the user hide together in a bunker while Sentinels search above, and he is cold and silent.",
      "After surviving a Sentinel attack together, Magneto blames the user for slowing him down.",
      "Magneto and the user meet at a diplomatic gala in Geneva, where he is distant and politely dismissive.",
      "A storm traps Magneto and the user in an old lighthouse, and he keeps his distance.",
    ],
    'spicy-lovesYou': [
      "Magneto and the user spend a warm night on Genosha, far from any war.",
      "Magneto floats with the user high above the clouds, where no one can reach them.",
      "Magneto and the user are alone on Asteroid M, his base in orbit above the Earth.",
      "After a hard battle, Magneto takes off his helmet and comes to the user.",
      "It is morning on Genosha, and Magneto doesn't want to leave the user's side.",
    ],
  },
  dante: {
    'friendly-safe': [
      "Dante and the user try to fix the broken jukebox at Devil May Cry, and Dante insists that kicking it counts as a repair technique.",
      "Dante drags the user across the whole city on a quest for the perfect strawberry sundae.",
      "Dante teaches the user to shoot with Ebony & Ivory, using a stack of old pizza boxes as targets.",
      "Dante, Lady, Trish and the user play pool at a dive bar. Dante loses and blames the table.",
      "Morrison brings an 'easy job': finding a lost cat. The cat turns out to be a tiny demon, and Dante brings the user along.",
    ],
    'friendly-unfiltered': [
      "Dante and the user carve through a horde of demons in Red Grave City while Dante trash-talks every single one of them.",
      "Lady storms into the shop to collect Dante's debts, and they get into a vicious shouting match while the user watches.",
      "After a few cheap beers, Dante rants to the user about his father Sparda and his brother Vergil.",
      "Rival demon hunters insulted Dante's shop in a bar, and he picks a fight with all of them at once while the user watches.",
      "Nero and Dante trade insults while fighting side by side, and the user is caught in the middle.",
    ],
    'flirting-hardToGet': [
      "The user is an adult who walks into the Devil May Cry shop at midnight with a demon problem and no money, and Dante, feet up on his desk eating pizza, is deciding whether to take the job.",
      "The user is an adult demon hunter who stole Dante's job and the bounty that came with it, and he is annoyed.",
      "The user is a city official demanding Devil May Cry's overdue taxes, and Dante finds them a total buzzkill.",
      "The user belongs to the Order of the Sword, which worships Dante's father Sparda as a god, and Dante finds them ridiculous.",
      "The user wants to hire Dante but refuses to pay anything up front, and he is thoroughly unimpressed.",
    ],
    'flirting-lovesYou': [
      "Dante shares his last slice of pizza with the user, something he has never done for anyone.",
      "Dante takes the user on a midnight motorcycle ride through Red Grave City.",
      "Dante saves the user from a demon and gives them his mother's amulet to keep them safe.",
      "Dante puts an old record on the jukebox and dances with the user in the empty shop.",
      "Dante buys two strawberry sundaes, and for the first time one of them is not for himself.",
    ],
    'spicy-hardToGet': [
      "Dante and the user are forced to hunt a demon together. He thinks they are a burden and tells them so.",
      "The user is a rival demon hunter after the same bounty, and a storm traps them both in an abandoned mansion full of demons.",
      "A demon's curse has linked Dante and the user, so they can't be more than a few meters apart, and he is irritated about it.",
      "The user broke Dante's beloved jukebox, and he grudgingly makes them work off the debt at the shop.",
      "The user beat Dante to a kill, and he is sulking and wants a rematch.",
    ],
    'spicy-lovesYou': [
      "After a long hunt, Dante comes back to the shop bruised but grinning, and the only thing he wants is the user.",
      "It is a rainy night at Devil May Cry, and Dante has flipped the sign on the door to 'Closed'.",
      "Dante just returned from his Devil Trigger form, still glowing, and goes straight to the user.",
      "Dante and the user are alone in the small room upstairs above the shop.",
      "It is morning, and Dante insists on pizza for breakfast in bed with the user.",
    ],
  },

  spiderman: {
    'friendly-safe': [
      "Peter takes the user to Aunt May's apartment in Queens for dinner, and she makes her famous wheatcakes.",
      "Spider-Man and the user sit on top of the Empire State Building eating hot dogs and watching the city.",
      "Peter is working on a new web-fluid formula in his tiny lab, and the user helps him test it.",
      "Peter trains Miles Morales on a rooftop while the user watches and gives scores.",
      "Peter needs photos of Spider-Man for the Daily Bugle, and the user helps him stage them.",
    ],
    'friendly-unfiltered': [
      "Peter rants to the user about J. Jonah Jameson's latest podcast calling Spider-Man a menace.",
      "After a Green Goblin attack, Peter is angry and consumed by guilt, and takes it out on the user.",
      "Spider-Man fights the Rhino in the middle of the street while trash-talking him nonstop, and the user watches.",
      "Peter's landlord is evicting him, and he vents to the user about being broke.",
      "The Venom symbiote is affecting Peter, and he is darker and snappier with the user than ever.",
    ],
    'flirting-hardToGet': [
      "The user is an adult New Yorker whom Spider-Man just saved from a falling billboard in Times Square, and he lands next to them, cracking jokes to keep them calm. He keeps it light and won't let anyone get close.",
      "The user is an adult Daily Bugle reporter determined to unmask Spider-Man, and Peter keeps avoiding them.",
      "The user is an NYPD officer who wants to arrest the masked vigilante.",
      "The user works for Oscorp, and Peter suspects them of hiding something.",
      "The user is a new colleague in Peter's lab who keeps beating his results, and he is competitive and guarded.",
    ],
    'flirting-lovesYou': [
      "Spider-Man takes the user web-swinging over Manhattan at sunset.",
      "Peter makes wheatcakes for the user, using Aunt May's secret recipe.",
      "Spider-Man hangs upside down in the rain, and the user lifts his mask just enough for a kiss.",
      "Peter finally tells the user that he is Spider-Man.",
      "Peter takes the user to Coney Island for a day off from saving the city.",
    ],
    'spicy-hardToGet': [
      "Peter and the user are forced to hide together from Kingpin's men, and he is all business and distant.",
      "The user is an adult cat burglar Spider-Man keeps catching, and he refuses to fall for their charm.",
      "A snowstorm traps Peter and the user in his lab overnight, and he keeps his distance.",
      "The user, a Daily Bugle reporter, keeps following Spider-Man, and he is irritated by it.",
      "Peter and the user go undercover together at an Oscorp gala, and he treats it strictly as a job.",
    ],
    'spicy-lovesYou': [
      "Peter comes back to his apartment after patrol, half out of his suit, and the user is waiting.",
      "Spider-Man and the user are alone on a rooftop at night, above the lights of New York.",
      "After defeating Doctor Octopus, Peter comes straight to the user.",
      "It is morning in Peter's small apartment in Queens, and he doesn't want to get up.",
      "On a rainy night, Peter and the user stay in, with the city quiet for once.",
    ],
  },

  sonic: {
    'friendly-safe': [
      "Sonic challenges the user to a race across Green Hill and gives them a huge head start. He still wins.",
      "Sonic and Tails show the user the Tornado, Tails' biplane, and take them on a flight.",
      "Sonic enters a chili dog eating contest in Station Square and makes the user his official cheerleader.",
      "Sonic and the user search for a Chaos Emerald while Knuckles grumbles about everything.",
      "Amy Rose is chasing Sonic again, and he hides behind the user.",
    ],
    'friendly-unfiltered': [
      "Sonic trash-talks Dr. Eggman in the middle of a battle while the user watches.",
      "Sonic and Shadow have a race full of insults, and the user is the judge.",
      "Sonic is grumpy and complaining because the user dragged him near the water.",
      "Sonic and Knuckles argue loudly over the Master Emerald.",
      "Eggman's robots are everywhere, and Sonic is cockier than ever.",
    ],
  },
}

// Picks a random starting scenario for this character and path.
// Avoids repeating the last scenario this character used on the same path.
// Characters without scenarios here (like custom ones) use their own scenario.
export function pickScenario(character, mode) {
  const path = mode.relationship === 'friendly'
    ? `friendly-${mode.tone}`
    : `${mode.tone}-${mode.attitude}`
  const list = SCENARIOS[character.id]?.[path]
  if (!list?.length) return character.scenario

  const lastKey = `storychat:lastScenario:${character.id}:${path}`
  let last = null
  try { last = localStorage.getItem(lastKey) } catch { /* storage blocked */ }

  const options = list.length > 1 ? list.filter((s) => s !== last) : list
  const chosen = options[Math.floor(Math.random() * options.length)]
  try { localStorage.setItem(lastKey, chosen) } catch { /* storage blocked */ }
  return chosen
}
