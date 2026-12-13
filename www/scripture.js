/* =====================================================================
   Rise · Faith & Wisdom
   Matches a passage from the user's own sacred text to what they're
   going through (questionnaire + free-text + their chosen challenges).

   Sources (all public domain):
   - Bible: World English Bible (WEB)
   - Qur'an: Marmaduke Pickthall, "The Meaning of the Glorious Koran" (1930)
   - Tanakh: Jewish Publication Society (JPS) 1917
   - Bhagavad Gita, Dhammapada, Guru Granth Sahib, Tao Te Ching: short plain-language
     renderings written for Rise, with the verse/Ang reference so users
     can read the full text in their preferred translation.
   Before publishing, have each passage checked by someone from that
   faith community, and add more passages per topic.
   ===================================================================== */

const FAITHS = {
  christian: { label:'Christian',            emoji:'✝️', book:'Holy Bible',         src:'World English Bible' },
  muslim:    { label:'Muslim',               emoji:'☪️', book:"Holy Qur'an",        src:'Pickthall translation' },
  jewish:    { label:'Jewish',               emoji:'✡️', book:'Tanakh',             src:'JPS 1917' },
  hindu:     { label:'Hindu',                emoji:'🕉️', book:'Bhagavad Gita',      src:'Plain-language rendering' },
  buddhist:  { label:'Buddhist',             emoji:'☸️', book:'Dhammapada',         src:'Plain-language rendering' },
  sikh:      { label:'Sikh',                 emoji:'🪯', book:'Guru Granth Sahib',  src:'Plain-language rendering' },
  taoist:    { label:'Taoist',               emoji:'☯️', book:'Tao Te Ching',       src:'Plain-language rendering' },
  other:     { label:'Another faith',        emoji:'📜', book:'Your sacred text',   src:'Passages you add' },
  spiritual: { label:'Spiritual / other',    emoji:'🌿', book:'Words of wisdom',    src:'' },
  none:      { label:'Prefer not to say',    emoji:'💛', book:'Words of wisdom',    src:'' },
};

/* What the questionnaire asks: "What's on your heart?" */
const NEEDS = {
  anxious:    { label:'Worry / anxiety',      e:'😟', kw:['anx','worr','stress','fear','afraid','panic','nervous','overwhelm','scared'] },
  temptation: { label:'Cravings / addiction', e:'⛓️', kw:['addict','crav','urge','tempt','drink','alcohol','smok','vap','drug','gambl','porn','phone','gam','relapse','quit','sober'] },
  sad:        { label:'Sadness / grief',      e:'💧', kw:['sad','depress','grief','griev','loss','lost','died','death','cry','down','hopeless','broken','hurt'] },
  lonely:     { label:'Loneliness',           e:'🫂', kw:['lonel','alone','isolat','nobody','no one','friend','rejected','left out'] },
  anger:      { label:'Anger / conflict',     e:'🔥', kw:['ang','mad','rage','furious','fight','argu','conflict','hate','resent','bull'] },
  money:      { label:'Money worries',        e:'💰', kw:['money','debt','bill','job','rent','broke','financ','poor','work','unemploy'] },
  sleep:      { label:'Rest / sleep',         e:'🌙', kw:['sleep','tired','insomnia','rest','night','exhaust','awake'] },
  guilt:      { label:'Guilt / shame',        e:'🕊️', kw:['guilt','shame','sorry','regret','sin','mistake','forgiv','failed','slipped'] },
  purpose:    { label:'Direction / purpose',  e:'🧭', kw:['purpose','direction','lost','confus','decid','future','meaning','career','path','focus'] },
  strength:   { label:'Strength / courage',   e:'💪', kw:['strength','weak','courage','give up','tired of','can\'t','hard','struggl','difficult'] },
  gratitude:  { label:'Thankfulness / joy',   e:'🙏', kw:['thank','grateful','happy','joy','bless','good day','celebrat'] },
  health:     { label:'Health / healing',     e:'🌱', kw:['sick','ill','health','heal','pain','disease','hospital','body','diet','weight'] },
};

/* Rise challenges → questionnaire needs */
const CHALLENGE_NEEDS = {
  screen:'temptation', gaming:'temptation', smoking:'temptation', alcohol:'temptation', drugs:'temptation',
  gambling:'temptation', porn:'temptation', food:'temptation', stress:'anxious', sleep:'sleep', lonely:'lonely',
  mood:'sad', money:'money', focus:'purpose', bully:'strength', health:'health', grief:'sad',
};

/* [needKey, text, reference] */
const SCRIPTURE = {
  christian: [
    ['anxious','In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus.','Philippians 4:6–7'],
    ['anxious','Therefore don\'t be anxious for tomorrow, for tomorrow will be anxious for itself.','Matthew 6:34'],
    ['anxious','Casting all your worries on him, because he cares for you.','1 Peter 5:7'],
    ['temptation','No temptation has taken you except what is common to man. God is faithful, who will not allow you to be tempted above what you are able, but will with the temptation also make the way of escape, that you may be able to endure it.','1 Corinthians 10:13'],
    ['temptation','Stand firm therefore in the liberty by which Christ has made us free, and don\'t be entangled again with a yoke of bondage.','Galatians 5:1'],
    ['temptation','Be subject therefore to God. But resist the devil, and he will flee from you.','James 4:7'],
    ['sad','Yahweh is near to those who have a broken heart, and saves those who have a crushed spirit.','Psalm 34:18'],
    ['sad','Blessed are those who mourn, for they shall be comforted.','Matthew 5:4'],
    ['sad','Weeping may stay for the night, but joy comes in the morning.','Psalm 30:5'],
    ['lonely','Be strong and courageous. Don\'t be afraid… for Yahweh your God himself is who goes with you. He will not fail you nor forsake you.','Deuteronomy 31:6'],
    ['lonely','I will in no way leave you, neither will I in any way forsake you.','Hebrews 13:5'],
    ['anger','Let every man be swift to hear, slow to speak, and slow to anger; for the anger of man doesn\'t produce the righteousness of God.','James 1:19–20'],
    ['anger','A gentle answer turns away wrath, but a harsh word stirs up anger.','Proverbs 15:1'],
    ['money','Be free from the love of money, content with such things as you have.','Hebrews 13:5'],
    ['money','My God will supply every need of yours according to his riches in glory in Christ Jesus.','Philippians 4:19'],
    ['money','The plans of the diligent surely lead to profit; and everyone who is hasty surely rushes to poverty.','Proverbs 21:5'],
    ['sleep','In peace I will both lay myself down and sleep, for you, Yahweh alone, make me live in safety.','Psalm 4:8'],
    ['sleep','Come to me, all you who labor and are heavily burdened, and I will give you rest.','Matthew 11:28'],
    ['guilt','If we confess our sins, he is faithful and righteous to forgive us the sins, and to cleanse us from all unrighteousness.','1 John 1:9'],
    ['guilt','There is therefore now no condemnation to those who are in Christ Jesus.','Romans 8:1'],
    ['guilt','His mercies don\'t fail. They are new every morning. Great is your faithfulness.','Lamentations 3:22–23'],
    ['purpose','"For I know the thoughts that I think toward you," says Yahweh, "thoughts of peace, and not of evil, to give you hope and a future."','Jeremiah 29:11'],
    ['purpose','Trust in Yahweh with all your heart, and don\'t lean on your own understanding. In all your ways acknowledge him, and he will make your paths straight.','Proverbs 3:5–6'],
    ['strength','I can do all things through Christ, who strengthens me.','Philippians 4:13'],
    ['strength','Don\'t you be afraid, for I am with you. Don\'t be dismayed, for I am your God. I will strengthen you. Yes, I will help you.','Isaiah 41:10'],
    ['strength','Those who wait for Yahweh will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint.','Isaiah 40:31'],
    ['gratitude','In everything give thanks, for this is the will of God in Christ Jesus toward you.','1 Thessalonians 5:18'],
    ['gratitude','This is the day that Yahweh has made. We will rejoice and be glad in it!','Psalm 118:24'],
    ['health','Beloved, I pray that you may prosper in all things and be healthy, even as your soul prospers.','3 John 1:2'],
    ['health','He heals the broken in heart, and binds up their wounds.','Psalm 147:3'],
  ],
  muslim: [
    ['anxious','Verily in the remembrance of Allah do hearts find rest!','Qur\'an 13:28'],
    ['anxious','And whosoever putteth his trust in Allah, He will suffice him.','Qur\'an 65:3'],
    ['temptation','O ye who believe! Seek help in steadfastness and prayer. Lo! Allah is with the steadfast.','Qur\'an 2:153'],
    ['temptation','Strong drink and games of chance… are only an infamy of Satan\'s handiwork. Leave it aside in order that ye may succeed.','Qur\'an 5:90'],
    ['sad','But lo! with hardship goeth ease, Lo! with hardship goeth ease.','Qur\'an 94:5–6'],
    ['sad','Thy Lord hath not forsaken thee nor doth He hate thee.','Qur\'an 93:3'],
    ['lonely','And when My servants question thee concerning Me, then surely I am nigh. I answer the prayer of the suppliant when he crieth unto Me.','Qur\'an 2:186'],
    ['lonely','We are nearer to him than his jugular vein.','Qur\'an 50:16'],
    ['anger','Those who control their wrath and are forgiving toward mankind; Allah loveth the good.','Qur\'an 3:134'],
    ['money','And whosoever keepeth his duty to Allah, Allah will appoint a way out for him, and will provide for him from (a quarter) whence he hath no expectation.','Qur\'an 65:2–3'],
    ['money','And those who, when they spend, are neither prodigal nor grudging; and there is ever a firm station between the two.','Qur\'an 25:67'],
    ['sleep','And have appointed your sleep for repose.','Qur\'an 78:9'],
    ['guilt','Say: O My slaves who have been prodigal to their own hurt! Despair not of the mercy of Allah, Who forgiveth all sins.','Qur\'an 39:53'],
    ['purpose','Lo! Allah changeth not the condition of a folk until they (first) change that which is in their hearts.','Qur\'an 13:11'],
    ['strength','Allah tasketh not a soul beyond its scope.','Qur\'an 2:286'],
    ['strength','Faint not nor grieve, for ye will overcome them if ye are (indeed) believers.','Qur\'an 3:139'],
    ['gratitude','If ye give thanks, I will give you more.','Qur\'an 14:7'],
    ['health','And when I sicken, then He healeth me.','Qur\'an 26:80'],
  ],
  jewish: [
    ['anxious','Cast thy burden upon the LORD, and He will sustain thee.','Psalms 55:23'],
    ['anxious','I will lift up mine eyes unto the mountains: from whence shall my help come? My help cometh from the LORD, who made heaven and earth.','Psalms 121:1–2'],
    ['temptation','He that is slow to anger is better than the mighty; and he that ruleth his spirit than he that taketh a city.','Proverbs 16:32'],
    ['temptation','I have set before thee life and death, the blessing and the curse; therefore choose life, that thou mayest live.','Deuteronomy 30:19'],
    ['sad','Weeping may tarry for the night, but joy cometh in the morning.','Psalms 30:6'],
    ['sad','The LORD is nigh unto them that are of a broken heart, and saveth such as are of a contrite spirit.','Psalms 34:19'],
    ['lonely','For though my father and my mother have forsaken me, the LORD will take me up.','Psalms 27:10'],
    ['lonely','Two are better than one… For if they fall, the one will lift up his fellow.','Ecclesiastes 4:9–10'],
    ['anger','A soft answer turneth away wrath; but a grievous word stirreth up anger.','Proverbs 15:1'],
    ['money','Better is little with the fear of the LORD, than great treasure and turmoil therewith.','Proverbs 15:16'],
    ['sleep','In peace will I both lay me down and sleep; for Thou, LORD, makest me dwell alone in safety.','Psalms 4:9'],
    ['guilt','Though your sins be as scarlet, they shall be as white as snow.','Isaiah 1:18'],
    ['guilt','As far as the east is from the west, so far hath He removed our transgressions from us.','Psalms 103:12'],
    ['purpose','It hath been told thee, O man, what is good, and what the LORD doth require of thee: only to do justly, and to love mercy, and to walk humbly with thy God.','Micah 6:8'],
    ['strength','Be strong and of good courage; be not affrighted, neither be thou dismayed; for the LORD thy God is with thee whithersoever thou goest.','Joshua 1:9'],
    ['strength','They that wait for the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary.','Isaiah 40:31'],
    ['gratitude','O give thanks unto the LORD, for He is good, for His mercy endureth for ever.','Psalms 136:1'],
    ['gratitude','This is the day which the LORD hath made; we will rejoice and be glad in it.','Psalms 118:24'],
    ['health','Heal me, O LORD, and I shall be healed; save me, and I shall be saved.','Jeremiah 17:14'],
    ['health','Who healeth the broken in heart, and bindeth up their wounds.','Psalms 147:3'],
  ],
  hindu: [
    ['anxious','You have a right to your actions, but not to their results. Do your part, and let go of the outcome.','Bhagavad Gita 2:47'],
    ['temptation','Lift yourself up by your own mind; do not let yourself sink. The mind can be your closest friend or your worst enemy.','Bhagavad Gita 6:5'],
    ['temptation','Dwelling on what you crave breeds attachment; attachment breeds desire; and unmet desire turns to anger.','Bhagavad Gita 2:62'],
    ['sad','Pleasure and pain come and go like summer and winter. They do not last; bear them with patience.','Bhagavad Gita 2:14'],
    ['lonely','Those who turn to me with love are in me, and I am in them.','Bhagavad Gita 9:29'],
    ['anger','From anger comes confusion; from confusion, a lost memory; from that, lost judgment, and one falls.','Bhagavad Gita 2:63'],
    ['money','One who lets go of cravings and lives free of "I" and "mine" finds peace.','Bhagavad Gita 2:71'],
    ['sleep','Balance in eating and resting, in work, in sleeping and waking, removes sorrow.','Bhagavad Gita 6:17'],
    ['guilt','Even the one who has done the most wrong can cross over it all on the boat of wisdom.','Bhagavad Gita 4:36'],
    ['purpose','Better to follow your own path imperfectly than another\'s path perfectly.','Bhagavad Gita 3:35'],
    ['strength','Do not give in to weakness; it does not suit you. Shake off this faintness of heart and stand up.','Bhagavad Gita 2:3'],
    ['gratitude','Whoever offers me with love a leaf, a flower, a fruit, or water, I accept that loving offering.','Bhagavad Gita 9:26'],
    ['health','Foods that bring long life, strength, health, joy and contentment are dear to those who are pure in heart.','Bhagavad Gita 17:8'],
  ],
  buddhist: [
    ['anxious','All conditioned things are impermanent. Seeing this with wisdom, one turns away from suffering.','Dhammapada 277'],
    ['temptation','Greater than conquering a thousand men in battle a thousand times is conquering yourself.','Dhammapada 103'],
    ['sad','Speak or act with a pure mind, and happiness follows you like a shadow that never leaves.','Dhammapada 2'],
    ['lonely','If you find a wise and good companion, walk with them gladly and mindfully, overcoming every danger.','Dhammapada 328'],
    ['anger','Hatred never ends through hatred. By non-hatred alone does it end. This is an ancient law.','Dhammapada 5'],
    ['anger','Overcome anger with kindness, evil with good, meanness with giving, and lies with truth.','Dhammapada 223'],
    ['money','Health is the greatest gift, contentment the greatest wealth.','Dhammapada 204'],
    ['sleep','Our life is shaped by our mind; we become what we think.','Dhammapada 1'],
    ['guilt','One who covers past wrongs with good deeds lights up the world, like the moon freed from clouds.','Dhammapada 173'],
    ['purpose','You yourself must make the effort. The Awakened Ones only point the way.','Dhammapada 276'],
    ['strength','You are your own refuge; who else could be your refuge?','Dhammapada 160'],
    ['strength','Do not think lightly of good, saying "it will not come to me." Drop by drop the water pot is filled.','Dhammapada 122'],
    ['gratitude','Let us live happily, free from hatred among those who hate.','Dhammapada 197'],
    ['health','Health is the greatest gift, contentment the greatest wealth, trust the best of relatives.','Dhammapada 204'],
  ],
  sikh: [
    ['anxious','Worry only about what is not meant to happen. This is the way of the world: nothing here is permanent.','Guru Granth Sahib, Ang 1429'],
    ['temptation','Conquer your own mind, and you conquer the world.','Guru Granth Sahib, Ang 6 (Japji)'],
    ['sad','Suffering can be the medicine, and comfort the disease.','Guru Granth Sahib, Ang 469'],
    ['lonely','No one is my enemy, and no one is a stranger. I get along with everyone.','Guru Granth Sahib, Ang 1299'],
    ['anger','No one is my enemy, and no one is a stranger.','Guru Granth Sahib, Ang 1299'],
    ['money','One who earns by honest work and shares with others finds the true path.','Guru Granth Sahib, Ang 1245'],
    ['sleep','In remembering the Divine, pain and sorrow depart.','Guru Granth Sahib, Ang 262 (Sukhmani)'],
    ['guilt','When the mind is stained by wrongdoing, it is washed clean by love of the Name.','Guru Granth Sahib, Ang 4 (Japji)'],
    ['purpose','O my mind, you are the embodiment of the Divine Light. Recognize your own origin.','Guru Granth Sahib, Ang 441'],
    ['strength','Ego is a deep illness, yet its cure is within it too.','Guru Granth Sahib, Ang 466'],
    ['gratitude','There is One Giver of all beings. May I never forget Him.','Guru Granth Sahib, Ang 2 (Japji)'],
    ['health','Truth is higher than all; higher still is truthful living.','Guru Granth Sahib, Ang 62'],
  ],
  taoist: [
    ['anxious','Do your work, then step back. That is the way of heaven.','Tao Te Ching 9'],
    ['anxious','Return to the root and find stillness.','Tao Te Ching 16'],
    ['temptation','Mastering others is strength. Mastering yourself is true power.','Tao Te Ching 33'],
    ['sad','Nothing in the world is softer than water, yet nothing is better at wearing down the hard and strong.','Tao Te Ching 78'],
    ['anger','The highest good is like water: it helps all things and does not quarrel.','Tao Te Ching 8'],
    ['money','One who knows that enough is enough will always have enough.','Tao Te Ching 46'],
    ['purpose','A journey of a thousand miles begins beneath your feet.','Tao Te Ching 64'],
    ['strength','The soft and supple overcome the hard and stiff.','Tao Te Ching 36'],
    ['gratitude','One who knows they have enough is rich.','Tao Te Ching 33'],
  ],
  wisdom: [
    ['anxious','We suffer more often in imagination than in reality.','Seneca'],
    ['anxious','You have power over your mind, not outside events. Realize this, and you will find strength.','Marcus Aurelius'],
    ['temptation','No man is free who is not master of himself.','Epictetus'],
    ['sad','This too shall pass.','Ancient proverb'],
    ['lonely','The best way to cheer yourself up is to try to cheer somebody else up.','Proverb'],
    ['anger','How much more grievous are the consequences of anger than the causes of it.','Marcus Aurelius'],
    ['money','Wealth consists not in having great possessions, but in having few wants.','Epictetus'],
    ['sleep','Rest is not idleness.','Proverb'],
    ['guilt','Our greatest glory is not in never falling, but in rising every time we fall.','Proverb'],
    ['purpose','The journey of a thousand miles begins with one step.','Tao Te Ching 64'],
    ['strength','It does not matter how slowly you go as long as you do not stop.','Attributed to Confucius'],
    ['gratitude','Gratitude is not only the greatest of virtues, but the parent of all the others.','Cicero'],
    ['health','The greatest wealth is health.','Attributed to Virgil'],
  ],
};

/* ---------- Matching ---------- */
// S (app state) is a top-level `let` in index.html, shared across classic scripts.
const st = () => (typeof S !== 'undefined' && S) || {};
function faithKey(){ return st().faith || 'none'; }
function faithInfo(){ return FAITHS[faithKey()] || FAITHS.none; }
function passagesFor(faith){
  const base = faith === 'other' ? SCRIPTURE.wisdom : (SCRIPTURE[faith] || SCRIPTURE.wisdom);
  const own = (st().myVerses || []).map(v => [v.need || 'strength', v.text, v.ref]);
  return own.concat(base);
}
/** Needs the user told us about (questionnaire) + their chosen challenges */
function userNeeds(){
  const n = new Set(st().needs || []);
  (st().focus || []).forEach(id => CHALLENGE_NEEDS[id] && n.add(CHALLENGE_NEEDS[id]));
  return [...n];
}
/** Free text → needs ("I can't stop drinking and feel alone" → temptation, lonely) */
function needsFromText(txt){
  const t = (txt || '').toLowerCase();
  return Object.entries(NEEDS).filter(([, v]) => v.kw.some(k => t.includes(k))).map(([k]) => k);
}
/** Pick a passage. seed makes it stable per day/reminder; skip avoids repeats on "another one". */
function pickVerse(needs, seed, skipRef){
  const all = passagesFor(faithKey());
  let pool = needs && needs.length ? all.filter(p => needs.includes(p[0])) : all;
  if(!pool.length) pool = all;
  if(skipRef && pool.length > 1) pool = pool.filter(p => p[2] !== skipRef);
  const i = Math.abs(seed == null ? Math.floor(Math.random() * 1e6) : seed) % pool.length;
  const [need, text, ref] = pool[i];
  return { need, text, ref };
}
function dailyVerse(offset){
  const day = Math.floor(Date.now() / 864e5) + (offset || 0);
  return pickVerse(userNeeds(), day);
}
/** Short line for notification bodies */
function verseLine(v){
  const t = v.text.length > 140 ? v.text.slice(0, 137).replace(/\s+\S*$/, '') + '…' : v.text;
  return `“${t}” — ${v.ref}`;
}

/* Free text → Rise challenges, so every answer also comes with practical steps */
const TEXT_TO_CHALLENGE = [
  ['alcohol',['drink','alcohol','beer','wine','vodka','drunk','sober']], ['smoking',['smok','cigar','vap','nicotine']],
  ['drugs',['drug','pill','opioid','cocaine','meth','weed','heroin','high']], ['gambling',['gambl','bet','casino','lottery','slots']],
  ['porn',['porn']], ['gaming',['gaming','video game','fortnite','xbox','playstation']], ['screen',['phone','social media','scroll','tiktok','instagram','screen']],
  ['food',['eat','food','sugar','binge','junk']], ['grief',['grief','griev','died','death','passed away','funeral','loss']], ['bully',['bull']],
  ['stress',['anx','worr','stress','panic','overwhelm','nervous']], ['sleep',['sleep','insomnia','tired','awake']],
  ['lonely',['lonel','alone','isolat','no friends','nobody']], ['mood',['sad','depress','down','hopeless','cry','empty']],
  ['money',['money','debt','bill','rent','broke','job','unemploy']], ['focus',['focus','procrastin','distract','lazy','motivat']],
  ['health',['health','sick','weight','exercise','pain','doctor']],
];
function challengesFromText(txt){
  const t = (txt || '').toLowerCase();
  return TEXT_TO_CHALLENGE.filter(([, kw]) => kw.some(k => t.includes(k))).map(([id]) => id);
}
/* Words that mean someone may be in danger. Rise shows crisis help first. */
const CRISIS_WORDS = ['suicid','kill myself','end my life','end it all','want to die','wanna die','self harm','self-harm','hurt myself','cut myself','no reason to live','better off dead','overdose'];
function soundsLikeCrisis(txt){ const t=(txt||'').toLowerCase(); return CRISIS_WORDS.some(w => t.includes(w)); }
