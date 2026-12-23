/*
 * Chapters, reading pages and the starting test.
 * A session joins its chapter by its number. A page with after: 6 appears
 * below Session 6, once that session is on the site. after: 0 is Getting started.
 * In a quiz, the first option is the correct one.
 */
// [name, first session, last session]
const CHAPTERS = [
  ['People and personalities', 1, 3],
  ['Doctors', 4, 6],
  ['Other practitioners', 7, 10],
  ['Science and scientists', 11, 13],
  ['Liars and lying', 14, 18],
  ['Actions', 19, 23],
  ['Speech habits', 24, 27],
  ['Insults', 28, 31],
  ['Flattery', 32, 38],
  ['Everyday happenings', 39, 41],
  ['What goes on', 42, 44],
  ['Personal qualities', 45, 47],
];

const READING = [
  {
    id: 'start',
    title: 'Start here',
    after: 0,
    text: [
      ['Why roots', 'Most of us learn words one at a time, and most of them slip away. This course works differently. You learn a root once, say "logos" for study, and it keeps turning up in new words. Soon you can make a fair guess at a word you have never seen.'],
      ['How one session goes', 'Read a short story, meet each word, answer a quick check. At the end you match, answer yes or no, type words from memory and write your own sentences.'],
      ['How much at a time', 'One session in one sitting is a good pace. If you stop midway, the site remembers your step. Three or four sessions a week, done regularly, will serve you better than ten on one Sunday and nothing for a month.'],
      ['Say it aloud', 'Press the speaker button, then say the word yourself, two or three times. A word you have spoken is much easier to use later than one you have only seen.'],
      ['Come back to it', 'Open the Review tab on most days, even for five minutes. Words you miss return the same day. Words you know return after longer and longer gaps.'],
      ['Make it yours', 'For each word, write a sentence about someone or something you actually know. Your neighbour, your boss, that one relative at weddings. Personal sentences stick.'],
    ],
  },
  {
    id: 'habit',
    title: 'Building the habit',
    after: 0,
    text: [
      ['Children do it for free', 'A small child picks up new words all day because everything is interesting and no question feels silly. Adults often stop asking. You can start again.'],
      ['Read a little, daily', 'A newspaper column, a chapter before sleep, a long article on the metro. When a new word appears, guess it from the sentence first, then look it up.'],
      ['Keep a small list', 'Note the word, the sentence where you met it and one line of your own. A phone note is enough.'],
      ['Use it once this week', 'Put one new word into a message or a conversation. Choose a moment where it fits. A simple word used well beats a grand word used badly.'],
      ['When you miss days', 'Everyone does. Do not restart from the beginning. Do one review round and carry on from where you were.'],
    ],
  },
  {
    id: 'grammar',
    title: 'A quick grammar check',
    after: 3,
    text: [['Try these', 'Ten everyday sentences. Pick what you would write in an exam or a formal email, then read the reason.']],
    quiz: [
      ['___ and I are leaving early.', ['She', 'Her'], 'Drop "and I" and test it: "She is leaving."'],
      ['This is between you and ___.', ['me', 'I'], 'After a preposition such as "between", use "me".'],
      ['There are ___ people in the queue today.', ['fewer', 'less'], 'Formal usage: "fewer" for things you can count.'],
      ['The dog wagged ___ tail.', ['its', "it's"], '"It\'s" always means "it is" or "it has".'],
      ['Neither of the answers ___ correct.', ['is', 'are'], 'Formal writing treats "neither of" as singular. "Are" is common in speech.'],
      ['If I ___ you, I would accept.', ['were', 'am'], 'An imagined situation takes "were" in formal English.'],
      ['I have lived in Pune ___ 2019.', ['since', 'from'], '"Since" marks the starting point of something still going on.'],
      ['Please ___ the book on the table.', ['lay', 'lie'], 'You lay something down; you yourself lie down.'],
      ['We need to ___ the issue.', ['discuss', 'discuss about'], '"Discuss" already includes the idea of "about".'],
      ['The number of applicants ___ risen.', ['has', 'have'], '"The number" is singular; "a number of" is plural.'],
    ],
  },
  {
    id: 'usage',
    title: 'Rules that have relaxed',
    after: 6,
    text: [
      ['Language moves', 'Some things your teacher marked wrong are now accepted by most careful writers. Knowing which is which saves you needless worry.'],
      ['Ending with a preposition', '"Who did you go with?" is perfectly good English. "With whom did you go?" is more formal.'],
      ['Splitting an infinitive', '"To quickly check" is fine when it reads naturally. Move the adverb only if the sentence sounds clumsy.'],
      ['Starting with And or But', 'Good writers do it. Do it on purpose, not in every other line.'],
      ['Singular they', '"Someone left their bag" is normal, and useful when you do not know the person\'s gender.'],
      ['Still worth care', 'In exams and formal letters, the stricter form is safer. Match the occasion, the way you would with clothes.'],
    ],
  },
  {
    id: 'natural',
    title: 'Speaking naturally',
    after: 10,
    text: [
      ['Plain beats stiff', '"I will reply soon" sounds better than "I shall revert at the earliest". Write the way a clear, polite person talks.'],
      ['Indian English', 'Much of it is lively and widely understood here. "Prepone" is a neat word. But some habits can puzzle readers elsewhere.'],
      ['Worth swapping', '"Revert back" can be "reply". "Return back" is just "return". "Passed out of college" is "graduated". "What is your good name?" is "May I know your name?". "Do the needful" is better said as the actual thing you need.'],
      ['Who and whom', 'Try answering with he or him. "Him" points to "whom". In casual speech, "who" is usually fine.'],
      ['No need to show off', 'A new word earns its place when it says something more exactly. If the simple word does the job, use it.'],
    ],
  },
  {
    id: 'proper',
    title: 'The right word',
    after: 13,
    text: [['Look-alikes', 'These pairs trip up even good writers. Choose, then read why.']],
    quiz: [
      ['The news did not ___ him at all.', ['affect', 'effect'], '"Affect" is usually the verb, "effect" usually the noun.'],
      ['She paid me a lovely ___.', ['compliment', 'complement'], 'A compliment praises; a complement completes.'],
      ['The ___ of the college gave a speech.', ['principal', 'principle'], 'The principal is a person; a principle is a rule or belief.'],
      ['A judge must be ___, taking no side.', ['disinterested', 'uninterested'], 'Disinterested means impartial. Many people now blur the two.'],
      ['Are you ___ that the train is late?', ['implying', 'inferring'], 'The speaker implies; the listener infers.'],
      ['He made a ___ effort to finish on time.', ['conscious', 'conscience'], 'Conscious means aware or deliberate; conscience is your sense of right.'],
      ['Buy a notebook from the ___ shop.', ['stationery', 'stationary'], 'Stationery is paper and pens. Stationary means not moving.'],
      ['I will take your ___ on this.', ['advice', 'advise'], '"Advice" is the noun, "advise" the verb.'],
    ],
  },
  {
    id: 'names',
    title: 'Words from names and places',
    after: 23,
    text: [
      ['Boycott', 'Charles Boycott was a land agent in Ireland. In 1880 the local people refused to deal with him, and his name became the word for it.'],
      ['Sandwich', 'Named after the fourth Earl of Sandwich, who is said to have liked meat between bread so he could carry on without a proper meal.'],
      ['Silhouette', 'From Étienne de Silhouette, a French finance minister whose name got attached to cheap outline portraits.'],
      ['Maverick', 'Samuel Maverick, a Texan, was known for not branding his calves. A maverick now is someone who does not follow the herd.'],
      ['Mentor', 'In the Odyssey, Mentor is the friend trusted to watch over the son of Odysseus.'],
      ['Tantalise', 'Tantalus, in Greek myth, was punished with food and water forever just out of reach.'],
      ['Calico and denim', 'Calico comes from Calicut, now Kozhikode. Denim comes from "de Nîmes", a city in France.'],
    ],
  },
  {
    id: 'spelling',
    title: 'Spelling with less pain',
    after: 31,
    text: [
      ['Look for the parts', 'Roots help here too. "Misspell" is mis plus spell, so it has two s letters.'],
      ['I before E', '"Believe" and "field" follow it, "receive" flips after c, and "weird" ignores it. Treat it as a hint, not a law.'],
      ['Make a picture', '"Separate" has a rat in it. "Stationery" with e is for envelopes. Silly tricks work.'],
      ['British or American', 'Indian schools mostly use British spelling: colour, centre, organise. Pick one style and stay with it.'],
    ],
    quiz: [
      ['Which is correct?', ['separate', 'seperate'], 'There is "a rat" in separate.'],
      ['Which is correct?', ['definitely', 'definately'], 'It contains "finite".'],
      ['Which is correct?', ['occurrence', 'occurence'], 'Two c letters and two r letters.'],
      ['Which is correct?', ['accommodate', 'accomodate'], 'Room enough for two c and two m.'],
      ['Which is correct?', ['embarrass', 'embarass'], 'Two r and two s.'],
      ['Which is correct?', ['rhythm', 'rythm'], 'An h after the first r.'],
      ['Which is correct?', ['privilege', 'priviledge'], 'No d.'],
      ['Which is correct?', ['liaison', 'liason'], 'An i on both sides of the a.'],
      ['Which is correct?', ['millennium', 'millenium'], 'Two l and two n.'],
      ['Which is correct?', ['necessary', 'neccessary'], 'One c, two s.'],
    ],
  },
];

// Starting test: [word, correct meaning, wrong, wrong, wrong]
const START_TEST = [
  ['altruistic', 'unselfish', 'proud', 'very tall', 'quarrelsome'],
  ['gauche', 'socially awkward', 'graceful', 'secretive', 'generous'],
  ['ascetic', 'living with strict self-denial', 'fond of art', 'bitter in taste', 'easily bored'],
  ['ophthalmologist', 'eye doctor', 'bone doctor', 'skin doctor', 'ear doctor'],
  ['demagogue', 'leader who stirs up prejudice', 'patient teacher', 'wise judge', 'public accountant'],
  ['neuralgia', 'nerve pain', 'memory loss', 'fear of crowds', 'weak bones'],
  ['philologist', 'student of language', 'collector of stamps', 'lover of horses', 'expert on rivers'],
  ['entomologist', 'student of insects', 'student of word origins', 'student of stars', 'student of rocks'],
  ['notorious', 'famous for something bad', 'widely respected', 'very careful', 'newly arrived'],
  ['incorrigible', 'impossible to reform', 'easy to teach', 'full of courage', 'hard to see'],
  ['anachronism', 'something out of its proper time', 'a word spelt backwards', 'a short poem', 'fear of clocks'],
  ['vicarious', 'experienced through someone else', 'cruel', 'changeable', 'religious'],
  ['disparage', 'to speak of as worthless', 'to scatter', 'to praise highly', 'to copy'],
  ['loquacious', 'very talkative', 'very silent', 'very local', 'very quick'],
  ['taciturn', 'saying little', 'full of tact', 'easily angered', 'fond of travel'],
  ['sycophant', 'flatterer seeking favour', 'mentally ill person', 'strict ruler', 'music lover'],
  ['magnanimous', 'generous in forgiving', 'very large', 'attractive', 'forgetful'],
  ['indigent', 'very poor', 'angry', 'native to a place', 'hard to digest'],
  ['obsequious', 'overeager to please', 'gloomy', 'stubborn', 'out of date'],
  ['ennui', 'weary boredom', 'sudden joy', 'deep hatred', 'annual income'],
];
