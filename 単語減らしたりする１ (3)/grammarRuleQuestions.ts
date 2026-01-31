
import { GrammarRuleQuestion } from './types';

export const GRAMMAR_RULE_QUESTIONS: GrammarRuleQuestion[] = [
  // --- 1. 時制 (Tense) [1-25] ---
  {
    id: 1,
    category: "時制",
    question: "「太陽は東から昇る」のような不変の真理を表す時制は？",
    choices: ["現在形", "現在進行形", "未来形", "現在完了形"],
    correct: "現在形",
    explanation: "【例文】The sun rises in the east.\n昨日も明日も変わらない事実や習慣は「現在形」で表します。"
  },
  {
    id: 2,
    category: "時制",
    question: "「駅に着いた時、電車はすでに出発していた」のように、過去のある時点より前の出来事を表す時制は？",
    choices: ["過去完了形", "過去形", "現在完了形", "過去進行形"],
    correct: "過去完了形",
    explanation: "【例文】The train had already left when I arrived.\n過去の時点（着いた）よりも前（出発した）のことを表すには「had + 過去分詞」の過去完了形を使います。"
  },
  {
    id: 3,
    category: "時制",
    question: "「もし明日晴れたら」のように、時や条件を表す副詞節の中で未来のことを言う場合に使う時制は？",
    choices: ["現在形", "未来形", "現在完了形", "過去形"],
    correct: "現在形",
    explanation: "【例文】If it rains tomorrow, I will stay home.\n時・条件の副詞節内では、未来のことでも「現在形」を使います。"
  },
  {
    id: 4,
    category: "時制",
    question: "「財布をなくしてしまった（から今も持っていない）」のように、過去の動作が現在に影響していることを表す時制は？",
    choices: ["現在完了形", "過去形", "過去完了形", "現在進行形"],
    correct: "現在完了形",
    explanation: "【例文】I have lost my wallet.\n過去の事実が現在の状況（ない）につながっている場合は現在完了形を使います。"
  },
  {
    id: 5,
    category: "時制",
    question: "「来週、京都に行きます」のように、個人的な確定した予定を表すのによく使われる形は？",
    choices: ["現在進行形", "現在形", "過去形", "未来完了形"],
    correct: "現在進行形",
    explanation: "【例文】I am visiting Kyoto next week.\n準備が整っているような確定的な未来は、現在進行形（be doing）で表せます。"
  },
  {
    id: 6,
    category: "時制",
    question: "「その時、私はテレビを見ていた」のように、過去のある時点で進行中だった動作を表す時制は？",
    choices: ["過去進行形", "過去形", "過去完了形", "現在完了進行形"],
    correct: "過去進行形",
    explanation: "【例文】I was watching TV at that time.\n過去の特定の時点で動作が継続中だった場合は「was/were + ing」を使います。"
  },
  {
    id: 7,
    category: "時制",
    question: "「彼は2時間ずっと待ち続けている」のように、過去から現在までの動作の継続を強調する時制は？",
    choices: ["現在完了進行形", "現在完了形", "現在進行形", "過去進行形"],
    correct: "現在完了進行形",
    explanation: "【例文】He has been waiting for two hours.\n「ずっと～している」という継続感を出すには「have/has been + ing」を使います。"
  },
  {
    id: 8,
    category: "時制",
    question: "「来年の今頃は、大学生になっているだろう」のように、未来のある時点での完了・結果を表す時制は？",
    choices: ["未来完了形", "未来進行形", "未来形", "現在完了形"],
    correct: "未来完了形",
    explanation: "【例文】I will have become a college student by next year.\n未来の基準点までに完了していることは「will have + 過去分詞」で表します。"
  },
  {
    id: 9,
    category: "時制",
    question: "「知っている(know)」や「好む(like)」などの状態動詞は、原則としてどの形にできない？",
    choices: ["進行形", "完了形", "過去形", "未来形"],
    correct: "進行形",
    explanation: "【例文】I know him. (× I am knowing him.)\n状態動詞はすでに継続的な意味を含んでいるため、進行形にはしません。"
  },
  {
    id: 10,
    category: "時制",
    question: "「（ちょうど）今、雨が降っている」のように、発話の時点で進行中の動作を表す時制は？",
    choices: ["現在進行形", "現在形", "未来進行形", "現在完了形"],
    correct: "現在進行形",
    explanation: "【例文】It is raining now.\n「今まさに～している」というライブ感のある動作は「am/is/are + ing」を使います。"
  },
  {
    id: 11,
    category: "時制",
    question: "「子供の頃、よくその公園で遊んだ」のように、過去の習慣や事実（現在はそうではない）を表すのは？",
    choices: ["過去形", "現在完了形", "過去完了形", "過去進行形"],
    correct: "過去形",
    explanation: "【例文】I played in the park when I was a child.\n現在とは切り離された過去の事実は過去形を使います。"
  },
  {
    id: 12,
    category: "時制",
    question: "「1492年にコロンブスがアメリカ大陸を発見した」のような歴史的事実を述べる時に使う時制は？",
    choices: ["過去形", "現在完了形", "過去完了形", "現在形"],
    correct: "過去形",
    explanation: "【例文】Columbus discovered America in 1492.\n歴史的事実は常に過去形で表します。"
  },
  {
    id: 13,
    category: "時制",
    question: "「来週の日曜日は晴れるでしょう」のように、単なる未来の予測を表す時制は？",
    choices: ["未来形 (will)", "現在進行形", "現在形", "未来完了形"],
    correct: "未来形 (will)",
    explanation: "【例文】It will be sunny next Sunday.\n単純未来やその場の意志は助動詞 will を使います。"
  },
  {
    id: 14,
    category: "時制",
    question: "「（すでに予定があって）来週、歯医者に行くつもりです」のように、計画された未来を表す表現は？",
    choices: ["be going to", "will", "shall", "may"],
    correct: "be going to",
    explanation: "【例文】I am going to see the dentist next week.\n前から決めていた予定や、目前に迫った兆候から予測できる未来には be going to が使われます。"
  },
  {
    id: 15,
    category: "時制",
    question: "「ちょうど今、宿題を終えたところだ」のように、動作の完了を表す時制は？",
    choices: ["現在完了形", "過去形", "現在進行形", "過去完了形"],
    correct: "現在完了形",
    explanation: "【例文】I have just finished my homework.\njust, already, yet などを伴って「完了」を表すのは現在完了形の用法です。"
  },
  {
    id: 16,
    category: "時制",
    question: "「今までにハワイに行ったことがありますか？」と経験を問う現在完了形の疑問文で使われる副詞は？",
    choices: ["ever", "never", "already", "yet"],
    correct: "ever",
    explanation: "【例文】Have you ever been to Hawaii?\n現在完了形の疑問文で「今までに」という経験を強調するには ever を使います。"
  },
  {
    id: 17,
    category: "時制",
    question: "「明日の今頃は、テニスをしているだろう」のように、未来のある時点で進行中の動作を表す時制は？",
    choices: ["未来進行形", "未来完了形", "未来形", "現在進行形"],
    correct: "未来進行形",
    explanation: "【例文】I will be playing tennis at this time tomorrow.\n未来の特定の瞬間に「～している最中だろう」という場合は「will be + ing」を使います。"
  },
  {
    id: 18,
    category: "時制",
    question: "「父が帰ってきた時、私は2時間ずっと勉強していた」のように、過去のある時点までの継続を表す時制は？",
    choices: ["過去完了進行形", "過去完了形", "過去進行形", "現在完了進行形"],
    correct: "過去完了進行形",
    explanation: "【例文】I had been studying for two hours when my father came home.\n過去の基準点（父が帰った時）まで動作が継続していたことを表すには「had been + ing」を使います。"
  },
  {
    id: 19,
    category: "時制",
    question: "「いつ～しましたか？」と過去の特定の時を尋ねる疑問文で、現在完了形は使える？",
    choices: ["使えない", "使える", "場合による", "どちらでもよい"],
    correct: "使えない",
    explanation: "【解説】When did you...? と聞くのが正解です。When は特定の過去の点を聞く言葉なので、現在とつながる現在完了形とは一緒に使えません。"
  },
  {
    id: 20,
    category: "時制",
    question: "「まさに今～しようとしている」という、直近の未来を表す be about to の後ろに来る形は？",
    choices: ["動詞の原形", "動名詞 (ing)", "過去分詞", "形容詞"],
    correct: "動詞の原形",
    explanation: "【例文】The bus is about to leave.\nbe about to do で「まさに～しようとしている」という、すぐ先の出来事を表します。"
  },
  {
    id: 21,
    category: "時制",
    question: "「（今まで）一度も～したことがない」と経験を強く否定する現在完了形で使われる副詞は？",
    choices: ["never", "ever", "before", "once"],
    correct: "never",
    explanation: "【例文】I have never seen such a beautiful flower.\nnever は not ... ever の短縮された形で、強い否定の経験を表します。"
  },
  {
    id: 22,
    category: "時制",
    question: "「家を出るやいなや雨が降り出した」を No sooner ... than で表す際、前半（家を出た）の時制は？",
    choices: ["過去完了形", "過去形", "現在完了形", "過去進行形"],
    correct: "過去完了形",
    explanation: "【例文】No sooner had I left home than it began to rain.\n「～するやいなや」の構文では、先に起きた事（家を出た）を過去完了で表し、倒置（had I left）が起きます。"
  },
  {
    id: 23,
    category: "時制",
    question: "「来年でここに10年住んでいることになる」のように、未来のある時点までの継続を表す時制は？",
    choices: ["未来完了形", "未来形", "現在完了形", "未来進行形"],
    correct: "未来完了形",
    explanation: "【例文】I will have lived here for ten years next year.\n未来の特定の時点（来年）を基準に、そこまでの動作の完了・継続・経験を表すのが未来完了形です。"
  },
  {
    id: 24,
    category: "時制",
    question: "「ずっと～している」という現在完了進行形（have been doing）にできない動詞は？",
    choices: ["know", "study", "wait", "play"],
    correct: "know",
    explanation: "【例文】I have known him for years. (× I have been knowing...)\n状態動詞（know, likeなど）は進行形にできないため、継続であっても完了進行形は使いません。"
  },
  {
    id: 25,
    category: "時制",
    question: "「（以前はそうだったが今は違う）～という状態だった」を表す used to と似た意味だが、状態には使えないのは？",
    choices: ["would", "should", "might", "could"],
    correct: "would",
    explanation: "【例文】I would often go fishing. (動作)\nwould (often) は過去の規則的な「動作」には使えますが、「以前は～という状態(be)だった」には使えません。状態には used to を使います。"
  },

  // --- 2. 助動詞 (Auxiliary) [26-50] ---
  {
    id: 26,
    category: "助動詞",
    question: "「彼は疲れているに違いない」のように、強い確信を表す助動詞は？",
    choices: ["must", "should", "may", "can"],
    correct: "must",
    explanation: "【例文】He must be tired.\nmustには義務の他に「～に違いない」という強い推量の意味があります。"
  },
  {
    id: 27,
    category: "助動詞",
    question: "「もっと野菜を食べるべきだ」のように、忠告や義務を表すのによく使われる助動詞は？",
    choices: ["should", "may", "will", "could"],
    correct: "should",
    explanation: "【例文】You should eat more vegetables.\nshouldは「～したほうがよい」「～すべきだ」というアドバイスを表します。"
  },
  {
    id: 28,
    category: "助動詞",
    question: "「鍵を落としたかもしれない」のように、過去の推量を表す形は？",
    choices: ["may have + 過去分詞", "may + 原形", "should have + 過去分詞", "must + 原形"],
    correct: "may have + 過去分詞",
    explanation: "【例文】I may have lost my key.\n助動詞 + have + 過去分詞で、過去のことに対する推量（～だったかもしれない）を表します。"
  },
  {
    id: 29,
    category: "助動詞",
    question: "「彼が嘘をついたに違いない」のように、過去のことへの強い確信を表す形は？",
    choices: ["must have + 過去分詞", "should have + 過去分詞", "cannot have + 過去分詞", "will have + 過去分詞"],
    correct: "must have + 過去分詞",
    explanation: "【例文】He must have told a lie.\n「must have + 過去分詞」で「～したに違いない」となります。"
  },
  {
    id: 30,
    category: "助動詞",
    question: "「昔はよくこの川で泳いだものだ（今はしていない）」という過去の習慣を表す表現は？",
    choices: ["used to", "would", "had better", "ought to"],
    correct: "used to",
    explanation: "【例文】I used to swim in this river.\nused to は現在とは対比された過去の状態や習慣を表します。"
  },
  {
    id: 31,
    category: "助動詞",
    question: "「そんなことがあり得るはずがない」のように、強い否定の推量を表す助動詞は？",
    choices: ["cannot", "must not", "may not", "need not"],
    correct: "cannot",
    explanation: "【例文】That cannot be true.\ncannot（can't）は「～のはずがない」という可能性の否定も表します。"
  },
  {
    id: 32,
    category: "助動詞",
    question: "「（あの時）もっと勉強しておくべきだった」と過去への後悔を表す形は？",
    choices: ["should have + 過去分詞", "must have + 過去分詞", "could have + 過去分詞", "may have + 過去分詞"],
    correct: "should have + 過去分詞",
    explanation: "【例文】I should have studied harder.\nshould have p.p. は「～すべきだったのに（しなかった）」という後悔を表します。"
  },
  {
    id: 33,
    category: "助動詞",
    question: "「（状況からして）～したほうがよい」「～しなさい」と強い忠告や警告を表す表現は？",
    choices: ["had better", "would rather", "may as well", "used to"],
    correct: "had better",
    explanation: "【例文】You had better go now.\nhad better は「そうしないと悪い結果になる」という切迫感を含みます。"
  },
  {
    id: 34,
    category: "助動詞",
    question: "「（昔は）よく週末に釣りに行ったものだ」のように、過去の不規則な習慣を表す助動詞は？",
    choices: ["would", "used to", "should", "could"],
    correct: "would",
    explanation: "【例文】I would often go fishing on weekends.\nwould often は過去の習慣的動作を表します。"
  },
  {
    id: 35,
    category: "助動詞",
    question: "「～する必要はない」と言いたい時、don't have to と同じ意味で使える助動詞は？",
    choices: ["need not", "must not", "cannot", "may not"],
    correct: "need not",
    explanation: "【例文】You need not worry.\nneed は否定文では助動詞（need not）として使うことができます。"
  },
  {
    id: 36,
    category: "助動詞",
    question: "「（いっそのこと）～したほうがましだ」という控えめな提案を表す表現は？",
    choices: ["may as well", "had better", "must", "ought to"],
    correct: "may as well",
    explanation: "【例文】You may as well start now.\nmay as well は消極的な肯定を表します。"
  },
  {
    id: 37,
    category: "助動詞",
    question: "「（どうぞ）～してくださいませんか？」と丁寧に依頼する時に使う助動詞は？",
    choices: ["Would / Could", "Must / Should", "May / Shall", "Need / Dare"],
    correct: "Would / Could",
    explanation: "【例文】Could you open the window?\n過去形のCouldやWouldを使うと丁寧な響きになります。"
  },
  {
    id: 38,
    category: "助動詞",
    question: "「（私が）～しましょうか？」と相手に申し出る時に使う表現は？",
    choices: ["Shall I ...?", "Will I ...?", "Do I ...?", "Must I ...?"],
    correct: "Shall I ...?",
    explanation: "【例文】Shall I carry your bag?\nShall I ...? は申し出、Shall we ...? は勧誘を表します。"
  },
  {
    id: 39,
    category: "助動詞",
    question: "「～してはいけない」という禁止を表す助動詞は？",
    choices: ["must not", "need not", "don't have to", "might not"],
    correct: "must not",
    explanation: "【例文】You must not smoke here.\nmust not は「禁止」を表します。"
  },
  {
    id: 40,
    category: "助動詞",
    question: "「～する必要はない（しなくてもよい）」という不必要を表す表現は？",
    choices: ["don't have to", "must not", "should not", "cannot"],
    correct: "don't have to",
    explanation: "【例文】You don't have to hurry.\nmustの否定形ですが、意味は「禁止」ではなく「不必要」になります。"
  },
  {
    id: 41,
    category: "助動詞",
    question: "「～だったはずだ」という過去の推量を表す should have + 過去分詞 と同じ意味の助動詞のセットは？",
    choices: ["ought to have + 過去分詞", "must have + 過去分詞", "might have + 過去分詞", "need to have + 過去分詞"],
    correct: "ought to have + 過去分詞",
    explanation: "【例文】He ought to have arrived by now.\nshould have p.p. は「～したはずだ」という推量や「～すべきだったのに」という後悔を表し、ought to で書き換え可能です。"
  },
  {
    id: 42,
    category: "助動詞",
    question: "「～する勇気がある」という意味の助動詞は？",
    choices: ["dare", "need", "used", "must"],
    correct: "dare",
    explanation: "【例文】How dare you say that!\ndare は「あえて～する」という意味の助動詞（または一般動詞）として使われます。"
  },
  {
    id: 43,
    category: "助動詞",
    question: "「あえて～しない」と言いたい時の、助動詞としての dare の否定形は？",
    choices: ["dare not", "don't dare", "not dare", "dare to not"],
    correct: "dare not",
    explanation: "【例文】I dare not ask him.\n助動詞としての dare は can などと同様に直後に not を置きます。"
  },
  {
    id: 44,
    category: "助動詞",
    question: "「以前はここに大きな木があった」のように、過去の「状態」を表すのに使えないのは？",
    choices: ["would", "used to", "両方使える", "どちらも使えない"],
    correct: "would",
    explanation: "【例文】There used to be a big tree here.\nwould は過去の不規則な「動作」には使えますが、「状態（be動詞など）」には使えません。used to は両方に使えます。"
  },
  {
    id: 45,
    category: "助動詞",
    question: "「～したいものだ」と丁寧な願望を表す would like to の to の後ろに来る形は？",
    choices: ["動詞の原形", "動名詞 (ing)", "過去分詞", "名詞"],
    correct: "動詞の原形",
    explanation: "【例文】I would like to see him.\nwould like to は「～したい」の丁寧な表現で、to不定詞なので後ろは原形です。"
  },
  {
    id: 46,
    category: "助動詞",
    question: "「～するよりはむしろ...したい」を表す would rather の後ろに来る形は？",
    choices: ["動詞の原形", "to + 原形", "動名詞 (ing)", "過去分詞"],
    correct: "動詞の原形",
    explanation: "【例文】I would rather stay home.\nwould rather は助動詞的な扱いのため、直後に動詞の原形を置きます。"
  },
  {
    id: 47,
    category: "助動詞",
    question: "「～するのももっともだ（当然だ）」を表す慣用表現は？",
    choices: ["may well", "may as well", "might as well", "must well"],
    correct: "may well",
    explanation: "【例文】He may well be angry.\nmay well は「～するのも十分うなずける」＝「～なのももっともだ」という意味になります。"
  },
  {
    id: 48,
    category: "助動詞",
    question: "「どうして～なの？（そんなはずがない）」と意外な気持ちを表す時に使われる助動詞は？",
    choices: ["should", "must", "can", "may"],
    correct: "should",
    explanation: "【例文】Why should I help him?\n感情的な判断や意外性を表す that節や疑問文では should がよく使われます。"
  },
  {
    id: 49,
    category: "助動詞",
    question: "「～しさえすればよい」を表す have only to do と同じ意味の表現は？",
    choices: ["All you have to do is do", "You should only do", "You must only do", "Only you have to do"],
    correct: "All you have to do is do",
    explanation: "【例文】You have only to wait. = All you have to do is wait.\n「あなたがすべきことは～だけだ」という構文です。"
  },
  {
    id: 50,
    category: "助動詞",
    question: "「ドアがどうしても開かなかった」のように、過去の強い拒絶（意志の否定）を表す助動詞は？",
    choices: ["would not", "should not", "could not", "must not"],
    correct: "would not",
    explanation: "【例文】The door would not open.\nwill には「意志」の意味があり、その過去否定形の would not は「どうしても～しようとしなかった」という拒絶を表せます。"
  },

  // --- 3. 動名詞 (Gerund) [51-75] ---
  {
    id: 51,
    category: "動名詞",
    question: "前置詞（in, at, for, ofなど）の直後に動詞を置く場合、どのような形にする？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】Thank you for coming.\n前置詞の目的語になれるのは名詞の働きをする語句だけなので、動詞は動名詞（ing）にします。"
  },
  {
    id: 52,
    category: "動名詞",
    question: "「テニスをするのを楽しむ」のように、目的語に動名詞しかとれない動詞は？",
    choices: ["enjoy", "want", "hope", "decide"],
    correct: "enjoy",
    explanation: "【例文】I enjoy playing tennis.\nenjoy, finish, stop, avoid などは動名詞のみを目的語にとります。"
  },
  {
    id: 53,
    category: "動名詞",
    question: "「宿題を終える」のように、finishの目的語になる形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】I finished doing my homework.\nfinish も動名詞のみをとる代表的な動詞です。"
  },
  {
    id: 54,
    category: "動名詞",
    question: "「タバコを吸うのをやめる」と言いたい時、stopの後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】He stopped smoking.\nstop ～ingは「～することをやめる（中断）」です。"
  },
  {
    id: 55,
    category: "動名詞",
    question: "「～を楽しみにする (look forward to)」の to の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】I look forward to seeing you.\nこの to は前置詞なので、後ろには動名詞が来ます。"
  },
  {
    id: 56,
    category: "動名詞",
    question: "「～するのを気にする」という意味の mind の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】Would you mind opening the window?\nmind も「mind doing」の形をとります。"
  },
  {
    id: 57,
    category: "動名詞",
    question: "「～するのをあきらめる (give up)」の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】He gave up smoking.\n前置詞を含む熟語（句動詞）の後ろは動名詞が来ます。"
  },
  {
    id: 58,
    category: "動名詞",
    question: "「～するのを避ける (avoid)」の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】You should avoid eating too much.\navoid は動名詞のみを目的語にとる動詞です。"
  },
  {
    id: 59,
    category: "動名詞",
    question: "「～することに慣れている (be used to)」の to の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】I am used to getting up early.\nbe used to の to は前置詞なので ing が続きます。"
  },
  {
    id: 60,
    category: "動名詞",
    question: "「～する価値がある (be worth)」の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】This book is worth reading.\nworth reading で「読む価値がある」となります。"
  },
  {
    id: 61,
    category: "動名詞",
    question: "「～したい気がする (feel like)」の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】I feel like eating ramen.\nlike は前置詞として働いているため、動名詞が来ます。"
  },
  {
    id: 62,
    category: "動名詞",
    question: "「～してはどうですか？ (How about ...?)」の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】How about going to the movies?\nabout は前置詞なので、後ろは ing形になります。"
  },
  {
    id: 63,
    category: "動名詞",
    question: "「Aが～するのを妨げる (prevent A from ...)」の from の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】The rain prevented us from going out.\nprevent などの妨害動詞は from + ing の形をとります。"
  },
  {
    id: 64,
    category: "動名詞",
    question: "「（過去に）～したことを覚えている (remember)」と言いたい時、後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】I remember seeing him before.\nremember doing は「～したことを覚えている」です。"
  },
  {
    id: 65,
    category: "動名詞",
    question: "「～することはできない (There is no ...)」の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】There is no telling what will happen.\n「～することは不可能だ」という慣用表現です。"
  },
  {
    id: 66,
    category: "動名詞",
    question: "「～するとすぐに」を表す on + 動名詞と同じ意味の接続詞は？",
    choices: ["As soon as", "While", "Because", "Until"],
    correct: "As soon as",
    explanation: "【例文】On arriving at the station, I called him. = As soon as I arrived...\non doing は「～するとすぐに」を表す慣用句です。"
  },
  {
    id: 67,
    category: "動名詞",
    question: "「～している最中に（～する際に）」を表す慣用表現は？",
    choices: ["in doing", "on doing", "by doing", "with doing"],
    correct: "in doing",
    explanation: "【例文】In speaking English, pronunciation is important.\nin doing は「～している間に、～する際には」という意味になります。"
  },
  {
    id: 68,
    category: "動名詞",
    question: "「～せずにはいられない」を動名詞を使って表すと？",
    choices: ["cannot help doing", "cannot but do", "cannot help to do", "could not help but do"],
    correct: "cannot help doing",
    explanation: "【例文】I cannot help laughing.\ncannot help doing で「～するのを避けることができない＝つい～してしまう」となります。"
  },
  {
    id: 69,
    category: "動名詞",
    question: "「～しても無駄だ」を表す It is no use ... の後ろに来る形は？",
    choices: ["doing", "to do", "done", "do"],
    correct: "doing",
    explanation: "【例文】It is no use crying over spilt milk.\nIt is no use doing で「～しても無駄だ」という決まり文句です。"
  },
  {
    id: 70,
    category: "動名詞",
    question: "「～することに反対する」を表す object to の to の後ろに来る形は？",
    choices: ["doing", "to do", "do", "done"],
    correct: "doing",
    explanation: "【例文】I object to being treated like a child.\nobject to の to は前置詞なので、動詞を置く場合は動名詞にします。"
  },
  {
    id: 71,
    category: "動名詞",
    question: "「～するのに苦労する」を表す have difficulty ... の後ろに来る形は？",
    choices: ["(in) doing", "to do", "done", "on doing"],
    correct: "(in) doing",
    explanation: "【例文】I had difficulty (in) finding the house.\nhave difficulty (in) doing で「～するのに苦労する」となります。"
  },
  {
    id: 72,
    category: "動名詞",
    question: "「～するのはいかがですか？」と提案する、What do you say to ...? の to の後ろに来る形は？",
    choices: ["doing", "to do", "do", "done"],
    correct: "doing",
    explanation: "【例文】What do you say to going for a walk?\nこの to も前置詞なので、動名詞が続きます。"
  },
  {
    id: 73,
    category: "動名詞",
    question: "「自分で～したもの」を表す of one's own ... の後ろに来る形は？",
    choices: ["doing", "to do", "done", "do"],
    correct: "doing",
    explanation: "【例文】This is a picture of my own painting.\nof one's own doing で「自分自身で～した（もの）」となります。"
  },
  {
    id: 74,
    category: "動名詞",
    question: "「言うまでもなく」を表す It goes without ... に続く言葉は？",
    choices: ["saying that", "say that", "to say that", "said that"],
    correct: "saying that",
    explanation: "【例文】It goes without saying that health is important.\nIt goes without saying that... で「～は言うまでもない」という熟語です。"
  },
  {
    id: 75,
    category: "動名詞",
    question: "「この家は修理される必要がある」と言う時、need repairing と書き換えられる不定詞の形は？",
    choices: ["need to be repaired", "need to repair", "need repaired", "need repair"],
    correct: "need to be repaired",
    explanation: "【解説】need doing は「～される必要がある」という受動の意味を含みます。不定詞で言うなら need to be done となります。"
  },

  // --- 4. 不定詞 (Infinitive) [76-100] ---
  {
    id: 76,
    category: "不定詞",
    question: "「海外に行きたい」のように、これから先の願望を表す want の目的語になる形は？",
    choices: ["不定詞 (to+原形)", "動名詞 (ing)", "原形", "過去分詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】I want to go abroad.\n未来志向の動詞は目的語に不定詞（to do）をとります。"
  },
  {
    id: 77,
    category: "不定詞",
    question: "「勉強するために図書館へ行った」のように、目的を表す用法は？",
    choices: ["不定詞の副詞的用法", "動名詞", "現在分詞", "関係代名詞"],
    correct: "不定詞の副詞的用法",
    explanation: "【例文】I went to the library to study English.\n「to + 原形」で「～するために」という目的を表せます。"
  },
  {
    id: 78,
    category: "不定詞",
    question: "「会えて嬉しい」のように、感情の原因を表す形は？",
    choices: ["不定詞 (to+原形)", "動名詞 (ing)", "原形", "関係副詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】I am glad to see you.\n感情を表す形容詞の後ろに不定詞を置くと原因を説明できます。"
  },
  {
    id: 79,
    category: "不定詞",
    question: "「英語を話すことは簡単だ」で、仮主語Itを受けて真の主語となる形は？",
    choices: ["不定詞 (to+原形)", "原形", "過去分詞", "現在分詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】It is easy to speak English.\nIt is... to do 構文です。"
  },
  {
    id: 80,
    category: "不定詞",
    question: "「留学することに決めた」のように、decideの目的語になる形は？",
    choices: ["不定詞 (to+原形)", "動名詞 (ing)", "原形", "現在分詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】I decided to study abroad.\ndecide（決心する）は未来のことなので不定詞をとります。"
  },
  {
    id: 81,
    category: "不定詞",
    question: "「～すると約束する (promise)」の後ろに来る形は？",
    choices: ["不定詞 (to+原形)", "動名詞 (ing)", "原形", "過去分詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】He promised to help me.\npromise も未来志向の動詞なので不定詞をとります。"
  },
  {
    id: 82,
    category: "不定詞",
    question: "「～するのを断る (refuse)」の後ろに来る形は？",
    choices: ["不定詞 (to+原形)", "動名詞 (ing)", "原形", "過去分詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】She refused to answer.\nrefuse は不定詞を目的語にとる動詞です。"
  },
  {
    id: 83,
    category: "不定詞",
    question: "「あまりに～すぎて...できない (too ... to)」の to の後ろに来る形は？",
    choices: ["動詞の原形", "動名詞 (ing)", "過去分詞", "形容詞"],
    correct: "動詞の原形",
    explanation: "【例文】I am too tired to walk.\ntoo ... to 構文の to は不定詞なので原形が続きます。"
  },
  {
    id: 84,
    category: "不定詞",
    question: "「～するのに十分...だ (enough to)」の to の後ろに来る形は？",
    choices: ["動詞の原形", "動名詞 (ing)", "過去分詞", "形容詞"],
    correct: "動詞の原形",
    explanation: "【例文】He is rich enough to buy the car.\nenough to do で「～できるほど十分...」となります。"
  },
  {
    id: 85,
    category: "不定詞",
    question: "「何か飲むもの (something to drink)」のように、名詞を修飾する用法は？",
    choices: ["不定詞の形容詞的用法", "不定詞の副詞的用法", "不定詞の名詞的用法", "動名詞"],
    correct: "不定詞の形容詞的用法",
    explanation: "【例文】I want something to drink.\n「～するための」と名詞を説明します。"
  },
  {
    id: 86,
    category: "不定詞",
    question: "「どうやって～するか (how to ...)」のように、疑問詞の後ろに来る形は？",
    choices: ["不定詞 (to+原形)", "動名詞 (ing)", "原形", "過去分詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】I don't know how to swim.\n疑問詞 + to do で「～すべきか」「～する方法」を表します。"
  },
  {
    id: 87,
    category: "不定詞",
    question: "「Oに～するように言う (tell O to ...)」の形をとる動詞 tell の後ろの構造は？",
    choices: ["tell + O + to do", "tell + O + doing", "tell + to do", "tell + doing"],
    correct: "tell + O + to do",
    explanation: "【例文】I told him to study hard.\ntell, ask, want などは O + to do の形をとります。"
  },
  {
    id: 88,
    category: "不定詞",
    question: "「Oに～するように頼む (ask O ...)」の形をとる動詞 ask の後ろの構造は？",
    choices: ["ask + O + to do", "ask + O + doing", "ask + to do", "ask + doing"],
    correct: "ask + O + to do",
    explanation: "【例文】She asked me to open the door.\nask も「人に～するよう頼む」という意味で ask O to do です。"
  },
  {
    id: 89,
    category: "不定詞",
    question: "「～のようだ (seem to)」の後ろに来る形は？",
    choices: ["動詞の原形", "動名詞 (ing)", "過去分詞", "形容詞"],
    correct: "動詞の原形",
    explanation: "【例文】He seems to be busy.\nseem to do で「～するようだ（推量）」を表します。"
  },
  {
    id: 90,
    category: "不定詞",
    question: "「Oに（無理やり）～させる (make O ...)」という使役動詞の後ろに来る形は？",
    choices: ["原形不定詞 (toなし)", "to不定詞", "現在分詞", "過去分詞"],
    correct: "原形不定詞 (toなし)",
    explanation: "【例文】He made me cry.\n使役動詞は「原形不定詞」を補語にとります。"
  },
  {
    id: 91,
    category: "不定詞",
    question: "「実を言うと」を表す独立不定詞は？",
    choices: ["To tell the truth", "To say the truth", "Truth to tell", "Speaking the truth"],
    correct: "To tell the truth",
    explanation: "【例文】To tell the truth, I forgot my homework.\n文全体を修飾する決まり文句です。"
  },
  {
    id: 92,
    category: "不定詞",
    question: "「言うまでもなく」を表す独立不定詞は？",
    choices: ["Needless to say", "Saying needless", "Not to say", "Needless saying"],
    correct: "Needless to say",
    explanation: "【例文】Needless to say, he is right.\n「～は言うまでもない」という意味の慣用句です。"
  },
  {
    id: 93,
    category: "不定詞",
    question: "「いわば、例えて言えば」を表す独立不定詞は？",
    choices: ["so to speak", "as to speak", "like to speak", "so to say"],
    correct: "so to speak",
    explanation: "【例文】He is, so to speak, a walking dictionary.\n比喩を使う際に添えられる表現です。"
  },
  {
    id: 94,
    category: "不定詞",
    question: "「さらに悪いことには」を表す独立不定詞は？",
    choices: ["to make matters worse", "to make worse matters", "making matters worse", "to be worse"],
    correct: "to make matters worse",
    explanation: "【例文】To make matters worse, it started to rain.\n不幸なことが重なった時に使われます。"
  },
  {
    id: 95,
    category: "不定詞",
    question: "「～するために」という目的を強調する不定詞の形は？",
    choices: ["so as to do", "so that to do", "as to do", "so to do"],
    correct: "so as to do",
    explanation: "【例文】I got up early so as to catch the train.\n単なる to do よりも目的の意味（～するために）が明確になります。"
  },
  {
    id: 96,
    category: "不定詞",
    question: "「～しないように」という否定の目的を表す不定詞の形は？",
    choices: ["so as not to do", "not to so as do", "so not as to do", "as not to do"],
    correct: "so as not to do",
    explanation: "【例文】I stayed quiet so as not to wake the baby.\nnot の位置は不定詞（to do）の直前です。"
  },
  {
    id: 97,
    category: "不定詞",
    question: "「～しさえすればよい」を表す All you have to do is ... の後ろに来る、toが省略されやすい形は？",
    choices: ["(to) do", "doing", "done", "did"],
    correct: "(to) do",
    explanation: "【例文】All you have to do is (to) wait.\nこの構文では補語の to が省略されて、いきなり動詞の原形が来ることが多いです。"
  },
  {
    id: 98,
    category: "不定詞",
    question: "「この本は読むのが難しい」というタフ構文(Tough)で、正しい語順は？",
    choices: ["This book is difficult to read.", "It is difficult this book to read.", "This book to read is difficult.", "Difficult this book is to read."],
    correct: "This book is difficult to read.",
    explanation: "【解説】主語（This book）が不定詞（read）の目的語の関係になっている構文です。"
  },
  {
    id: 99,
    category: "不定詞",
    question: "「（過去の時点から見て）～したようだ」という完了不定詞の形は？",
    choices: ["seem to have done", "seem to doing", "seem to be done", "seem to had done"],
    correct: "seem to have done",
    explanation: "【例文】He seems to have been ill. (彼は以前、病気だったようだ)\n述語動詞の時制よりも前のことを表すには to have + 過去分詞 を使います。"
  },
  {
    id: 100,
    category: "不定詞",
    question: "「なんとかして～する」という意味の manage の後ろに来る形は？",
    choices: ["to do", "doing", "done", "do"],
    correct: "to do",
    explanation: "【例文】I managed to catch the train.\nmanage は不定詞のみを目的語にとる動詞です。"
  },

  // --- 5. 分詞 (Participle) [101-125] ---
  {
    id: 101,
    category: "分詞",
    question: "「眠っている赤ちゃん」のように、「～している（能動）」の意味で名詞を修飾する形は？",
    choices: ["現在分詞 (ing)", "過去分詞", "不定詞", "原形"],
    correct: "現在分詞 (ing)",
    explanation: "【例文】a sleeping baby\n能動の意味を名詞に加える場合は現在分詞（ing）を使います。"
  },
  {
    id: 102,
    category: "分詞",
    question: "「割れた窓」のように、「～された（受動）・完了した」の意味で名詞を修飾する形は？",
    choices: ["過去分詞", "現在分詞 (ing)", "不定詞", "原形"],
    correct: "過去分詞",
    explanation: "【例文】a broken window\n受動や完了の意味を加える場合は過去分詞を使います。"
  },
  {
    id: 103,
    category: "分詞",
    question: "「私はその知らせに驚いた」と言う時、感情を表す動詞（surprise）をどう変える？",
    choices: ["過去分詞 (surprised)", "現在分詞 (surprising)", "原形 (surprise)", "三人称単数 (surprises)"],
    correct: "過去分詞 (surprised)",
    explanation: "【例文】I was surprised at the news.\n「人が驚く」と言う場合は受動態（be surprised）の形にします。"
  },
  {
    id: 104,
    category: "分詞",
    question: "「腕を組んで座っていた」のように、付帯状況を表す with O C のCに入る形は？",
    choices: ["過去分詞 (folded)", "原形 (fold)", "不定詞 (to fold)", "現在形 (folds)"],
    correct: "過去分詞 (folded)",
    explanation: "【例文】He sat with his arms folded.\n腕は「組まれる」ものなので過去分詞を使います。"
  },
  {
    id: 105,
    category: "分詞",
    question: "接続詞を使わずに「通りを歩いている時、私は彼に会った」と表現する「分詞構文」の文頭は？",
    choices: ["現在分詞 (Walking)", "過去分詞 (Walked)", "不定詞 (To walk)", "原形 (Walk)"],
    correct: "現在分詞 (Walking)",
    explanation: "【例文】Walking along the street, I met him.\n主語が能動的に「歩いている」ので現在分詞で始めます。"
  },
  {
    id: 106,
    category: "分詞",
    question: "「その映画は退屈だった」と言う時、感情動詞 bore をどう変える？",
    choices: ["現在分詞 (boring)", "過去分詞 (bored)", "原形 (bore)", "副詞 (boringly)"],
    correct: "現在分詞 (boring)",
    explanation: "【例文】The movie was boring.\n主語が「物」で人を退屈させる側なので現在分詞を使います。"
  },
  {
    id: 107,
    category: "分詞",
    question: "「わくわくするような試合」と言う時、excite をどう変える？",
    choices: ["現在分詞 (exciting)", "過去分詞 (excited)", "原形 (excite)", "名詞 (excitement)"],
    correct: "現在分詞 (exciting)",
    explanation: "【例文】an exciting game\n試合が人を興奮させるので現在分詞を使います。"
  },
  {
    id: 108,
    category: "分詞",
    question: "「空から見ると、島は～に見える」のように、受動の意味を表す分詞構文の文頭は？",
    choices: ["過去分詞 (Seen)", "現在分詞 (Seeing)", "不定詞 (To see)", "原形 (See)"],
    correct: "過去分詞 (Seen)",
    explanation: "【例文】Seen from the sky, ...\n主語（島）は「見られる」側なので過去分詞を使います。"
  },
  {
    id: 109,
    category: "分詞",
    question: "「宿題を終えたので、遊びに行った」のように、完了（～したあとで）を表す分詞構文は？",
    choices: ["Having + 過去分詞", "Being + 過去分詞", "現在分詞", "To have + 過去分詞"],
    correct: "Having + 過去分詞",
    explanation: "【例文】Having finished my homework, I went out.\n主節より前の時間を表す場合、Having p.p. を使います。"
  },
  {
    id: 110,
    category: "分詞",
    question: "「何をすべきか分からなくて」のように、否定（～ないので）を表す分詞構文は？",
    choices: ["Not + 現在分詞", "No + 現在分詞", "Never + 過去分詞", "Without + 現在分詞"],
    correct: "Not + 現在分詞",
    explanation: "【例文】Not knowing what to do, ...\n分詞構文の否定は分詞の直前に Not を置きます。"
  },
  {
    id: 111,
    category: "分詞",
    question: "「Oを（ずっと）～させておく (keep O ...)」の ... に入る形（能動）は？",
    choices: ["現在分詞 (ing)", "原形", "不定詞 (to do)", "過去分詞"],
    correct: "現在分詞 (ing)",
    explanation: "【例文】I kept him waiting.\n「～している状態」を保つので現在分詞を使います。"
  },
  {
    id: 112,
    category: "分詞",
    question: "「Oを～されたままにしておく (leave O ...)」の ... に入る形（受動）は？",
    choices: ["過去分詞", "現在分詞 (ing)", "原形", "不定詞 (to do)"],
    correct: "過去分詞",
    explanation: "【例文】Don't leave the door unlocked.\nドアは「鍵をかけられない」状態なので過去分詞を使います。"
  },
  {
    id: 113,
    category: "分詞",
    question: "「Oが～しているのを見る (see O ...)」の ... に入る形は？",
    choices: ["現在分詞 (ing)", "to不定詞", "過去分詞", "形容詞"],
    correct: "現在分詞 (ing)",
    explanation: "【例文】I saw him running.\n知覚動詞は O + ing（または原形）をとります。"
  },
  {
    id: 114,
    category: "分詞",
    question: "「Oが～されるのを聞く (hear O ...)」の ... に入る形は？",
    choices: ["過去分詞", "現在分詞 (ing)", "原形", "to不定詞"],
    correct: "過去分詞",
    explanation: "【例文】I heard my name called.\n名前は「呼ばれる」ものなので過去分詞が入ります。"
  },
  {
    id: 115,
    category: "分詞",
    question: "「英語で自分の意思を伝える」という熟語 make oneself ... に入る形は？",
    choices: ["understood", "understand", "understanding", "to understand"],
    correct: "understood",
    explanation: "【例文】make myself understood\n「自分自身を理解された状態にする」という意味で過去分詞を使います。"
  },
  {
    id: 116,
    category: "分詞",
    question: "「厳密に言えば」を表す独立分詞構文は？",
    choices: ["Strictly speaking", "Roughly speaking", "Generally speaking", "Frankly speaking"],
    correct: "Strictly speaking",
    explanation: "【例文】Strictly speaking, he is incorrect.\n慣用的な分詞構文の一つです。"
  },
  {
    id: 117,
    category: "分詞",
    question: "「～から判断すると」を表す独立分詞構文は？",
    choices: ["Judging from", "Considering", "Judging for", "Looking from"],
    correct: "Judging from",
    explanation: "【例文】Judging from his look, he is angry.\n判断の根拠を示す際に使われます。"
  },
  {
    id: 118,
    category: "分詞",
    question: "「～を考慮すると」を表す独立分詞構文は？",
    choices: ["Considering", "Taking", "Depending", "Thinking"],
    correct: "Considering",
    explanation: "【例文】Considering his age, he is active.\n前置詞的に使われる分詞です。"
  },
  {
    id: 119,
    category: "分詞",
    question: "「一般的に言えば」を表す独立分詞構文は？",
    choices: ["Generally speaking", "Normally speaking", "Usually speaking", "Mainly speaking"],
    correct: "Generally speaking",
    explanation: "【例文】Generally speaking, Japanese food is healthy.\n一般論を述べる際に使われます。"
  },
  {
    id: 120,
    category: "分詞",
    explanation: "【例文】All things considered, it was a success.\n主語が残った形の独立分詞構文です。",
    question: "「すべての点を考慮すると」を表す独立分詞構文の正しい形は？",
    choices: ["All things considered", "Considering all things", "All things considering", "Considered all things"],
    correct: "All things considered"
  },
  {
    id: 121,
    category: "分詞",
    question: "「～しながら（付帯状況）」を表す分詞構文で、正しい語順は？",
    choices: ["Walking and talking", "Walking, he talked", "Talk walking", "Walking talked"],
    correct: "Walking, he talked",
    explanation: "【例文】Walking along the street, he talked on the phone.\n同時に起きている動作を分詞でつなぎます。"
  },
  {
    id: 122,
    category: "分詞",
    question: "「主語が異なる独立分詞構文」で、天候（It）を主語に残した正しい形は？",
    choices: ["It being rainy", "Being rainy", "It been rainy", "Being rainy it"],
    correct: "It being rainy",
    explanation: "【例文】It being rainy, we stayed home.\n主語が異なる場合は分詞の前に主語を残します。"
  },
  {
    id: 123,
    category: "分詞",
    question: "「～している最中で忙しい」を表す be busy ... の後ろに来る形は？",
    choices: ["doing", "to do", "done", "do"],
    correct: "doing",
    explanation: "【例文】I am busy preparing for the exam.\nbe busy (in) doing で「～するのに忙しい」となります。"
  },
  {
    id: 124,
    category: "分詞",
    question: "「～して時間を過ごす」を表す spend time ... の後ろに来る形は？",
    choices: ["doing", "to do", "done", "do"],
    correct: "doing",
    explanation: "【例文】I spent Sunday reading books.\nspend time (in) doing で「～して時間を過ごす」となります。"
  },
  {
    id: 125,
    category: "分詞",
    question: "「～されている」という進行受動を表す形（現在分詞 + 過去分詞）は？",
    choices: ["being done", "been done", "be doing", "being doing"],
    correct: "being done",
    explanation: "【例文】The room is being cleaned now.\n進行形(be ing)と受動態(be done)が合体した形です。"
  },

  // --- 6. 仮定法 (Subjunctive) [126-150] ---
  {
    id: 126,
    category: "仮定法",
    question: "「もし（今）私が鳥なら」という現在の事実に反する仮定を表す動詞の形は？",
    choices: ["過去形", "現在形", "未来形", "現在完了形"],
    correct: "過去形",
    explanation: "【例文】If I were a bird, I could fly.\n現在の妄想（仮定）は時制をずらして「過去形」を使います。"
  },
  {
    id: 127,
    category: "仮定法",
    question: "「あの時もっと勉強していれば」という過去の事実に反する仮定を表す動詞の形は？",
    choices: ["過去完了形", "過去形", "現在完了形", "未来完了形"],
    correct: "過去完了形",
    explanation: "【例文】If I had studied harder, I would have passed.\n過去の仮定は「過去完了形」を使います。"
  },
  {
    id: 128,
    category: "仮定法",
    question: "仮定法過去で be動詞を使う場合、主語に関係なく原則として使う形は？",
    choices: ["were", "was", "am", "is"],
    correct: "were",
    explanation: "【例文】If I were you, ...\n仮定法では伝統的に were を使います。"
  },
  {
    id: 129,
    category: "仮定法",
    question: "「もし水がなければ」のように、if節を使わずに一語で表す前置詞は？",
    choices: ["without", "unless", "except", "but"],
    correct: "without",
    explanation: "【例文】Without water, we could not live.\nIf it were not for... の代わりに without が使えます。"
  },
  {
    id: 130,
    category: "仮定法",
    question: "「万一、雨が降ったら」のように、未来の可能性が低い仮定を表す助動詞は？",
    choices: ["should", "would", "might", "could"],
    correct: "should",
    explanation: "【例文】If it should rain, ...\n可能性が低い未来の仮定には should を使います。"
  },
  {
    id: 131,
    category: "仮定法",
    question: "「（今）～ならいいのになあ」と願望を表す I wish の後ろの動詞の形は？",
    choices: ["過去形", "現在形", "未来形", "現在完了形"],
    correct: "過去形",
    explanation: "【例文】I wish I were rich.\n叶わぬ願いを表すため、仮定法過去（過去形）を使います。"
  },
  {
    id: 132,
    category: "仮定法",
    question: "「まるで～であるかのように」を表す as if の後ろの動詞の形は？",
    choices: ["過去形 / 過去完了形", "現在形 / 現在完了形", "未来形", "不定詞"],
    correct: "過去形 / 過去完了形",
    explanation: "【例文】He speaks as if he knew everything.\n実際とは違う仮定の話なので仮定法を使います。"
  },
  {
    id: 133,
    category: "仮定法",
    question: "「もし～がなければ（現在の仮定）」を表す If it were not for ... と同じ意味の表現は？",
    choices: ["But for ...", "Except for ...", "Because of ...", "Instead of ..."],
    correct: "But for ...",
    explanation: "【例文】But for your help, I would fail.\nBut for も「～がなければ」という仮定の意味で使えます。"
  },
  {
    id: 134,
    category: "仮定法",
    question: "「もし～があったら」のように、条件をプラスする前置詞は？",
    choices: ["With ...", "By ...", "On ...", "For ..."],
    correct: "With ...",
    explanation: "【例文】With a little more money, I could buy it.\nWith を使って仮定の条件を表すことができます。"
  },
  {
    id: 135,
    category: "仮定法",
    question: "「さもなければ（～だっただろう）」と、仮定の結果を述べる副詞は？",
    choices: ["otherwise", "therefore", "however", "moreover"],
    correct: "otherwise",
    explanation: "【例文】I ran fast; otherwise I would have missed the train.\notherwise は「もしそうでなければ」という仮定条件を表せます。"
  },
  {
    id: 136,
    category: "仮定法",
    question: "If I were a bird... の If を省略した場合、どのような語順になる？",
    choices: ["Were I a bird...", "Was I a bird...", "I were a bird...", "Am I a bird..."],
    correct: "Were I a bird...",
    explanation: "【例文】Were I a bird, I could fly.\nIf を省略すると倒置（動詞が前に出る）が起きます。"
  },
  {
    id: 137,
    category: "仮定法",
    question: "If I had known it... の If を省略した場合、どのような語順になる？",
    choices: ["Had I known it...", "Did I know it...", "Have I known it...", "Known I it..."],
    correct: "Had I known it...",
    explanation: "【例文】Had I known it, I would have told you.\n過去完了の助動詞 Had が文頭に出ます。"
  },
  {
    id: 138,
    category: "仮定法",
    question: "「もう～してもよい時間だ」を表す It is time ... の後ろの動詞の形は？",
    choices: ["過去形", "現在形", "未来形", "現在完了形"],
    correct: "過去形",
    explanation: "【例文】It is time you went to bed.\n「まだしていない」という事実への反対を込めて仮定法過去を使います。"
  },
  {
    id: 139,
    category: "仮定法",
    question: "「もし万が一、～なら」を表す If S should ... の If を省略した形は？",
    choices: ["Should S ...", "Would S ...", "Had S ...", "Were S ..."],
    correct: "Should S ...",
    explanation: "【例文】Should it rain, ...\nshould を使った仮定でも倒置が起きます。"
  },
  {
    id: 140,
    category: "仮定法",
    question: "「仮に太陽が西から昇っても」のように、あり得ない仮定を表す表現は？",
    choices: ["were to", "be to", "have to", "going to"],
    correct: "were to",
    explanation: "【例文】If the sun were to rise in the west, ...\nIf S were to do ... で純粋な仮定を表します。"
  },
  {
    id: 141,
    category: "仮定法",
    question: "「もしあの時～がなかったら」という過去の仮定を表す If it had not been for ... と同じ意味の表現は？",
    choices: ["But for ...", "Without ...", "両方正解", "どちらも間違い"],
    correct: "両方正解",
    explanation: "【例文】But for / Without your help, I would have failed.\nBut for と Without は現在・過去どちらの仮定でも使えます。"
  },
  {
    id: 142,
    category: "仮定法",
    question: "「～しさえすればなあ」という強い願望を表すのは？",
    choices: ["If only ...", "Only if ...", "If even ...", "Even if ..."],
    correct: "If only ...",
    explanation: "【例文】If only I were rich!\nIf only + 仮定法 で「～でありさえすればいいのに」という強い願望になります。"
  },
  {
    id: 143,
    category: "仮定法",
    question: "「（本当はしてほしくないが）～してほしいものだ」と控えめに言う I would rather S ... の後ろに来る動詞の形は？",
    choices: ["過去形", "現在形", "原形", "不定詞"],
    correct: "過去形",
    explanation: "【例文】I would rather you went home now.\nS に～してほしいという仮定の話なので、動詞は過去形にします。"
  },
  {
    id: 144,
    category: "仮定法",
    question: "「あの時～だったらよかったのに」と過去の願望を表す I wish の後ろに来る動詞の形は？",
    choices: ["過去完了形", "過去形", "現在完了形", "未来完了形"],
    correct: "過去完了形",
    explanation: "【例文】I wish I had been there.\n過去の事実に反する願いなので、仮定法過去完了を使います。"
  },
  {
    id: 145,
    category: "仮定法",
    question: "「賢い人ならそんなことはしないだろう」のように、主語に仮定の意味が含まれる文の助動詞は？",
    choices: ["would", "will", "shall", "can"],
    correct: "would",
    explanation: "【例文】A wise man would not do that.\n主語が「もし～なら」という条件の代わりをしています。"
  },
  {
    id: 146,
    category: "仮定法",
    question: "「もしあの時～していたら、今は...だろうに」のように、過去と現在の仮定が混ざる文の後半（帰結節）の形は？",
    choices: ["助動詞の過去形 + 原形", "助動詞の過去形 + have + p.p.", "過去形", "現在完了形"],
    correct: "助動詞の過去形 + 原形",
    explanation: "【例文】If I had taken the medicine then, I would be fine now.\n「今～だろうに」という現在の仮定なので、後半は仮定法過去（原形）を使います。"
  },
  {
    id: 147,
    category: "仮定法",
    question: "If it should rain... の If を省略した倒置の語順は？",
    choices: ["Should it rain...", "It should rain...", "Does it rain...", "Rain it should..."],
    correct: "Should it rain...",
    explanation: "【解説】should を伴う仮定法でも、If を消すと should が前に出ます。"
  },
  {
    id: 148,
    category: "仮定法",
    question: "「まるで～だったかのように」と過去のことを仮定する as if の後ろの動詞の形は？",
    choices: ["過去完了形", "過去形", "現在形", "不定詞"],
    correct: "過去完了形",
    explanation: "【例文】He talks as if he had seen the ghost.\n話している時点よりも前のことを仮定する場合は過去完了形にします。"
  },
  {
    id: 149,
    category: "仮定法",
    question: "「～の提案をしたいのですが」と丁寧な提案を表す I was wondering if S ... の後ろの形は？",
    choices: ["could / would", "can / will", "do", "did"],
    correct: "could / would",
    explanation: "【例文】I was wondering if you could help me.\n控えめな依頼や提案でも、時制をずらした仮定法的な表現が使われます。"
  },
  {
    id: 150,
    category: "仮定法",
    question: "「～がない状態」を仮定する But for ... と書き換えられる 4 語の表現は？",
    choices: ["If it were not for", "If not for it", "Were it not", "If not it being"],
    correct: "If it were not for",
    explanation: "【解説】If it were not for ～ で「（今）～がなければ」という定型句です。"
  },

  // --- 7. 比較 (Comparison) [151-175] ---
  {
    id: 151,
    category: "比較",
    question: "「AはBほど大きくない」のように、劣っていることを表す比較構文は？",
    choices: ["not as ～ as", "more ～ than", "as ～ as", "less ～ as"],
    correct: "not as ～ as",
    explanation: "【例文】This box is not as big as that one.\n「not as (形容詞) as...」で「...ほど～ではない」となります。"
  },
  {
    id: 152,
    category: "比較",
    question: "「勉強すればするほど、ますます賢くなる」のように比例関係を表す構文は？",
    choices: ["The 比較級..., the 比較級...", "As 比較級..., as 比較級...", "More 比較級..., more 比較級...", "The 最上級..., the 最上級..."],
    correct: "The 比較級..., the 比較級...",
    explanation: "【例文】The more you study, the smarter you become.\n「The + 比較級, the + 比較級」で比例を表します。"
  },
  {
    id: 153,
    category: "比較",
    question: "「ずっと大きい」のように、比較級を強調するために前に置く副詞は？",
    choices: ["much", "very", "more", "so"],
    correct: "much",
    explanation: "【例文】This is much bigger than that.\n比較級の強調には much, far, a lot などを使います。very は不可です。"
  },
  {
    id: 154,
    category: "比較",
    question: "「AはBの3倍の大きさだ」と言う時の、倍数表現の正しい語順は？",
    choices: ["three times as large as", "three times larger as", "as large as three times", "three times large than"],
    correct: "three times as large as",
    explanation: "【例文】A is three times as large as B.\n「倍数詞 + as + 原級 + as」の形が一般的です。"
  },
  {
    id: 155,
    category: "比較",
    question: "「最も有名な歌手の一人」のように、「one of the + 最上級」の後ろに来る名詞の形は？",
    choices: ["複数形", "単数形", "所有格", "目的格"],
    correct: "複数形",
    explanation: "【例文】He is one of the most famous singers.\n「（数ある）～の中の一人」なので、後ろは複数形になります。"
  },
  {
    id: 156,
    category: "比較",
    question: "「ますます～（だんだん～）」と変化の進行を表す比較構文は？",
    choices: ["比較級 + and + 比較級", "more + and + more", "The + 比較級", "as + 比較級"],
    correct: "比較級 + and + 比較級",
    explanation: "【例文】It is getting colder and colder.\n「比較級 and 比較級」で漸進的な変化を表します。"
  },
  {
    id: 157,
    category: "比較",
    question: "「日本で一番高い山」のように、最上級につける冠詞は？",
    choices: ["the", "a", "an", "なし"],
    correct: "the",
    explanation: "【例文】Mt. Fuji is the highest mountain.\n最上級には原則として定冠詞 the をつけます。"
  },
  {
    id: 158,
    category: "比較",
    question: "「たった～しか（ない）」と少なさを強調する no more than の意味に近いのは？",
    choices: ["only", "as many as", "at least", "at most"],
    correct: "only",
    explanation: "【例文】no more than 10 dollars\nno more than は「たった～（only）」という否定的な意味です。"
  },
  {
    id: 159,
    category: "比較",
    question: "「～も（ある）」と多さを強調する no less than の意味に近いのは？",
    choices: ["as many as", "only", "at least", "at most"],
    correct: "as many as",
    explanation: "【例文】no less than 100 dollars\nno less than は「～も（as many/much as）」という肯定的な意味です。"
  },
  {
    id: 160,
    category: "比較",
    question: "「AはBより優れている」と言う時、superior の後ろに来る前置詞は？",
    choices: ["to", "than", "from", "of"],
    correct: "to",
    explanation: "【例文】superior to\nsuperior, inferior などは than ではなく to を使います。"
  },
  {
    id: 161,
    category: "比較",
    question: "「AはBより劣っている」と言う時、inferior の後ろに来る前置詞は？",
    choices: ["to", "than", "from", "of"],
    correct: "to",
    explanation: "【例文】inferior to\ninferior も to を伴って比較対象を示します。"
  },
  {
    id: 162,
    category: "比較",
    question: "「BよりAが好きだ」と言う時、prefer A ... B の ... に入る前置詞は？",
    choices: ["to", "than", "over", "from"],
    correct: "to",
    explanation: "【例文】I prefer coffee to tea.\nprefer も to を使って比較対象を表します。"
  },
  {
    id: 163,
    category: "比較",
    question: "「できるだけ～」を表す as ... as possible と同じ意味の表現は？",
    choices: ["as ... as S can", "as ... as S could", "as ... as S will", "as ... as S may"],
    correct: "as ... as S can",
    explanation: "【例文】Run as fast as you can.\nas possible は「主語 + can」と書き換えられます。"
  },
  {
    id: 164,
    category: "比較",
    question: "「2者の中で、より～な方」と言う時、the + 比較級 の後ろに来る形は？",
    choices: ["of the two", "in the two", "than the two", "from the two"],
    correct: "of the two",
    explanation: "【例文】the taller of the two\n「2つのうちで」と限定される場合は、比較級でも the をつけます。"
  },
  {
    id: 165,
    category: "比較",
    question: "「Aほど...なものはない（Aが一番だ）」を原級を使って表す構文は？",
    choices: ["Nothing is as ... as A", "Nothing is ... than A", "Anything is as ... as A", "Everything is as ... as A"],
    correct: "Nothing is as ... as A",
    explanation: "【例文】Nothing is as important as health.\n否定主語＋原級で最上級の内容を表せます。"
  },
  {
    id: 166,
    category: "比較",
    question: "「AというよりはむしろB」を表す not so much A as B と同じ意味の表現は？",
    choices: ["B rather than A", "A rather than B", "B more than A", "A more than B"],
    correct: "B rather than A",
    explanation: "【例文】He is not so much a scholar as a writer.\n「AというよりはBだ」という比較の慣用句です。"
  },
  {
    id: 167,
    category: "比較",
    question: "「少なくとも～は（ある）」を表す not less than の意味に近いのは？",
    choices: ["at least", "at most", "only", "about"],
    correct: "at least",
    explanation: "【例文】It costs not less than 100 dollars.\nnot less than = at least（少なくとも）となります。"
  },
  {
    id: 168,
    category: "比較",
    question: "「せいぜい～（多くても）」を表す not more than の意味に近いのは？",
    choices: ["at most", "at least", "only", "exactly"],
    correct: "at most",
    explanation: "【例文】It costs not more than 10 dollars.\nnot more than = at most（せいぜい、多くても）となります。"
  },
  {
    id: 169,
    category: "比較",
    question: "「～しないだけの分別がある（～するほど馬鹿ではない）」を表すのは？",
    choices: ["know better than to do", "know well to do", "know best to do", "know better to do"],
    correct: "know better than to do",
    explanation: "【例文】He knows better than to believe it.\n比較級を使った慣用的な表現です。"
  },
  {
    id: 170,
    category: "比較",
    question: "「まして～ない（否定の強調）」を表すのは？",
    choices: ["much less", "much more", "still more", "no less"],
    correct: "much less",
    explanation: "【例文】He cannot read, much less write.\n否定文の後に続けて「～はなおさら...ない」という意味になります。"
  },
  {
    id: 171,
    category: "比較",
    question: "「AというよりはBだ」を表す more B than A と同じ意味の構文は？",
    choices: ["not so much A as B", "not so much B as A", "as much A as B", "less B than A"],
    correct: "not so much A as B",
    explanation: "【例文】He is more a writer than a scholar.\n同じ意味の言い換え表現として頻出です。"
  },
  {
    id: 172,
    category: "比較",
    question: "「同一人物の中で、最も～だ」と言う時、the はどうなる？",
    choices: ["つけないのが一般的", "必ずつける", "a をつける", "場合による"],
    correct: "つけないのが一般的",
    explanation: "【例文】The lake is deepest at this point.\n他者との比較ではなく「同一物の中での比較」では the をつけないのが通例です。"
  },
  {
    id: 173,
    category: "比較",
    question: "「～も（たくさん）」と数を強調する as many as と同じ意味の no を使った表現は？",
    choices: ["no less than", "no more than", "no fewer than", "no later than"],
    correct: "no less than",
    explanation: "【例文】no less than 1,000 people\nno less than は「～も（たくさん）」という意味になります。数なら no fewer than も使われます。"
  },
  {
    id: 174,
    category: "比較",
    question: "「世界で一番～だ」を比較級を使って表す時、than ... の後ろに来る形は？",
    choices: ["any other + 単数名詞", "any other + 複数名詞", "all other + 単数名詞", "some other + 複数名詞"],
    correct: "any other + 単数名詞",
    explanation: "【例文】Mt. Fuji is higher than any other mountain in Japan.\n「他のどの山よりも高い」＝「一番高い」となります。"
  },
  {
    id: 175,
    category: "比較",
    question: "「クジラが魚でないのは、馬が魚でないのと同じだ」というクジラ構文の基本形は？",
    choices: ["no more ... than", "no less ... than", "as ... as", "more ... than"],
    correct: "no more ... than",
    explanation: "【例文】A whale is no more a fish than a horse is.\nno more A than B で「Bと同様にAではない」という高度な比較表現です。"
  },

  // --- 8. 関係代名詞 (Relative Pronoun) [176-200] ---
  {
    id: 176,
    category: "関係代名詞",
    question: "先行詞が「人」で、後ろの節の中で主語の働きをする関係代名詞は？",
    choices: ["who", "whom", "whose", "which"],
    correct: "who",
    explanation: "【例文】a girl who runs fast\n先行詞が人で主格の場合は who を使います。"
  },
  {
    id: 177,
    category: "関係代名詞",
    question: "先行詞が「物」の場合に使う関係代名詞は？",
    choices: ["which", "who", "whom", "what"],
    correct: "which",
    explanation: "【例文】the book which I bought\n先行詞が物の場合は which（またはthat）を使います。"
  },
  {
    id: 178,
    category: "関係代名詞",
    question: "「私が尊敬している先生」のように、先行詞が人で、後ろの節の目的語になる関係代名詞は？",
    choices: ["whom", "who", "whose", "which"],
    correct: "whom",
    explanation: "【例文】the teacher whom I respect\n目的格の場合は whom を使いますが、口語では who で代用されることもあります。"
  },
  {
    id: 179,
    category: "関係代名詞",
    question: "「屋根が赤い家」のように、「～の」という所有の意味を表す関係代名詞は？",
    choices: ["whose", "who's", "whom", "which"],
    correct: "whose",
    explanation: "【例文】a house whose roof is red\n所有格の意味を持つ場合は whose を使います。"
  },
  {
    id: 180,
    category: "関係代名詞",
    question: "「私の言ったこと」のように、先行詞を含み「～するもの（こと）」を表す関係代名詞は？",
    choices: ["what", "that", "which", "who"],
    correct: "what",
    explanation: "【例文】what I said\nwhat は先行詞を含んでいるため、前に名詞を置きません。"
  },
  {
    id: 181,
    category: "関係代名詞",
    question: "関係代名詞の目的格（whom, which, that）は、どのような場合に省略できる？",
    choices: ["制限用法の場合", "非制限用法の場合", "前置詞の直後の場合", "所有格の場合"],
    correct: "制限用法の場合",
    explanation: "【例文】the book (which) I bought\n制限用法（カンマなし）の目的格は省略可能です。"
  },
  {
    id: 182,
    category: "関係代名詞",
    question: "先行詞が「人」でも「物」でも使える便利な関係代名詞は？",
    choices: ["that", "what", "who", "which"],
    correct: "that",
    explanation: "【例文】The man that... / The book that...\nthat は人・物どちらにも使えます。"
  },
  {
    id: 183,
    category: "関係代名詞",
    question: "「...だが、そのことは（which）」のように、前の文全体を先行詞として受ける用法は？",
    choices: ["非制限用法 (カンマ + which)", "制限用法", "省略", "所有格"],
    correct: "非制限用法 (カンマ + which)",
    explanation: "【例文】..., which was a lie.\nカンマ + which は前の文の内容全体を受けることができます。"
  },
  {
    id: 184,
    category: "関係代名詞",
    question: "「これは私が住んでいる家です」を This is the house which I live ... と書く時、最後に必要な語は？",
    choices: ["in", "at", "on", "to"],
    correct: "in",
    explanation: "【例文】live in the house\nlive は自動詞なので前置詞 in が必要です。"
  },
  {
    id: 185,
    category: "関係代名詞",
    question: "「これは私が住んでいる家です」を This is the house ... which I live. と書く時、which の前に来る語は？",
    choices: ["in", "at", "on", "to"],
    correct: "in",
    explanation: "【例文】in which I live\n文末の前置詞を関係代名詞の前に移動できます。"
  },
  {
    id: 186,
    category: "関係代名詞",
    question: "「彼は話しかけた相手（人）」を He is the person to ... I spoke. と書く時、空欄に入るのは？",
    choices: ["whom", "who", "that", "whose"],
    correct: "whom",
    explanation: "【例文】to whom I spoke\n前置詞の直後に人の関係代名詞を置く場合は whom を使います。"
  },
  {
    id: 187,
    category: "関係代名詞",
    question: "「何でも欲しいものを」のように、譲歩や任意の意味を持つ複合関係代名詞は？",
    choices: ["whatever", "however", "whenever", "wherever"],
    correct: "whatever",
    explanation: "【例文】whatever you want\nwhatever は「～するものは何でも」という意味になります。"
  },
  {
    id: 188,
    category: "関係代名詞",
    question: "「誰でも来たい人は」のように、人を指す複合関係代名詞は？",
    choices: ["whoever", "whomever", "whatever", "which"],
    correct: "whoever",
    explanation: "【例文】Whoever comes\nwhoever は「～する人は誰でも」という意味になります。"
  },
  {
    id: 189,
    category: "関係代名詞",
    question: "「なけなしのお金（持っているすべてのお金）」を表す what の慣用表現は？",
    choices: ["what little money I have", "what many money I have", "what much money I have", "what money I have little"],
    correct: "what little money I have",
    explanation: "【例文】what little money I have\nwhat (little) + 名詞 + S V で「少ないながらも～」という意味になります。"
  },
  {
    id: 190,
    category: "関係代名詞",
    question: "「彼はもはや昔の彼ではない」を He is not ... he used to be. と書く時、空欄に入るのは？",
    choices: ["what", "who", "that", "which"],
    correct: "what",
    explanation: "【例文】what he used to be\nwhat S is（現在のS）、what S used to be（過去のS）という慣用表現です。"
  },
  {
    id: 191,
    category: "関係代名詞",
    question: "「いわゆる～」を表す what を使った慣用表現は？",
    choices: ["what is called", "what is said", "what is told", "what is known"],
    correct: "what is called",
    explanation: "【例文】He is what is called a genius.\nwhat is called は「いわゆる」という意味の決まり文句です。"
  },
  {
    id: 192,
    category: "関係代名詞",
    question: "「よくあることだが」と文全体を挿入的に説明する関係代名詞 as の慣用表現は？",
    choices: ["as is often the case with", "as often is the case of", "as is often case with", "as often case is with"],
    correct: "as is often the case with",
    explanation: "【例文】As is often the case with him, he was late.\n「～にはよくあることだが」という意味の定型句です。"
  },
  {
    id: 193,
    category: "関係代名詞",
    question: "「～するような...」と、先行詞に such がある場合に使われる関係代名詞（疑似関係代名詞）は？",
    choices: ["as", "that", "which", "who"],
    correct: "as",
    explanation: "【例文】Don't read such books as are not worth reading.\nsuch ... as ～ で「～するような...」という意味になります。"
  },
  {
    id: 194,
    category: "関係代名詞",
    question: "「～ない...はない」という二重否定を表す関係代名詞 but の意味は？",
    choices: ["that ... not", "who ... not", "which ... not", "what ... not"],
    correct: "that ... not",
    explanation: "【例文】There is no rule but has some exceptions.\nここでの but は関係代名詞で「～ない...」という意味を持ちます。"
  },
  {
    id: 195,
    category: "関係代名詞",
    question: "「AのBに対する関係は、CのDに対する関係と同じだ」を表す構文 A is to B ... C is to D の ... に入る語は？",
    choices: ["what", "that", "which", "as"],
    correct: "what",
    explanation: "【例文】Reading is to the mind what food is to the body.\n「AとBの関係は、CとDの関係と同じだ」という比喩構文です。"
  },
  {
    id: 196,
    category: "関係代名詞",
    question: "先行詞に「the only」や「the same」などの強い限定語がある時に好まれる関係代名詞は？",
    choices: ["that", "which", "who", "whom"],
    correct: "that",
    explanation: "【例文】This is the only book that I have.\n強い限定がある場合は which よりも that が好まれます。"
  },
  {
    id: 197,
    category: "関係代名詞",
    question: "関係代名詞の直後に I think などが挟まった「連鎖関係詞節」の主格の関係代名詞は？",
    choices: ["who", "whom", "whose", "which"],
    correct: "who",
    explanation: "【例文】the man who I think is honest\nI think を抜いた時に who is honest となるため、主格の who を使います。"
  },
  {
    id: 198,
    category: "関係代名詞",
    question: "「現在の彼」を表す関係代名詞の慣用表現は？",
    choices: ["what he is", "what he was", "who he is", "how he is"],
    correct: "what he is",
    explanation: "【例文】I like him for what he is.\nwhat S is で「現在のSの状態・人格」を表します。"
  },
  {
    id: 199,
    category: "関係代名詞",
    question: "「かつての彼（昔の彼）」を表す関係代名詞の慣用表現は？",
    choices: ["what he used to be", "what he is", "what he would be", "what he has been"],
    correct: "what he used to be",
    explanation: "【例文】He is not what he used to be.\n過去の状態を表す慣用表現です。"
  },
  {
    id: 200,
    category: "関係代名詞",
    question: "「～するものは何でも」という意味の複合関係代名詞 whatever を 3 語で書き換えると？",
    choices: ["anything that", "anyone who", "anywhere that", "no matter what"],
    correct: "anything that",
    explanation: "【解説】名詞節としての whatever は anything that と同じ意味になります。"
  },

  // --- 9. 関係副詞 (Relative Adverb) [201-225] ---
  {
    id: 201,
    category: "関係副詞",
    question: "先行詞が「場所」の時に使い、「そこで～する」と説明する関係副詞は？",
    choices: ["where", "when", "why", "how"],
    correct: "where",
    explanation: "【例文】the park where I play\n場所を表す先行詞には where を使います。"
  },
  {
    id: 202,
    category: "関係副詞",
    question: "先行詞が「時」の時に使い、「その時に～する」と説明する関係副詞は？",
    choices: ["when", "where", "why", "how"],
    correct: "when",
    explanation: "【例文】the day when we met\n時を表す先行詞には when を使います。"
  },
  {
    id: 203,
    category: "関係副詞",
    question: "先行詞が「理由（the reason）」の時に使い、「どうして～か」を説明する関係副詞は？",
    choices: ["why", "how", "where", "when"],
    correct: "why",
    explanation: "【例文】the reason why\n理由を表す先行詞には why が対応します。"
  },
  {
    id: 204,
    category: "関係副詞",
    question: "先行詞「the way（方法）」と一緒に使えず、どちらか一方しか使えない語は？",
    choices: ["how", "why", "where", "when"],
    correct: "how",
    explanation: "【例文】This is how I did it.\nthe way how... と並べて使うことはできません。"
  },
  {
    id: 125,
    category: "関係副詞",
    question: "関係副詞 where を「前置詞＋関係代名詞」で書き換えるとしたら、代表的な組み合わせは？",
    choices: ["in which", "of which", "for which", "with which"],
    correct: "in which",
    explanation: "【例文】in which he lives\nwhere は in which や at which などに書き換えられます。"
  },
  {
    id: 206,
    category: "関係副詞",
    question: "関係副詞 when を「前置詞＋関係代名詞」で書き換えるとしたら、代表的な組み合わせは？",
    choices: ["on which / in which", "for which", "to which", "of which"],
    correct: "on which / in which",
    explanation: "【例文】the day on which\n日付なら on which、年なら in which などを使います。"
  },
  {
    id: 207,
    category: "関係副詞",
    question: "関係副詞 why を「前置詞＋関係代名詞」で書き換えるとしたら、正しい組み合わせは？",
    choices: ["for which", "in which", "at which", "by which"],
    correct: "for which",
    explanation: "【例文】for which\nreason に対しては前置詞 for を使うため、for which となります。"
  },
  {
    id: 208,
    category: "関係副詞",
    question: "「そういうわけで～だ」という意味の That is ... の後ろに来る関係副詞は？",
    choices: ["why", "how", "where", "when"],
    correct: "why",
    explanation: "【例文】That is why...\nThat is the reason why... の省略形で「だから～だ」という意味になります。"
  },
  {
    id: 209,
    category: "関係副詞",
    question: "「そのようにして～だ（方法）」という意味の That is ... の後ろに来る関係副詞は？",
    choices: ["how", "why", "where", "when"],
    correct: "how",
    explanation: "【例文】That is how...\nThat is the way... と同じ意味で、方法を表します。"
  },
  {
    id: 210,
    category: "関係副詞",
    question: "「パリへ行ったが、そこで～」のように、継続用法（カンマあり）で使える関係副詞は？",
    choices: ["where / when", "why / how", "where / why", "when / how"],
    correct: "where / when",
    explanation: "【例文】..., where I met her.\n継続用法で使える関係副詞は where と when だけです。"
  },
  {
    id: 211,
    category: "関係副詞",
    question: "「どこへ行こうとも」のように、譲歩の意味を持つ複合関係副詞は？",
    choices: ["wherever", "whenever", "however", "whichever"],
    correct: "wherever",
    explanation: "【例文】Wherever you go\nwherever は「どこで～しようとも」という意味になります。"
  },
  {
    id: 212,
    category: "関係副詞",
    question: "「いつでも好きな時に」のように、時を選ばない複合関係副詞は？",
    choices: ["whenever", "wherever", "however", "whatever"],
    correct: "whenever",
    explanation: "【例文】whenever you like\nwhenever は「～する時はいつでも」という意味になります。"
  },
  {
    id: 213,
    category: "関係副詞",
    question: "「どんなに一生懸命やっても」のように、程度を表す複合関係副詞は？",
    choices: ["however", "whatever", "whenever", "wherever"],
    correct: "however",
    explanation: "【例文】However hard I try\nHowever + 形容詞/副詞 で「どんなに～でも」を表します。"
  },
  {
    id: 214,
    category: "関係副詞",
    question: "This is the place ... I work. の空欄に入る関係副詞は？",
    choices: ["where", "which", "when", "why"],
    correct: "where",
    explanation: "【例文】where I work\n後ろの文が完全で、場所の説明なので where が入ります。"
  },
  {
    id: 215,
    category: "関係副詞",
    question: "This is the place ... I visited. の空欄に入る関係詞は？",
    choices: ["which", "where", "when", "why"],
    correct: "which",
    explanation: "【例文】which I visited\nvisit は他動詞で目的語が必要なので、関係代名詞 which を使います。"
  },
  {
    id: 216,
    category: "関係副詞",
    question: "「こうやって私はそれをした」という方法を表す This is ... に続く語は？",
    choices: ["how", "the way", "why", "where"],
    correct: "how",
    explanation: "【例文】This is how I did it.\nThis is how ... (This is the way ...) で「こうやって～」という意味になります。"
  },
  {
    id: 217,
    category: "関係副詞",
    question: "「そういうわけで私は遅刻した」という理由を表す That is ... に続く語は？",
    choices: ["why", "because", "reason", "for"],
    correct: "why",
    explanation: "【例文】That is why I was late.\nThat is why ... で「そういうわけで（だから）」、That is because ... で「それは～だからだ」となります。"
  },
  {
    id: 218,
    category: "関係副詞",
    question: "「どこへ行こうとも（～する場所ならどこでも）」を表す wherever と同じ意味の表現は？",
    choices: ["No matter where", "Any place", "Every place", "Some place"],
    correct: "No matter where",
    explanation: "【例文】No matter where you go, I'll follow you.\n譲歩（どこへ～しようとも）の意味では No matter where と書き換えられます。"
  },
  {
    id: 219,
    category: "関係副詞",
    question: "「いつ来てもいいよ」を表す whenever you come と同じ意味の表現は？",
    choices: ["At any time when", "No matter when", "Every time", "Some time"],
    correct: "At any time when",
    explanation: "【例文】Come at any time when you like.\n「～する時はいつでも」という意味では at any time when と書き換えられます。"
  },
  {
    id: 220,
    category: "関係副詞",
    question: "「ニューヨークへ行ったが、そこで彼に会った」を表す非制限用法の関係副詞は？",
    choices: [", where", ", when", ", why", ", how"],
    correct: ", where",
    explanation: "【例文】I went to New York, where I met him.\n場所を受けて「そしてそこで」とつなぐ場合は , where を使います。"
  },
  {
    id: 221,
    category: "関係副詞",
    question: "However + 形容詞 + S + V を 3 語で書き換えると？",
    choices: ["No matter how", "No matter what", "No matter which", "No matter when"],
    correct: "No matter how",
    explanation: "【解説】複合関係副詞の譲歩の意味は no matter ～ で書き換え可能です。"
  },
  {
    id: 222,
    category: "関係副詞",
    question: "Whenever I see him, ... と同じ意味の 2 語の表現は？",
    choices: ["Every time", "Any time", "No time", "Some time"],
    correct: "Every time",
    explanation: "【例文】Every time I see him, he is smiling.\nWhenever S V は Every time S V と書き換えられることが多いです。"
  },
  {
    id: 223,
    category: "関係副詞",
    question: "関係副詞 how と the way の関係について正しいのは？",
    choices: ["併用できない", "必ず併用する", "どちらでもよい", "意味が異なる"],
    correct: "併用できない",
    explanation: "【解説】the way how S V とは言えず、the way S V か how S V のどちらかを使います。"
  },
  {
    id: 224,
    category: "関係副詞",
    question: "「～する場所はどこでも」という限定の意味での wherever を 3 語で言うと？",
    choices: ["at any place", "to any where", "no matter where", "any place where"],
    correct: "any place where",
    explanation: "【例文】You can sit any place where you like.\n複合関係副詞は先行詞を含む副詞の働きをします。"
  },
  {
    id: 225,
    category: "関係副詞",
    question: "理由の why の先行詞 the reason は省略できる？",
    choices: ["できる", "できない", "場合による", "絶対にしない"],
    correct: "できる",
    explanation: "【例文】That is why I'm here.\nthe reason を省略して why だけで理由の節を作ることができます。"
  },

  // --- 10. 文法の形 (Forms) [226-250] ---
  {
    id: 226,
    category: "文法の形",
    question: "「be動詞 + 過去分詞」で作られる文法形式は？",
    choices: ["受動態（受け身）", "進行形", "完了形", "現在形"],
    correct: "受動態（受け身）",
    explanation: "【例文】The window was broken.\n「be動詞 + 過去分詞」で受動態を作ります。"
  },
  {
    id: 227,
    category: "文法の形",
    question: "助動詞（can, will, mustなど）の直後に来る動詞の形は？",
    choices: ["原形", "現在分詞 (ing)", "過去分詞", "不定詞 (to+原形)"],
    correct: "原形",
    explanation: "【例文】I can swim.\n助動詞の後ろは必ず動詞の原形になります。"
  },
  {
    id: 228,
    category: "文法の形",
    question: "「have + 過去分詞」で作られる文法形式は？",
    choices: ["完了形", "進行形", "受動態", "不定詞"],
    correct: "完了形",
    explanation: "【例文】I have finished.\n「have + 過去分詞」で完了形を作ります。"
  },
  {
    id: 229,
    category: "文法の形",
    question: "「be動詞 + 現在分詞 (ing)」で作られる文法形式は？",
    choices: ["進行形", "受動態", "完了形", "原形"],
    correct: "進行形",
    explanation: "【例文】I am playing.\n「be動詞 + ing」で進行形を作ります。"
  },
  {
    id: 230,
    category: "文法の形",
    question: "不定詞の基本的な形は？",
    choices: ["to + 動詞の原形", "for + 動詞の原形", "with + 動詞の原形", "to + 動詞のing形"],
    correct: "to + 動詞の原形",
    explanation: "【例文】to swim\n不定詞は「to + 動詞の原形」で作ります。"
  },
  {
    id: 231,
    category: "文法の形",
    question: "「なんて美しい花なんだろう！」という感嘆文の正しい形は？",
    choices: ["What a beautiful flower!", "How a beautiful flower!", "What beautiful flower!", "How beautiful flower!"],
    correct: "What a beautiful flower!",
    explanation: "【例文】What a beautiful flower!\n名詞を強調する場合は What を使います。"
  },
  {
    id: 232,
    category: "文法の形",
    question: "「なんて美しいんだろう！」という感嘆文の正しい形は？",
    choices: ["How beautiful!", "What beautiful!", "How a beautiful!", "What a beautiful!"],
    correct: "How beautiful!",
    explanation: "【例文】How beautiful!\n形容詞や副詞だけを強調する場合は How を使います。"
  },
  {
    id: 233,
    category: "文法の形",
    question: "「彼がどこに住んでいるか知っている」という間接疑問文の正しい語順は？",
    choices: ["where he lives", "where does he live", "where lives he", "where he live"],
    correct: "where he lives",
    explanation: "【例文】I know where he lives.\n間接疑問文の語順は「疑問詞 + S + V」になります。"
  },
  {
    id: 234,
    category: "文法の形",
    question: "「～しなさい」という命令文の基本的な形は？",
    choices: ["動詞の原形から始める", "You + 原形から始める", "Do + 原形から始める", "To + 原形から始める"],
    correct: "動詞の原形から始める",
    explanation: "【例文】Open the door.\n命令文は動詞の原形で始めます。"
  },
  {
    id: 235,
    category: "文法の形",
    question: "「～してはいけない」という否定命令文の形は？",
    choices: ["Don't + 原形", "No + 原形", "Not + 原形", "Never + 原形"],
    correct: "Don't + 原形",
    explanation: "【例文】Don't be late.\n禁止を表す場合、文頭に Don't を置きます。"
  },
  {
    id: 236,
    category: "文法の形",
    question: "「彼は親切ですね？」と念を押す付加疑問文は He is kind, ... の後どう続く？",
    choices: ["isn't he?", "is he?", "doesn't he?", "didn't he?"],
    correct: "isn't he?",
    explanation: "【例文】He is kind, isn't he?\n前の文が肯定なら、付加疑問は否定形にします。"
  },
  {
    id: 237,
    category: "文法の形",
    question: "「行きましょう」という Let's go の付加疑問文は？",
    choices: ["shall we?", "will you?", "don't we?", "can we?"],
    correct: "shall we?",
    explanation: "【例文】Let's go, shall we?\nLet's ... の付加疑問は shall we? を使います。"
  },
  {
    id: 238,
    category: "文法の形",
    question: "「窓を開けてくれませんか」という命令文 Open the window につける付加疑問は？",
    choices: ["will you?", "shall we?", "don't you?", "aren't you?"],
    correct: "will you?",
    explanation: "【例文】Open the window, will you?\n命令文の付加疑問は will you? を使います。"
  },
  {
    id: 239,
    category: "文法の形",
    question: "「～があります」を表す There is ... 構文の本当の主語はどこ？",
    choices: ["be動詞の後ろ", "There", "文頭", "なし"],
    correct: "be動詞の後ろ",
    explanation: "【例文】There is a book.\nThere は仮の主語で、本当の主語は動詞の後ろに来ます。"
  },
  {
    id: 240,
    category: "文法の形",
    question: "「～しませんか？（勧誘）」を表す Why don't you ...? と同じ意味の表現は？",
    choices: ["How about ...?", "What if ...?", "Why not ...?", "上記すべて"],
    correct: "上記すべて",
    explanation: "【例文】Why don't you join us?\n提案表現には How about...?, Why not...? などがあります。"
  },
  {
    id: 241,
    category: "文法の形",
    question: "「SVOC」の文型で、OとCの間にはどのような関係がある？",
    choices: ["主語と述語の関係", "目的語と動詞の関係", "修飾と被修飾の関係", "関係なし"],
    correct: "主語と述語の関係",
    explanation: "【例文】I call him Tom. (Him is Tom)\n第5文型（SVOC）では、OとCの間に「OはCである（O=C）」や「OがCする」という主語・述語の関係が成り立ちます。"
  },
  {
    id: 242,
    category: "文法の形",
    question: "「SVOO（人に物を）」の文型を「SVO」に書き換える時、間接目的語（人）はどうなる？",
    choices: ["前置詞 + 人", "そのまま置く", "主語になる", "省略する"],
    correct: "前置詞 + 人",
    explanation: "【例文】I gave him a book. -> I gave a book to him.\nSVOO を SVO に書き換える時は、人を to や for などの前置詞を伴って後ろに回します。"
  },
  {
    id: 243,
    category: "文法の形",
    question: "「私もそうです（肯定）」と同意を表す倒置表現は？",
    choices: ["So am I.", "So I am.", "Neither am I.", "Nor am I."],
    correct: "So am I.",
    explanation: "【例文】I am hungry. - So am I.\n肯定文に対して「私も」と言う場合、So + V + S の倒置形を使います。"
  },
  {
    id: 244,
    category: "文法の形",
    question: "「私もそうではありません（否定）」と同意を表す倒置表現は？",
    choices: ["Neither do I.", "So do I.", "So I don't.", "Neither I do."],
    correct: "Neither do I.",
    explanation: "【例文】I don't like it. - Neither do I.\n否定文に対して「私も（違う）」と言う場合、Neither (Nor) + V + S の倒置形を使います。"
  },
  {
    id: 245,
    category: "文法の形",
    question: "「勉強しなさい、そうすれば合格するよ」を表す命令文の構文は？",
    choices: ["Imperative, and ...", "Imperative, or ...", "Imperative, but ...", "Imperative, so ..."],
    correct: "Imperative, and ...",
    explanation: "【例文】Study hard, and you will pass.\n命令文 + and ... で「～しなさい、そうすれば...」という意味になります。"
  },
  {
    id: 246,
    category: "文法の形",
    question: "「急ぎなさい、さもないと遅れるよ」を表す命令文の構文は？",
    choices: ["Imperative, or ...", "Imperative, and ...", "Imperative, nor ...", "Imperative, but ..."],
    correct: "Imperative, or ...",
    explanation: "【例文】Hurry up, or you will be late.\n命令文 + or ... で「～しなさい、さもないと...」という意味になります。"
  },
  {
    id: 247,
    category: "文法の形",
    question: "否定疑問文「Aren't you hungry?（お腹空いてない？）」に対し、「いいえ、空いてます」と答える時は？",
    choices: ["Yes, I am.", "No, I am not.", "No, I am.", "Yes, I am not."],
    correct: "Yes, I am.",
    explanation: "【解説】英語のYes/Noは、質問の形式に関わらず「事実が肯定ならYes、否定ならNo」です。「空いている」なら肯定なので Yes, I am. となります。"
  },
  {
    id: 248,
    category: "文法の形",
    question: "感嘆文「なんて親切な少年なんだ」の正しい形は？",
    choices: ["What a kind boy he is!", "How a kind boy he is!", "What kind boy he is!", "How kind boy he is!"],
    correct: "What a kind boy he is!",
    explanation: "【例文】What a kind boy he is!\n「形容詞＋名詞（boy）」がある場合は What を使います。How kind he is! なら How を使います。"
  },
  {
    id: 249,
    category: "文法の形",
    question: "「There is ...」構文で、主語が複数（two books）の場合の動詞は？",
    choices: ["are", "is", "be", "being"],
    correct: "are",
    explanation: "【例文】There are two books.\nThere is/are 構文では、動詞の後ろに来る名詞が主語になります。複数が主語なら are を使います。"
  },
  {
    id: 250,
    category: "文法の形",
    question: "「彼は親切ではないですか？」と聞く否定疑問文の形は？",
    choices: ["Isn't he kind?", "Is he not kind?", "Doesn't he kind?", "Don't he kind?"],
    correct: "Isn't he kind?",
    explanation: "【例文】Isn't he kind?\nbe動詞の文なので、be動詞の否定短縮形（Isn't）を文頭に出して否定疑問文を作ります。"
  }
];
