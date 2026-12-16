'use strict';
// Schema: pillar 0-3; stage (10 lessons each); unique lessonId; title, hook, weak, strong,
// principle in EN and BN; svgDiagram gesture labels; distractors = two extra quiz choices.
// Append future lessons (up to 1,000) in order within each pillar.
function lesson(pillar, stage, n, title, hook, weak, strong, principle, gesture, distractors) {
  return {
    pillar, stage, lessonId: `p${pillar}s${stage}l${n}`,
    titleEN: title[0], titleBN: title[1], hookEN: hook[0], hookBN: hook[1],
    weakEN: weak[0], weakBN: weak[1], strongEN: strong[0], strongBN: strong[1],
    principleEN: principle[0], principleBN: principle[1],
    svgDiagram: { gestureEN: gesture[0], gestureBN: gesture[1] }, distractors
  };
}
const LESSON_DATABASE = [
  lesson(0, 1, 1,
    ['Open with the point', 'মূল কথা দিয়ে শুরু করুন'],
    ['Your manager asks for a project update in a busy meeting.', 'ব্যস্ত মিটিংয়ে আপনার ম্যানেজার প্রজেক্টের আপডেট জানতে চাইলেন।'],
    ['Um, so, a lot happened… where do I start?', 'ইয়ে, মানে, অনেক কিছুই হয়েছে… কোথা থেকে শুরু করব?'],
    ['We’re on track for Friday. The one risk is testing: I need a second tester by Wednesday.', 'আমরা শুক্রবারের লক্ষ্যে ঠিক পথেই আছি। একটাই ঝুঁকি টেস্টিং: বুধবারের মধ্যে আরেকজন টেস্টার দরকার।'],
    ['Leading with the conclusion saves the listener effort and sounds in control.', 'আগে সিদ্ধান্ত বললে শ্রোতার কষ্ট কমে এবং আপনাকে আত্মবিশ্বাসী শোনায়।'],
    ['Open palms', 'খোলা হাতের তালু'],
    [['Everything is fine, don’t worry.', 'সব ঠিক আছে, চিন্তা করবেন না।'], ['I’ll email you every detail later.', 'সব বিস্তারিত পরে ইমেইল করে দেব।']]),
  lesson(0, 1, 2,
    ['Pause instead of filling', 'ফাঁকা শব্দ নয়, বিরতি নিন'],
    ['Mid-presentation, someone asks a question you did not expect.', 'প্রেজেন্টেশনের মাঝে কেউ অপ্রত্যাশিত একটি প্রশ্ন করল।'],
    ['Uh… yeah… I mean… basically…', 'ইয়ে… হ্যাঁ… মানে… আসলে…'],
    ['Good question. Let me think for a moment. Here is my view, and I will confirm the numbers today.', 'ভালো প্রশ্ন। একটু ভেবে বলি। আমার মত হলো এই, আর সংখ্যাগুলো আজই নিশ্চিত করে জানাব।'],
    ['A calm pause signals confidence; filler words signal panic.', 'শান্ত বিরতি আত্মবিশ্বাস প্রকাশ করে; ফাঁকা শব্দ অস্থিরতা প্রকাশ করে।'],
    ['Still, relaxed pause', 'স্থির, স্বস্তির বিরতি'],
    [['That is not part of my presentation.', 'এটা আমার প্রেজেন্টেশনের অংশ নয়।'], ['Sorry, I am really bad at questions.', 'দুঃখিত, প্রশ্নের উত্তর দিতে আমি খুব দুর্বল।']]),
  lesson(1, 1, 1,
    ['Say no without over-apologising', 'বারবার ক্ষমা না চেয়ে ‘না’ বলুন'],
    ['At 6 p.m. a colleague tries to hand you their work.', 'সন্ধ্যা ৬টায় এক সহকর্মী নিজের কাজ আপনার ওপর চাপাতে চাইলেন।'],
    ['Sorry, sorry… okay, I’ll try.', 'সরি, সরি… আচ্ছা, চেষ্টা করব।'],
    ['I can’t take this on tonight. I can give you 20 minutes on it tomorrow at 10.', 'আজ রাতে এটা আমি নিতে পারছি না। কাল সকাল ১০টায় ২০ মিনিট সময় দিতে পারি।'],
    ['A clear limit plus a real option keeps respect on both sides.', 'স্পষ্ট সীমা আর বাস্তব বিকল্প দুজনের সম্মানই রক্ষা করে।'],
    ['Hand on the table', 'টেবিলে স্থির হাত'],
    [['Why always me? Do your own job!', 'সবসময় আমিই কেন? নিজের কাজ নিজে করুন!'], ['Maybe… let’s see.', 'হয়তো… দেখা যাক।']]),
  lesson(2, 1, 1,
    ['Name the feeling first', 'আগে অনুভূতিটা স্বীকার করুন'],
    ['A teammate snaps: “Nobody listens to my ideas!”', 'এক টিমমেট রেগে বললেন: “আমার আইডিয়া কেউ শোনে না!”'],
    ['Calm down, you’re overreacting.', 'শান্ত হোন, আপনি বাড়াবাড়ি করছেন।'],
    ['It sounds frustrating to feel unheard. Which idea matters most to you right now?', 'কেউ না শুনলে হতাশ লাগারই কথা। এই মুহূর্তে কোন আইডিয়াটা আপনার কাছে সবচেয়ে গুরুত্বপূর্ণ?'],
    ['People think more clearly once they feel understood.', 'অন্যে বুঝেছে মনে হলে মানুষ পরিষ্কারভাবে ভাবতে পারে।'],
    ['Lean in gently', 'হালকা ঝুঁকে শুনুন'],
    [['That’s not true, we always listen.', 'কথাটা ঠিক না, আমরা সবসময়ই শুনি।'], ['Everyone feels that way. Move on.', 'সবারই এমন লাগে। বাদ দিন।']]),
  lesson(3, 1, 1,
    ['Explore the price objection', '‘দাম বেশি’ আপত্তির গভীরে যান'],
    ['A customer says, “It’s too expensive.”', 'ক্রেতা বললেন, “দাম অনেক বেশি।”'],
    ['Okay, I’ll give you 30% off.', 'আচ্ছা, ৩০% ছাড় দিচ্ছি।'],
    ['I understand. Compared with what? Let’s check which result matters most to you.', 'বুঝতে পারছি। কিসের তুলনায় বেশি? চলুন দেখি কোন ফলাফলটা আপনার কাছে সবচেয়ে জরুরি।'],
    ['Price feels high when value is unclear; questions reveal the real concern.', 'মূল্য স্পষ্ট না হলে দাম বেশি লাগে; প্রশ্ন করলে আসল দ্বিধা বের হয়।'],
    ['Show, don’t push', 'দেখান, চাপ দেবেন না'],
    [['No, it’s actually very cheap.', 'না, আসলে খুবই সস্তা।'], ['Then maybe it’s not for you.', 'তাহলে হয়তো এটা আপনার জন্য নয়।']])
];
