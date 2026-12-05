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
// Friendly-only characters (like Sonic and Ymir, who are minors in canon) only have the two friendly paths.

export const SCENARIOS = {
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
