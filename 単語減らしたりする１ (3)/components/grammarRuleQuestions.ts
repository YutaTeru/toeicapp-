
import { GrammarRuleQuestion } from './types';

export const GRAMMAR_RULE_QUESTIONS: GrammarRuleQuestion[] = [
  // --- 1. 時制 (Tense) 1-15 ---
  {
    id: 1,
    category: "時制",
    question: "「現在の習慣」や「不変の真理（太陽は東から昇るなど）」を表す場合に使う時制は？",
    choices: ["現在形", "現在進行形", "現在完了形", "未来形"],
    correct: "現在形",
    explanation: "【例文】The sun rises in the east.\n昨日も明日も変わらない事実や習慣は「現在形」で表します。"
  },
  {
    id: 2,
    category: "時制",
    question: "「駅に着いた時には、電車はすでに出発していた」のように、過去のある時点よりさらに前の出来事を表す時制は？",
    choices: ["過去完了形", "過去形", "現在完了形", "過去進行形"],
    correct: "過去完了形",
    explanation: "【例文】The train had already left when I arrived.\n過去の時点（着いた）よりも前（出発した）のことを表すには「had + 過去分詞」の過去完了形を使います（大過去）。"
  },
  {
    id: 3,
    category: "時制",
    question: "「もし明日晴れたら」のように、時や条件を表す副詞節の中で、未来のことを言う場合に使う時制は？",
    choices: ["現在形", "未来形", "現在完了形", "過去形"],
    correct: "現在形",
    explanation: "【例文】If it rains tomorrow, I will stay home.\n「もし～なら」「～する時」という条件や時の副詞節内では、未来のことでも「現在形」を使うという重要なルールがあります。"
  },
  {
    id: 4,
    category: "時制",
    question: "「財布をなくしてしまった（から今も持っていない）」のように、過去の動作が現在に影響していることを表す時制は？",
    choices: ["現在完了形", "過去形", "過去完了形", "現在進行形"],
    correct: "現在完了形",
    explanation: "【例文】I have lost my wallet.\n単なる過去形（I lost...）は過去の事実のみを伝えますが、現在完了形は「その結果、今どうなのか（今も困っている）」という現在の状況を含みます。"
  },
  {
    id: 5,
    category: "時制",
    question: "「（個人的な予定として）来週、京都に行きます」のように、確定的な近い未来の予定を表すのによく使われる形は？",
    choices: ["現在進行形", "現在形", "過去形", "未来完了形"],
    correct: "現在進行形",
    explanation: "【例文】I am visiting Kyoto next week.\nすでに準備が進んでいて、心がそちらに向かっているような確定的な未来は、現在進行形（be doing）で表すことがよくあります。"
  },
  {
    id: 6,
    category: "時制",
    question: "「その時、私はテレビを見ていた」のように、過去のある時点で進行中だった動作を表す時制は？",
    choices: ["過去進行形", "過去形", "過去完了形", "現在完了進行形"],
    correct: "過去進行形",
    explanation: "【例文】I was watching TV at that time.\n過去の特定の時点（at that time）で動作が継続中だった場合は「was/were + ing」の過去進行形を使います。"
  },
  {
    id: 7,
    category: "時制",
    question: "「彼は（ずっと）2時間待っている」のように、過去から現在まで動作が続いていることを強調する時制は？",
    choices: ["現在完了進行形", "現在完了形", "現在進行形", "過去進行形"],
    correct: "現在完了進行形",
    explanation: "【例文】He has been waiting for two hours.\n動作の「継続」を強調する場合、「have/has been + ing」を使います。単なる完了形よりも「ずっとし続けている」ニュアンスが強くなります。"
  },
  {
    id: 8,
    category: "時制",
    question: "「来年の今頃は、大学生になっているだろう」のように、未来のある時点での完了・結果を表す時制は？",
    choices: ["未来完了形", "未来進行形", "未来形", "現在完了形"],
    correct: "未来完了形",
    explanation: "【例文】I will have become a college student by next year.\n未来の基準点までに完了していることや、その時の結果を表すには「will have + 過去分詞」を使います。"
  },
  {
    id: 9,
    category: "時制",
    question: "「知っている(know)」「好む(like)」などの状態動詞は、原則としてどの形にできない？",
    choices: ["進行形", "完了形", "過去形", "未来形"],
    correct: "進行形",
    explanation: "【例文】I know him. (× I am knowing him.)\n状態を表す動詞（know, like, belong, haveなど）は、すでに継続的な状態を表しているため、原則として進行形（be ing）にしません。"
  },
  {
    id: 10,
    category: "時制",
    question: "「（ちょうど）今、雨が降っている」のように、発話の時点で進行中の動作を表す時制は？",
    choices: ["現在進行形", "現在形", "未来進行形", "現在完了形"],
    correct: "現在進行形",
    explanation: "【例文】It is raining now.\n「今まさに～している」というライブ感のある動作は「am/is/are + ing」の現在進行形を使います。"
  },
  {
    id: 11,
    category: "時制",
    question: "「子供の頃、よくその公園で遊んだ」のように、過去の習慣や事実を表す（現在はそうではない）場合に使うのは？",
    choices: ["過去形", "現在完了形", "過去完了形", "過去進行形"],
    correct: "過去形",
    explanation: "【例文】I played in the park when I was a child.\n「過去の事実」を淡々と述べる場合は過去形を使います。現在とは切り離された思い出です。"
  },
  {
    id: 12,
    category: "時制",
    question: "「歴史上の事実（1492年にコロンブスがアメリカ大陸を発見した）」を述べる時に使う時制は？",
    choices: ["過去形", "現在完了形", "過去完了形", "現在形"],
    correct: "過去形",
    explanation: "【例文】Columbus discovered America in 1492.\n歴史的事実は、現在とのつながりよりも「その時に起きたこと」として扱うため、常に過去形を使います。"
  },
  {
    id: 13,
    category: "時制",
    question: "「来週の日曜日は晴れるでしょう」のように、単なる未来の予測や意志を表す時制は？",
    choices: ["未来形 (will)", "現在進行形", "現在形", "未来完了形"],
    correct: "未来形 (will)",
    explanation: "【例文】It will be sunny next Sunday.\n単純未来や、その場で決めた意志（I will do it）などは助動詞 will を使って表します。"
  },
  {
    id: 14,
    category: "時制",
    question: "「（すでに予定があって）来週、歯医者に行くつもりです」のように、計画された未来を表すのによく使われる表現は？",
    choices: ["be going to", "will", "shall", "may"],
    correct: "be going to",
    explanation: "【例文】I am going to see the dentist next week.\n前から決めていた予定や、目前に迫った兆候から予測できる未来には be going to がよく使われます。"
  },
  {
    id: 15,
    category: "時制",
    question: "「ちょうど今、宿題を終えたところだ」のように、動作の完了を表す時制は？",
    choices: ["現在完了形", "過去形", "現在進行形", "過去完了形"],
    correct: "現在完了形",
    explanation: "【例文】I have just finished my homework.\njust, already, yet などを伴って「完了」を表すのは現在完了形の主要な用法の一つです。"
  },

  // --- 2. 助動詞 (Auxiliary) 16-30 ---
  {
    id: 16,
    category: "助動詞",
    question: "「彼は疲れているに違いない」のように、強い確信を表す助動詞は？",
    choices: ["must", "should", "may", "can"],
    correct: "must",
    explanation: "【例文】He must be tired.\n「～しなければならない」という義務の意味の他に、mustには「～に違いない」という強い推量の意味があります。"
  },
  {
    id: 17,
    category: "助動詞",
    question: "「もっと野菜を食べるべきだ」のように、忠告や義務を表すのによく使われる助動詞は？",
    choices: ["should", "may", "will", "could"],
    correct: "should",
    explanation: "【例文】You should eat more vegetables.\nshouldは「～したほうがよい」「～すべきだ」という、相手へのアドバイスや当然の義務を表します。"
  },
  {
    id: 18,
    category: "助動詞",
    question: "「鍵を落としたかもしれない」のように、過去の推量を表す形は？",
    choices: ["may have + 過去分詞", "may + 原形", "should have + 過去分詞", "must + 原形"],
    correct: "may have + 過去分詞",
    explanation: "【例文】I may have lost my key.\n助動詞の後に「have + 過去分詞」を続けることで、過去のことに対する推量（～だったかもしれない）を表します。"
  },
  {
    id: 19,
    category: "助動詞",
    question: "「彼が嘘をついたに違いない」のように、過去のことへの強い確信を表す形は？",
    choices: ["must have + 過去分詞", "should have + 過去分詞", "cannot have + 過去分詞", "will have + 過去分詞"],
    correct: "must have + 過去分詞",
    explanation: "【例文】He must have told a lie.\n「must have + 過去分詞」で「～したに違いない」となります。ちなみに「～したはずがない」は「cannot have + 過去分詞」です。"
  },
  {
    id: 20,
    category: "助動詞",
    question: "「昔はよくこの川で泳いだものだ（今はしていない）」という過去の習慣を表す表現は？",
    choices: ["used to", "would", "had better", "ought to"],
    correct: "used to",
    explanation: "【例文】I used to swim in this river.\nused to は「以前は～だった」という、現在とは対比された過去の状態や習慣を表します。"
  },
  {
    id: 21,
    category: "助動詞",
    question: "「そんなことがあり得るはずがない」のように、強い否定の推量を表す助動詞は？",
    choices: ["cannot", "must not", "may not", "need not"],
    correct: "cannot",
    explanation: "【例文】That cannot be true.\ncannot（can't）は「～できない」という能力の否定だけでなく、「～のはずがない」という可能性の否定も表します。"
  },
  {
    id: 22,
    category: "助動詞",
    question: "「（あの時）もっと勉強しておくべきだった（のにしなかった）」と過去への後悔を表す形は？",
    choices: ["should have + 過去分詞", "must have + 過去分詞", "could have + 過去分詞", "may have + 過去分詞"],
    correct: "should have + 過去分詞",
    explanation: "【例文】I should have studied harder.\nshould have p.p. は「～すべきだったのに（実際はしなかった）」という後悔や非難を表す重要表現です。"
  },
  {
    id: 23,
    category: "助動詞",
    question: "「（状況からして）～したほうがよい」「～しなさい」と強い忠告や警告を表す表現は？",
    choices: ["had better", "would rather", "may as well", "used to"],
    correct: "had better",
    explanation: "【例文】You had better go now.\nhad better は「～したほうがいい」と訳されますが、ニュアンス的には「そうしないと悪い結果になる」という切迫感を含みます。"
  },
  {
    id: 24,
    category: "助動詞",
    question: "「（昔は）よく週末に釣りに行ったものだ」のように、過去の不規則な習慣を表す助動詞は？",
    choices: ["would", "used to", "should", "could"],
    correct: "would",
    explanation: "【例文】I would often go fishing on weekends.\nwould often は過去の習慣的動作を表します。used to と違い、過去の「状態」には使えません。"
  },
  {
    id: 25,
    category: "助動詞",
    question: "「～する必要はない」と言いたい時、don't have to と同じ意味で使える助動詞は？",
    choices: ["need not", "must not", "cannot", "may not"],
    correct: "need not",
    explanation: "【例文】You need not worry.\nneed は肯定文では動詞として使いますが、否定文や疑問文では助動詞（need not）として使うことができます。"
  },
  {
    id: 26,
    category: "助動詞",
    question: "「（いっそのこと）～したほうがましだ」「～しても悪くない」という控えめな提案を表す表現は？",
    choices: ["may as well", "had better", "must", "ought to"],
    correct: "may as well",
    explanation: "【例文】You may as well start now.\nmay as well は「（他にいい案もないし）～したほうがいい」という消極的な肯定を表します。"
  },
  {
    id: 27,
    category: "助動詞",
    question: "「（どうぞ）～してくださいませんか？」と丁寧に依頼する時に使う助動詞は？",
    choices: ["Would / Could", "Must / Should", "May / Shall", "Need / Dare"],
    correct: "Would / Could",
    explanation: "【例文】Could you open the window?\nCanやWillよりも、過去形のCouldやWouldを使うと、距離感が生まれ丁寧な響きになります。"
  },
  {
    id: 28,
    category: "助動詞",
    question: "「（私が）～しましょうか？」と相手に申し出る時に使う表現は？",
    choices: ["Shall I ...?", "Will I ...?", "Do I ...?", "Must I ...?"],
    correct: "Shall I ...?",
    explanation: "【例文】Shall I carry your bag?\nShall I ...? は「～しましょうか（申し出）」、Shall we ...? は「～しませんか（勧誘）」を表します。"
  },
  {
    id: 29,
    category: "助動詞",
    question: "「～してはいけない」という禁止を表す助動詞は？",
    choices: ["must not", "need not", "don't have to", "might not"],
    correct: "must not",
    explanation: "【例文】You must not smoke here.\nmust not は「禁止」を表します。don't have to（不必要）との意味の違いに注意が必要です。"
  },
  {
    id: 30,
    category: "助動詞",
    question: "「～する必要はない（しなくてもよい）」という不必要を表す表現は？",
    choices: ["don't have to", "must not", "should not", "cannot"],
    correct: "don't have to",
    explanation: "【例文】You don't have to hurry.\nmust（義務）の否定形ですが、意味は「禁止」ではなく「不必要（～しなくていい）」になります。"
  },

  // --- 3. 動名詞 (Gerund) 31-45 ---
  {
    id: 31,
    category: "動名詞",
    question: "前置詞（in, at, for, ofなど）の直後に動詞を置く場合、どのような形にする？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】Thank you for coming.\n前置詞の目的語になれるのは名詞の働きをする語句だけです。動詞を置く場合は必ず動名詞（ing）にします。"
  },
  {
    id: 32,
    category: "動名詞",
    question: "「テニスをするのを楽しむ」のように、目的語に動名詞しかとれない動詞は？",
    choices: ["enjoy", "want", "hope", "decide"],
    correct: "enjoy",
    explanation: "【例文】I enjoy playing tennis.\nenjoy, finish, stop, avoid などの動詞は、目的語に不定詞（to do）ではなく動名詞（ing）をとります。"
  },
  {
    id: 33,
    category: "動名詞",
    question: "「宿題を終えた」のように、finishの目的語になる形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】I finished doing my homework.\nfinish も動名詞のみを目的語にとる代表的な動詞です。「finish to do」とは言いません。"
  },
  {
    id: 34,
    category: "動名詞",
    question: "「タバコを吸うのをやめる」と言いたい時、stopの後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】He stopped smoking.\nstop ～ingは「～することをやめる（中断）」、stop to doは「～するために立ち止まる（目的）」で意味が異なります。"
  },
  {
    id: 35,
    category: "動名詞",
    question: "「～を楽しみにする (look forward to)」の to の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】I look forward to seeing you.\nこの熟語の to は前置詞なので、後ろには動詞の原形ではなく動名詞が来ます。間違いやすいポイントです。"
  },
  {
    id: 36,
    category: "動名詞",
    question: "「～するのを気にする」「～するのを嫌がる」という意味の mind の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】Would you mind opening the window?\nmind も目的語に動名詞のみをとる動詞の一つです。「mind doing」で覚えます。"
  },
  {
    id: 37,
    category: "動名詞",
    question: "「～するのをあきらめる (give up)」の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】He gave up smoking.\ngive up などの「前置詞を含む熟語（句動詞）」の後ろは、前置詞のルール通り動名詞が来ます。"
  },
  {
    id: 38,
    category: "動名詞",
    question: "「～するのを避ける (avoid)」の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】You should avoid eating too much.\navoid（避ける）は「メガフェプス（MEGAFEPS）」と呼ばれる動名詞のみを目的語にとる動詞グループの一員です。"
  },
  {
    id: 39,
    category: "動名詞",
    question: "「～することに慣れている (be used to)」の to の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】I am used to getting up early.\n「used to do（以前は～した）」と混同しやすいですが、be used to の to は前置詞なので ing が続きます。"
  },
  {
    id: 40,
    category: "動名詞",
    question: "「～する価値がある (be worth)」の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】This book is worth reading.\nworth は前置詞的な形容詞で、後ろに名詞や動名詞をとって「～する値打ちがある」を表します。"
  },
  {
    id: 41,
    category: "動名詞",
    question: "「～したい気がする (feel like)」の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】I feel like eating ramen.\nlike はここでは前置詞として働いているため、後ろには動名詞が来ます。"
  },
  {
    id: 42,
    category: "動名詞",
    question: "「～してはどうですか？ (How about ...?)」の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】How about going to the movies?\nabout は前置詞なので、後ろの動詞は ing形になります。"
  },
  {
    id: 43,
    category: "動名詞",
    question: "「Aが～するのを妨げる (prevent A from ...)」の from の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】The rain prevented us from going out.\nprevent, stop, keep などの「妨害」を表す動詞は、from + ing の形をよくとります。"
  },
  {
    id: 44,
    category: "動名詞",
    question: "「～したことを覚えている (remember)」と言いたい時、後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】I remember seeing him before.\nremember to do は「（忘れずに）これから～する」、remember doing は「（過去に）～したことを覚えている」です。"
  },
  {
    id: 45,
    category: "動名詞",
    question: "「～することはできない (There is no ...)」の後ろに来る形は？",
    choices: ["動名詞 (ing)", "不定詞 (to+原形)", "原形", "過去分詞"],
    correct: "動名詞 (ing)",
    explanation: "【例文】There is no telling what will happen.\n「～することは不可能だ」という慣用表現です。It is impossible to tell... と書き換えられます。"
  },

  // --- 4. 不定詞 (Infinitive) 46-60 ---
  {
    id: 46,
    category: "不定詞",
    question: "「海外に行きたい」のように、これから先の願望を表す want の目的語になる形は？",
    choices: ["不定詞 (to+原形)", "動名詞 (ing)", "原形", "過去分詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】I want to go abroad.\nwant, hope, promise, decide など、未来志向の動詞は目的語に不定詞（to do）をとります。"
  },
  {
    id: 47,
    category: "不定詞",
    question: "「英語を勉強するために図書館へ行った」のように、目的を表す用法は？",
    choices: ["不定詞の副詞的用法", "動名詞", "現在分詞", "関係代名詞"],
    correct: "不定詞の副詞的用法",
    explanation: "【例文】I went to the library to study English.\n「to + 動詞の原形」で「～するために」という目的を表すことができます。"
  },
  {
    id: 48,
    category: "不定詞",
    question: "「あなたに会えて嬉しい」のように、感情の原因を表す形は？",
    choices: ["不定詞 (to+原形)", "動名詞 (ing)", "原形", "関係副詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】I am glad to see you.\nglad, sad, happy, surprised などの感情を表す形容詞の後ろに不定詞を置くと、その感情になった原因を説明できます。"
  },
  {
    id: 49,
    category: "不定詞",
    question: "「英語を話すことは簡単だ」で、仮主語Itを受けて真の主語となる形は？",
    choices: ["不定詞 (to+原形)", "原形", "過去分詞", "現在分詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】It is easy to speak English.\n主語が長くなるのを避けるため、形式主語 It を置き、本来の主語（～すること）を後ろに不定詞で置く構文です。"
  },
  {
    id: 50,
    category: "不定詞",
    question: "「留学することに決めた」のように、decideの目的語になる形は？",
    choices: ["不定詞 (to+原形)", "動名詞 (ing)", "原形", "現在分詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】I decided to study abroad.\ndecide（決心する）は「これから～する」という未来のことなので、不定詞をとります。"
  },
  {
    id: 51,
    category: "不定詞",
    question: "「～すると約束する (promise)」の後ろに来る形は？",
    choices: ["不定詞 (to+原形)", "動名詞 (ing)", "原形", "過去分詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】He promised to help me.\npromise も「これから～する」という未来志向の動詞なので、不定詞をとります。"
  },
  {
    id: 52,
    category: "不定詞",
    question: "「～するのを断る (refuse)」の後ろに来る形は？",
    choices: ["不定詞 (to+原形)", "動名詞 (ing)", "原形", "過去分詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】She refused to answer.\nrefuse（拒絶する）は不定詞を目的語にとる動詞です。mind や avoid（動名詞をとる）と区別しましょう。"
  },
  {
    id: 53,
    category: "不定詞",
    question: "「あまりに～すぎて...できない (too ... to)」の to の後ろに来る形は？",
    choices: ["動詞の原形", "動名詞 (ing)", "過去分詞", "形容詞"],
    correct: "動詞の原形",
    explanation: "【例文】I am too tired to walk.\ntoo ... to 構文の to は不定詞なので、後ろは動詞の原形が続きます。"
  },
  {
    id: 54,
    category: "不定詞",
    question: "「～するのに十分...だ (enough to)」の to の後ろに来る形は？",
    choices: ["動詞の原形", "動名詞 (ing)", "過去分詞", "形容詞"],
    correct: "動詞の原形",
    explanation: "【例文】He is rich enough to buy the car.\nenough to do で「～できるほど十分...」となります。"
  },
  {
    id: 55,
    category: "不定詞",
    question: "「何か飲むもの (something to drink)」のように、名詞を後ろから修飾する用法は？",
    choices: ["不定詞の形容詞的用法", "不定詞の副詞的用法", "不定詞の名詞的用法", "動名詞"],
    correct: "不定詞の形容詞的用法",
    explanation: "【例文】I want something to drink.\n不定詞が名詞（something）にかかって、「～するための（飲むための）」と説明しています。"
  },
  {
    id: 56,
    category: "不定詞",
    question: "「どうやって～するか (how to ...)」のように、疑問詞の後ろに来る形は？",
    choices: ["不定詞 (to+原形)", "動名詞 (ing)", "原形", "過去分詞"],
    correct: "不定詞 (to+原形)",
    explanation: "【例文】I don't know how to swim.\n疑問詞 + to do で「～すべきか」「～する方法」という名詞の働きをするカタマリを作ります。"
  },
  {
    id: 57,
    category: "不定詞",
    question: "「Oに～するように言う (tell O to ...)」の形をとる動詞 tell の後ろの構造は？",
    choices: ["tell + O + to do", "tell + O + doing", "tell + to do", "tell + doing"],
    correct: "tell + O + to do",
    explanation: "【例文】I told him to study hard.\ntell, ask, want などの動詞は「Oに～してほしい」と言う時、O + to do の形をとります。"
  },
  {
    id: 58,
    category: "不定詞",
    question: "「Oに～するように頼む (ask O to ...)」の形をとる動詞 ask の後ろの構造は？",
    choices: ["ask + O + to do", "ask + O + doing", "ask + to do", "ask + doing"],
    correct: "ask + O + to do",
    explanation: "【例文】She asked me to open the door.\nask も「人に～するよう頼む」という意味で ask O to do の形をとります。"
  },
  {
    id: 59,
    category: "不定詞",
    question: "「～のようだ (seem to)」の後ろに来る形は？",
    choices: ["動詞の原形", "動名詞 (ing)", "過去分詞", "形容詞"],
    correct: "動詞の原形",
    explanation: "【例文】He seems to be busy.\nseem to do で「～するようだ（推量）」を表します。"
  },
  {
    id: 60,
    category: "不定詞",
    question: "「Oに（無理やり）～させる (make O ...)」という使役動詞の後ろに来る形は？",
    choices: ["原形不定詞 (toなし)", "to不定詞", "現在分詞", "過去分詞"],
    correct: "原形不定詞 (toなし)",
    explanation: "【例文】He made me cry.\nmake, have, let などの使役動詞は、to を伴わない「原形不定詞」を補語にとります。"
  },

  // --- 5. 分詞 (Participle) 61-75 ---
  {
    id: 61,
    category: "分詞",
    question: "「眠っている赤ちゃん」のように、「～している（能動）」の意味で名詞を修飾する形は？",
    choices: ["現在分詞 (ing)", "過去分詞", "不定詞", "原形"],
    correct: "現在分詞 (ing)",
    explanation: "【例文】a sleeping baby\n「～している」という進行・能動の意味を名詞に加える場合は、現在分詞（ing）を使います。"
  },
  {
    id: 62,
    category: "分詞",
    question: "「割れた窓（割られた窓）」のように、「～された（受動）・完了した」の意味で名詞を修飾する形は？",
    choices: ["過去分詞", "現在分詞 (ing)", "不定詞", "原形"],
    correct: "過去分詞",
    explanation: "【例文】a broken window\n「～された」という受け身や、「～してしまった」という完了の意味を加える場合は、過去分詞を使います。"
  },
  {
    id: 63,
    category: "分詞",
    question: "「私はその知らせに驚いた」と言う時、感情を表す動詞（surprise）をどう変える？",
    choices: ["過去分詞 (surprised)", "現在分詞 (surprising)", "原形 (surprise)", "三人称単数 (surprises)"],
    correct: "過去分詞 (surprised)",
    explanation: "【例文】I was surprised at the news.\n感情動詞は本来「（人を）驚かせる」という意味です。「人が驚く」と言う場合は「驚かされた」という受動態（be surprised）の形にします。"
  },
  {
    id: 64,
    category: "分詞",
    question: "「腕を組んで座っていた」のように、付帯状況（～した状態で）を表す with O C のCに入る形は？",
    choices: ["過去分詞 (folded)", "原形 (fold)", "不定詞 (to fold)", "現在形 (folds)"],
    correct: "過去分詞 (folded)",
    explanation: "【例文】He sat with his arms folded.\n腕は「（彼によって）組まれる」ものなので、受動関係を表す過去分詞（folded）を使います。"
  },
  {
    id: 65,
    category: "分詞",
    question: "接続詞を使わずに「通りを歩いている時、私は彼に会った」と表現する「分詞構文」で、文頭に来る形は？",
    choices: ["現在分詞 (Walking)", "過去分詞 (Walked)", "不定詞 (To walk)", "原形 (Walk)"],
    correct: "現在分詞 (Walking)",
    explanation: "【例文】Walking along the street, I met him.\n主語（私）が能動的に「歩いている」ので、現在分詞（Walking）で文を始めます。"
  },
  {
    id: 66,
    category: "分詞",
    question: "「その映画は退屈だった」と言う時、感情動詞 bore をどう変える？",
    choices: ["現在分詞 (boring)", "過去分詞 (bored)", "原形 (bore)", "副詞 (boringly)"],
    correct: "現在分詞 (boring)",
    explanation: "【例文】The movie was boring.\n主語が「物（映画）」で、人を退屈「させる」側なので、現在分詞（boring）を使います。"
  },
  {
    id: 67,
    category: "分詞",
    question: "「わくわくするような試合」と言う時、excite をどう変える？",
    choices: ["現在分詞 (exciting)", "過去分詞 (excited)", "原形 (excite)", "名詞 (excitement)"],
    correct: "現在分詞 (exciting)",
    explanation: "【例文】an exciting game\n試合が人を興奮「させる」ので、能動の意味を持つ現在分詞（exciting）を使います。"
  },
  {
    id: 68,
    category: "分詞",
    question: "「空から見ると、島は～に見える」のように、分詞構文で受動（～されると）の意味を表す文頭の形は？",
    choices: ["過去分詞 (Seen)", "現在分詞 (Seeing)", "不定詞 (To see)", "原形 (See)"],
    correct: "過去分詞 (Seen)",
    explanation: "【例文】Seen from the sky, the island looks like a heart.\n主語（島）は「見られる」側なので、受動の分詞構文（Being seen の Being が省略された形）として過去分詞を使います。"
  },
  {
    id: 69,
    category: "分詞",
    question: "「宿題を終えたので、遊びに行った」のように、完了（～したあとで）の意味を表す分詞構文は？",
    choices: ["Having + 過去分詞", "Being + 過去分詞", "現在分詞", "To have + 過去分詞"],
    correct: "Having + 過去分詞",
    explanation: "【例文】Having finished my homework, I went out.\n主節の動作よりも前の時間を表す場合、完了形の分詞構文（Having p.p.）を使います。"
  },
  {
    id: 70,
    category: "分詞",
    question: "「何をすべきか分からなくて、立っていた」のように、否定（～ないので）を表す分詞構文は？",
    choices: ["Not + 現在分詞", "No + 現在分詞", "Never + 過去分詞", "Without + 現在分詞"],
    correct: "Not + 現在分詞",
    explanation: "【例文】Not knowing what to do, I stood there.\n分詞構文を否定する場合、分詞の直前に Not を置きます。"
  },
  {
    id: 71,
    category: "分詞",
    question: "「Oを（ずっと）～させておく (keep O ...)」の ... に入る形（能動）は？",
    choices: ["現在分詞 (ing)", "原形", "不定詞 (to do)", "過去分詞"],
    correct: "現在分詞 (ing)",
    explanation: "【例文】I kept him waiting.\n「～している状態」を保つので、現在分詞（ing）を使います。"
  },
  {
    id: 72,
    category: "分詞",
    question: "「Oを～されたままにしておく (leave O ...)」の ... に入る形（受動）は？",
    choices: ["過去分詞", "現在分詞 (ing)", "原形", "不定詞 (to do)"],
    correct: "過去分詞",
    explanation: "【例文】Don't leave the door unlocked.\nドアは「鍵をかけられない（受け身）」状態なので、過去分詞を使います。"
  },
  {
    id: 73,
    category: "分詞",
    question: "「Oが～しているのを見る (see O ...)」の ... に入る形は？",
    choices: ["現在分詞 (ing)", "to不定詞", "過去分詞", "形容詞"],
    correct: "現在分詞 (ing)",
    explanation: "【例文】I saw him running.\n知覚動詞 see は、O + ing（～しているのを見る）または O + 原形（～するのを見る）の形をとります。"
  },
  {
    id: 74,
    category: "分詞",
    question: "「Oが～されるのを聞く (hear O ...)」の ... に入る形は？",
    choices: ["過去分詞", "現在分詞 (ing)", "原形", "to不定詞"],
    correct: "過去分詞",
    explanation: "【例文】I heard my name called.\n名前は「呼ばれる」ものなので、受動関係を表す過去分詞が入ります。"
  },
  {
    id: 75,
    category: "分詞",
    question: "「英語で自分の意思を伝える（理解してもらう）」という熟語 make oneself ... に入る形は？",
    choices: ["understood", "understand", "understanding", "to understand"],
    correct: "understood",
    explanation: "【例文】I couldn't make myself understood in English.\n「自分自身を理解された状態にする」＝「分かってもらう」という意味で、過去分詞 understood を使います。"
  },

  // --- 6. 仮定法 (Subjunctive) 76-90 ---
  {
    id: 76,
    category: "仮定法",
    question: "「もし（今）私が鳥ならなあ（でも実際は違う）」という現在の事実に反する仮定を表す動詞の形は？",
    choices: ["過去形", "現在形", "未来形", "現在完了形"],
    correct: "過去形",
    explanation: "【例文】If I were a bird, I could fly.\n現在の話ですが、現実ではない妄想（仮定）であることを示すために、時制を一つ古くして「過去形」を使います（仮定法過去）。"
  },
  {
    id: 77,
    category: "仮定法",
    question: "「あの時もっと勉強していれば（よかったのに）」という過去の事実に反する仮定を表す動詞の形は？",
    choices: ["過去完了形", "過去形", "現在完了形", "未来完了形"],
    correct: "過去完了形",
    explanation: "【例文】If I had studied harder, I would have passed.\n過去の事実と異なる仮定をする場合、過去形よりもさらに古い「過去完了形（had + p.p.）」を使います（仮定法過去完了）。"
  },
  {
    id: 78,
    category: "仮定法",
    question: "仮定法過去で be動詞を使う場合、主語が I や He であっても原則として使う形は？",
    choices: ["were", "was", "am", "is"],
    correct: "were",
    explanation: "【例文】If I were you, ...\n仮定法では「現実ではない」ということを強調するため、主語に関係なく were を使うのが伝統的なルールです（口語ではwasも使われます）。"
  },
  {
    id: 79,
    category: "仮定法",
    question: "「もし水がなければ」のように、if節を使わずに「～がなければ」を一語で表す前置詞は？",
    choices: ["without", "unless", "except", "but"],
    correct: "without",
    explanation: "【例文】Without water, we could not live.\nIf it were not for water... と同じ意味を、前置詞 without 一語で表すことができます。"
  },
  {
    id: 80,
    category: "仮定法",
    question: "「万一、雨が降ったら」のように、未来の可能性が低い仮定を表す時に使う助動詞は？",
    choices: ["should", "would", "might", "could"],
    correct: "should",
    explanation: "【例文】If it should rain tomorrow, the game will be canceled.\n「万が一」という低い確率を仮定する場合、if節の中で should を使います。"
  },
  {
    id: 81,
    category: "仮定法",
    question: "「（今）～ならいいのになあ」と願望を表す I wish の後ろの動詞の形は？",
    choices: ["過去形", "現在形", "未来形", "現在完了形"],
    correct: "過去形",
    explanation: "【例文】I wish I were rich.\n「実際は違うけど、そうならいいのに」という叶わぬ願いを表すため、仮定法過去（過去形）を使います。"
  },
  {
    id: 82,
    category: "仮定法",
    question: "「まるで～であるかのように」を表す as if の後ろの動詞の形は？",
    choices: ["過去形 / 過去完了形", "現在形 / 現在完了形", "未来形", "不定詞"],
    correct: "過去形 / 過去完了形",
    explanation: "【例文】He speaks as if he knew everything.\n「実際は知らないけど、知っているかのように」話すので、仮定法（過去形など）を使います。"
  },
  {
    id: 83,
    category: "仮定法",
    question: "「もし～がなければ（現在の仮定）」を表す If it were not for ... と同じ意味の表現は？",
    choices: ["But for ...", "Except for ...", "Because of ...", "Instead of ..."],
    correct: "But for ...",
    explanation: "【例文】But for your help, I would fail.\nwithout と同様に、But for も「～がなければ」という仮定の意味で使えます。"
  },
  {
    id: 84,
    category: "仮定法",
    question: "「もし～があったら」のように、条件をプラスする前置詞は？",
    choices: ["With ...", "By ...", "On ...", "For ..."],
    correct: "With ...",
    explanation: "【例文】With a little more money, I could buy it.\nIf I had ... の代わりに、前置詞 With を使って仮定の意味を含ませることができます。"
  },
  {
    id: 85,
    category: "仮定法",
    question: "「さもなければ（～だっただろう）」と、前の文を受けて仮定の結果を述べる副詞は？",
    choices: ["otherwise", "therefore", "however", "moreover"],
    correct: "otherwise",
    explanation: "【例文】I ran fast; otherwise I would have missed the train.\n「もし走らなかったら」という仮定の条件（If not）を otherwise 一語で表せます。"
  },
  {
    id: 86,
    category: "仮定法",
    question: "If I were a bird... の If を省略した場合、どのような語順になる？",
    choices: ["Were I a bird...", "Was I a bird...", "I were a bird...", "Am I a bird..."],
    correct: "Were I a bird...",
    explanation: "【例文】Were I a bird, I could fly.\n仮定法の If を省略すると、疑問文のように動詞（Were, Had, Should）が主語の前に出る「倒置」が起きます。"
  },
  {
    id: 87,
    category: "仮定法",
    question: "If I had known it... の If を省略した場合、どのような語順になる？",
    choices: ["Had I known it...", "Did I know it...", "Have I known it...", "Known I it..."],
    correct: "Had I known it...",
    explanation: "【例文】Had I known it, I would have told you.\n過去完了形の助動詞 Had が文頭に出ます。"
  },
  {
    id: 88,
    category: "仮定法",
    question: "「もう～してもよい時間だ（なのにしていない）」を表す It is time ... の後ろの動詞の形は？",
    choices: ["過去形", "現在形", "未来形", "現在完了形"],
    correct: "過去形",
    explanation: "【例文】It is time you went to bed.\n「現実にはまだ寝ていない」という事実への反対を込めて、仮定法過去（過去形）を使います。"
  },
  {
    id: 89,
    category: "仮定法",
    question: "「もし万が一、～なら」を表す If S should ... の If を省略した形は？",
    choices: ["Should S ...", "Would S ...", "Had S ...", "Were S ..."],
    correct: "Should S ...",
    explanation: "【例文】Should it rain, the party will be inside.\nshould を使った未来の仮定でも、If を省略すると倒置（Shouldが文頭）が起きます。"
  },
  {
    id: 90,
    category: "仮定法",
    question: "「仮に太陽が西から昇っても」のように、あり得ない仮定を表す to不定詞を使った慣用表現は？",
    choices: ["were to", "be to", "have to", "going to"],
    correct: "were to",
    explanation: "【例文】If the sun were to rise in the west, ...\nIf S were to do ... で「仮に～するようなことがあっても」という純粋な仮定を表します。"
  },

  // --- 7. 比較 (Comparison) 91-105 ---
  {
    id: 91,
    category: "比較",
    question: "「AはBほど大きくない」のように、劣っていることを表す比較構文は？",
    choices: ["not as ～ as", "more ～ than", "as ～ as", "less ～ as"],
    correct: "not as ～ as",
    explanation: "【例文】This box is not as big as that one.\n「not as (形容詞) as...」で「...ほど～ではない」という意味になります。"
  },
  {
    id: 92,
    category: "比較",
    question: "「勉強すればするほど、ますます賢くなる」のように比例関係を表す構文は？",
    choices: ["The 比較級..., the 比較級...", "As 比較級..., as 比較級...", "More 比較級..., more 比較級...", "The 最上級..., the 最上級..."],
    correct: "The 比較級..., the 比較級...",
    explanation: "【例文】The more you study, the smarter you become.\n「The + 比較級 S V, the + 比較級 S V」で「～すればするほど、ますます...だ」という意味になります。"
  },
  {
    id: 93,
    category: "比較",
    question: "「ずっと大きい」のように、比較級を強調する（強める）ために前に置く副詞は？",
    choices: ["much", "very", "more", "so"],
    correct: "much",
    explanation: "【例文】This is much bigger than that.\n比較級を強調する場合、very は使えません。much, far, a lot などを使います。"
  },
  {
    id: 94,
    category: "比較",
    question: "「AはBの3倍の大きさだ」と言う時の、倍数表現の正しい語順は？",
    choices: ["three times as large as", "three times larger as", "as large as three times", "three times large than"],
    correct: "three times as large as",
    explanation: "【例文】A is three times as large as B.\n倍数表現は「倍数詞 + as + 原級 + as」の形で作るのが一般的です。"
  },
  {
    id: 95,
    category: "比較",
    question: "「最も有名な歌手の一人」のように、「one of the + 最上級」の後ろに来る名詞の形は？",
    choices: ["複数形", "単数形", "所有格", "目的格"],
    correct: "複数形",
    explanation: "【例文】He is one of the most famous singers.\n「（数ある）～の中の一人」という意味なので、後ろの名詞は必ず複数形になります。"
  },
  {
    id: 96,
    category: "比較",
    question: "「ますます～（だんだん～）」と変化の進行を表す比較構文は？",
    choices: ["比較級 + and + 比較級", "more + and + more", "The + 比較級", "as + 比較級"],
    correct: "比較級 + and + 比較級",
    explanation: "【例文】It is getting colder and colder.\n「比較級 and 比較級」で「だんだん～になる」という漸進的な変化を表します。"
  },
  {
    id: 97,
    category: "比較",
    question: "「日本で一番高い山」のように、the をつけた最上級で表す基本的な形は？",
    choices: ["the + est / most", "the + er / more", "est / most", "as + est"],
    correct: "the + est / most",
    explanation: "【例文】Mt. Fuji is the highest mountain in Japan.\n最上級には原則として定冠詞 the をつけます（副詞の最上級にはつけないこともあります）。"
  },
  {
    id: 98,
    category: "比較",
    question: "「たった～しか（ない）」と少なさを強調する no more than の意味に近いのは？",
    choices: ["only", "as many as", "at least", "at most"],
    correct: "only",
    explanation: "【例文】He has no more than 10 dollars.\nno more than は「～と同じくらい少ない」＝「たった～しか（only）」という否定的なニュアンスになります。"
  },
  {
    id: 99,
    category: "比較",
    question: "「～も（ある）」と多さを強調する no less than の意味に近いのは？",
    choices: ["as many as", "only", "at least", "at most"],
    correct: "as many as",
    explanation: "【例文】He has no less than 100 dollars.\nno less than は「～と同じくらい多い」＝「～も（たくさん）」という肯定的なニュアンスになります。"
  },
  {
    id: 100,
    category: "比較",
    question: "「AはBより優れている」と言う時、superior の後ろに来る前置詞は？",
    choices: ["to", "than", "from", "of"],
    correct: "to",
    explanation: "【例文】This car is superior to that one.\nsuperior, inferior, senior, junior などのラテン語由来の比較級は、than ではなく to を使います。"
  },
  {
    id: 101,
    category: "比較",
    question: "「AはBより劣っている」と言う時、inferior の後ろに来る前置詞は？",
    choices: ["to", "than", "from", "of"],
    correct: "to",
    explanation: "【例文】This quality is inferior to that one.\nsuperior と同様に、inferior も to を伴って比較対象を示します。"
  },
  {
    id: 102,
    category: "比較",
    question: "「BよりAが好きだ」と言う時、prefer A ... B の ... に入る前置詞は？",
    choices: ["to", "than", "over", "from"],
    correct: "to",
    explanation: "【例文】I prefer coffee to tea.\nprefer も比較の意味を含んでおり、than ではなく to を使って「～よりも」を表します。"
  },
  {
    id: 103,
    category: "比較",
    question: "「できるだけ～」を表す as ... as possible と同じ意味の表現は？",
    choices: ["as ... as S can", "as ... as S could", "as ... as S will", "as ... as S may"],
    correct: "as ... as S can",
    explanation: "【例文】Run as fast as you can.\nas possible は「主語 + can（過去ならcould）」と書き換えられます。"
  },
  {
    id: 104,
    category: "比較",
    question: "「2者の中で、より～な方」と言う時、the + 比較級 の後ろに来る形は？",
    choices: ["of the two", "in the two", "than the two", "from the two"],
    correct: "of the two",
    explanation: "【例文】He is the taller of the two.\n通常比較級には the をつけませんが、「2つのうちで」と限定される場合は、比較級でも the をつけます。"
  },
  {
    id: 105,
    category: "比較",
    question: "「Aほど...なものはない（Aが一番だ）」を原級を使って表す構文は？",
    choices: ["Nothing is as ... as A", "Nothing is ... than A", "Anything is as ... as A", "Everything is as ... as A"],
    correct: "Nothing is as ... as A",
    explanation: "【例文】Nothing is as important as health.\n「Aと同じくらい～なものはない」＝「Aが一番～だ」という最上級の内容を、否定主語＋原級で表せます。"
  },

  // --- 8. 関係代名詞 (Relative Pronoun) 106-120 ---
  {
    id: 106,
    category: "関係代名詞",
    question: "先行詞が「人」で、後ろの節の中で主語の働きをする関係代名詞は？",
    choices: ["who", "whom", "whose", "which"],
    correct: "who",
    explanation: "【例文】I know a girl who runs fast.\n先行詞が人で、後ろに動詞が続く（主語が欠けている）場合は、主格の who を使います。"
  },
  {
    id: 107,
    category: "関係代名詞",
    question: "先行詞が「物」の場合に使う関係代名詞は？",
    choices: ["which", "who", "whom", "what"],
    correct: "which",
    explanation: "【例文】This is the book which I bought.\n先行詞が物や動物の場合は、主格・目的格ともに which（またはthat）を使います。"
  },
  {
    id: 108,
    category: "関係代名詞",
    question: "「私が尊敬している先生」のように、先行詞が人で、後ろの節の目的語になる関係代名詞は？",
    choices: ["whom", "who", "whose", "which"],
    correct: "whom",
    explanation: "【例文】He is the teacher whom I respect.\n正式には目的格の whom を使いますが、口語では who や that で代用されることも多いです。"
  },
  {
    id: 109,
    category: "関係代名詞",
    question: "「屋根が赤い家」のように、「～の」という所有の意味を表す関係代名詞は？",
    choices: ["whose", "who's", "whom", "which"],
    correct: "whose",
    explanation: "【例文】I saw a house whose roof was red.\n先行詞が人でも物でも、所有格（その～は）の意味を持つ場合は whose を使います。"
  },
  {
    id: 110,
    category: "関係代名詞",
    question: "「私の言ったこと」のように、先行詞を含み「～するもの（こと）」という意味を表す関係代名詞は？",
    choices: ["what", "that", "which", "who"],
    correct: "what",
    explanation: "【例文】This is what I said.\nwhat は「the thing which（～するもの）」という意味を含んでいるため、前に先行詞を置きません。"
  },
  {
    id: 111,
    category: "関係代名詞",
    question: "関係代名詞の目的格（whom, which, that）は、どのような場合に省略できる？",
    choices: ["制限用法の場合", "非制限用法の場合", "前置詞の直後の場合", "所有格の場合"],
    correct: "制限用法の場合",
    explanation: "【例文】This is the book (which) I bought.\n目的格の関係代名詞は、制限用法（カンマなし）であれば省略して「名詞 S V」の形にすることができます。"
  },
  {
    id: 112,
    category: "関係代名詞",
    question: "先行詞が「人」でも「物」でも使える便利な関係代名詞は？",
    choices: ["that", "what", "who", "which"],
    correct: "that",
    explanation: "【例文】The man that I met / The book that I read\nthat は人・物どちらの先行詞にも使えます。ただし、非制限用法（カンマの後）や前置詞の直後には使えません。"
  },
  {
    id: 113,
    category: "関係代名詞",
    question: "「...だが、そのことは（which）」のように、前の文全体を先行詞として受けることができる用法は？",
    choices: ["非制限用法 (カンマ + which)", "制限用法", "省略", "所有格"],
    correct: "非制限用法 (カンマ + which)",
    explanation: "【例文】He said he was ill, which was a lie.\nカンマ + which は、直前の名詞だけでなく、前の文の内容全体を受けることができます。"
  },
  {
    id: 114,
    category: "関係代名詞",
    question: "「これは私が住んでいる家です」を This is the house which I live ... と書く時、最後に必要な語は？",
    choices: ["in", "at", "on", "to"],
    correct: "in",
    explanation: "【例文】This is the house which I live in.\nlive は自動詞なので、live the house とは言えません。live in the house の in が必要です。"
  },
  {
    id: 115,
    category: "関係代名詞",
    question: "「これは私が住んでいる家です」を This is the house ... which I live. と書く時、which の前に来る語は？",
    choices: ["in", "at", "on", "to"],
    correct: "in",
    explanation: "【例文】This is the house in which I live.\n文末の前置詞（in）を関係代名詞の前に移動させることができます（in which）。"
  },
  {
    id: 116,
    category: "関係代名詞",
    question: "「彼は話しかけた相手（人）」を He is the person to ... I spoke. と書く時、空欄に入るのは？",
    choices: ["whom", "who", "that", "whose"],
    correct: "whom",
    explanation: "【例文】He is the person to whom I spoke.\n前置詞（to）の直後に関係代名詞を置く場合、人であれば必ず目的格の whom を使います（whoやthatは不可）。"
  },
  {
    id: 117,
    category: "関係代名詞",
    question: "「何でも欲しいものをあげる」のように、譲歩や任意の意味を持つ複合関係代名詞は？",
    choices: ["whatever", "however", "whenever", "wherever"],
    correct: "whatever",
    explanation: "【例文】I will give you whatever you want.\nwhatever は「～するものは何でも（anything that）」という意味の名詞節を作ります。"
  },
  {
    id: 118,
    category: "関係代名詞",
    question: "「誰でも来たい人は」のように、人を指す複合関係代名詞は？",
    choices: ["whoever", "whomever", "whatever", "which"],
    correct: "whoever",
    explanation: "【例文】Whoever wants to come is welcome.\nwhoever は「～する人は誰でも（anyone who）」という意味になります。"
  },
  {
    id: 119,
    category: "関係代名詞",
    question: "「なけなしのお金（持っているすべてのお金）」を表す what の慣用表現は？",
    choices: ["what little money I have", "what many money I have", "what much money I have", "what money I have little"],
    correct: "what little money I have",
    explanation: "【例文】I gave him what little money I had.\nwhat (little) + 名詞 + S V で「（少ないながらも）Sが持っているすべての～」という意味になります。"
  },
  {
    id: 120,
    category: "関係代名詞",
    question: "「彼はもはや昔の彼ではない」を He is not ... he used to be. と書く時、空欄に入るのは？",
    choices: ["what", "who", "that", "which"],
    correct: "what",
    explanation: "【例文】He is not what he used to be.\nwhat S is（現在のS）、what S used to be（過去のS）という慣用表現で、人格や状態を表す補語として使われます。"
  },

  // --- 9. 関係副詞 (Relative Adverb) 121-135 ---
  {
    id: 121,
    category: "関係副詞",
    question: "先行詞が「場所（the placeなど）」の時に使い、「そこで～する」と説明する関係副詞は？",
    choices: ["where", "when", "why", "how"],
    correct: "where",
    explanation: "【例文】This is the park where I play.\n場所を表す先行詞には where を使います。「in which」など前置詞＋関係代名詞で書き換え可能です。"
  },
  {
    id: 122,
    category: "関係副詞",
    question: "先行詞が「時（the timeなど）」の時に使い、「その時に～する」と説明する関係副詞は？",
    choices: ["when", "where", "why", "how"],
    correct: "when",
    explanation: "【例文】I remember the day when we met.\n時を表す先行詞には when を使います。後ろには完全な文が続きます。"
  },
  {
    id: 123,
    category: "関係副詞",
    question: "先行詞が「理由（the reason）」の時に使い、「どうして～か」を説明する関係副詞は？",
    choices: ["why", "how", "where", "when"],
    correct: "why",
    explanation: "【例文】That is the reason why I was late.\n理由を表す先行詞 the reason には why が対応します。どちらか一方が省略されることもあります。"
  },
  {
    id: 124,
    category: "関係副詞",
    question: "先行詞「the way（方法）」と一緒に使えず、the way か関係副詞のどちらか一方しか使えない語は？",
    choices: ["how", "why", "where", "when"],
    correct: "how",
    explanation: "【例文】This is how I solved the problem.\nthe way how... と並べて使うことはできません。the way だけ、もしくは how だけを使います。"
  },
  {
    id: 125,
    category: "関係副詞",
    question: "関係副詞 where を「前置詞＋関係代名詞」で書き換えるとしたら、代表的な組み合わせは？",
    choices: ["in which", "of which", "for which", "with which"],
    correct: "in which",
    explanation: "【例文】This is the house in which he lives.\nwhere は「その場所で」という意味なので、文脈に応じて in which や at which などに書き換えられます。"
  },
  {
    id: 126,
    category: "関係副詞",
    question: "関係副詞 when を「前置詞＋関係代名詞」で書き換えるとしたら、代表的な組み合わせは？",
    choices: ["on which / in which", "for which", "to which", "of which"],
    correct: "on which / in which",
    explanation: "【例文】The day on which we met / The year in which I was born\nwhen は「その時に」という意味なので、先行詞に応じて on（日付）や in（年・月）などを使います。"
  },
  {
    id: 127,
    category: "関係副詞",
    question: "関係副詞 why を「前置詞＋関係代名詞」で書き換えるとしたら、正しい組み合わせは？",
    choices: ["for which", "in which", "at which", "by which"],
    correct: "for which",
    explanation: "【例文】The reason for which I was late\n理由（reason）に対しては前置詞 for を使うため、for the reason → for which となります。"
  },
  {
    id: 128,
    category: "関係副詞",
    question: "「そういうわけで～だ」という意味の That is ... の後ろに来る関係副詞は？",
    choices: ["why", "how", "where", "when"],
    correct: "why",
    explanation: "【例文】That is why I like him.\nThat is the reason why ... の the reason が省略された形で、「それが～の理由だ＝だから～だ」という意味になります。"
  },
  {
    id: 129,
    category: "関係副詞",
    question: "「そのようにして～だ（方法）」という意味の That is ... の後ろに来る関係副詞は？",
    choices: ["how", "why", "where", "when"],
    correct: "how",
    explanation: "【例文】That is how he did it.\nThat is the way ... と同じ意味で、「そのようにして（こうやって）彼はそれをした」となります。"
  },
  {
    id: 130,
    category: "関係副詞",
    question: "「パリへ行ったが、そこで私は彼女に会った」のように、継続用法（カンマあり）で使える関係副詞は？",
    choices: ["where / when", "why / how", "where / why", "when / how"],
    correct: "where / when",
    explanation: "【例文】I went to Paris, where I met her.\n非制限用法（カンマあり）で使える関係副詞は where（そしてそこで）と when（そしてその時）の2つだけです。"
  },
  {
    id: 131,
    category: "関係副詞",
    question: "「どこへ行こうとも」のように、譲歩の意味を持つ複合関係副詞は？",
    choices: ["wherever", "whenever", "however", "whichever"],
    correct: "wherever",
    explanation: "【例文】Wherever you go, I will follow you.\nwherever は「～する所はどこでも」または「どこで～しようとも（No matter where）」という意味になります。"
  },
  {
    id: 132,
    category: "関係副詞",
    question: "「いつでも好きな時に」のように、時を選ばない複合関係副詞は？",
    choices: ["whenever", "wherever", "however", "whatever"],
    correct: "whenever",
    explanation: "【例文】You can come whenever you like.\nwhenever は「～する時はいつでも（at any time when）」という意味になります。"
  },
  {
    id: 133,
    category: "関係副詞",
    question: "「どんなに一生懸命やっても」のように、程度を表す複合関係副詞は？",
    choices: ["however", "whatever", "whenever", "wherever"],
    correct: "however",
    explanation: "【例文】However hard I try, I can't do it.\nHowever + 形容詞/副詞 + S V で「どんなに～でも」という譲歩を表します。"
  },
  {
    id: 134,
    category: "関係副詞",
    question: "This is the place ... I work. の空欄に入る関係副詞は？",
    choices: ["where", "which", "when", "why"],
    correct: "where",
    explanation: "【例文】This is the place where I work.\n後ろの文（I work）が完全な文（副詞要素が欠けているだけ）で、場所の説明なので where が入ります。"
  },
  {
    id: 135,
    category: "関係副詞",
    question: "This is the place ... I visited. の空欄に入る関係詞は？",
    choices: ["which", "where", "when", "why"],
    correct: "which",
    explanation: "【例文】This is the place which I visited.\nvisit は他動詞で目的語（the place）を必要とします。後ろの文が不完全（Oが欠けている）なので、関係副詞ではなく関係代名詞 which を使います。"
  },

  // --- 10. 文法の形 (Forms) 136-150 ---
  {
    id: 136,
    category: "文法の形",
    question: "「be動詞 + 過去分詞」で作られる文法形式は？",
    choices: ["受動態（受け身）", "進行形", "完了形", "現在形"],
    correct: "受動態（受け身）",
    explanation: "【例文】The window was broken.\n「be動詞 + 過去分詞」で「～される」という受動態（受け身）を作ります。"
  },
  {
    id: 137,
    category: "文法の形",
    question: "助動詞（can, will, mustなど）の直後に来る動詞の形は？",
    choices: ["原形", "現在分詞 (ing)", "過去分詞", "不定詞 (to+原形)"],
    correct: "原形",
    explanation: "【例文】I can swim.\n助動詞の後ろは必ず「動詞の原形」になります。sがついたり、ing形になったりしません。"
  },
  {
    id: 138,
    category: "文法の形",
    question: "「have + 過去分詞」で作られる文法形式は？",
    choices: ["完了形", "進行形", "受動態", "不定詞"],
    correct: "完了形",
    explanation: "【例文】I have finished my homework.\n「have + 過去分詞」で完了形（現在完了、過去完了など）を作ります。"
  },
  {
    id: 139,
    category: "文法の形",
    question: "「be動詞 + 現在分詞 (ing)」で作られる文法形式は？",
    choices: ["進行形", "受動態", "完了形", "原形"],
    correct: "進行形",
    explanation: "【例文】I am playing tennis.\n「be動詞 + ing」で「～している（途中だ）」という進行形を作ります。"
  },
  {
    id: 140,
    category: "文法の形",
    question: "不定詞の基本的な形は？",
    choices: ["to + 動詞の原形", "for + 動詞の原形", "with + 動詞の原形", "to + 動詞のing形"],
    correct: "to + 動詞の原形",
    explanation: "【例文】I like to swim.\n不定詞は「to + 動詞の原形」で作ります。to + ing は前置詞の to の場合なので注意が必要です。"
  },
  {
    id: 141,
    category: "文法の形",
    question: "「なんて美しい花なんだろう！」という感嘆文の正しい形は？",
    choices: ["What a beautiful flower!", "How a beautiful flower!", "What beautiful flower!", "How beautiful flower!"],
    correct: "What a beautiful flower!",
    explanation: "【例文】What a beautiful flower this is!\n名詞（flower）を強調する場合は What を使います。「What + (a/an) + 形容詞 + 名詞」の順です。"
  },
  {
    id: 142,
    category: "文法の形",
    question: "「なんて美しいんだろう！」という感嘆文の正しい形は？",
    choices: ["How beautiful!", "What beautiful!", "How a beautiful!", "What a beautiful!"],
    correct: "How beautiful!",
    explanation: "【例文】How beautiful it is!\n形容詞や副詞だけを強調する場合は How を使います。「How + 形容詞/副詞」の順です。"
  },
  {
    id: 143,
    category: "文法の形",
    question: "「彼がどこに住んでいるか知っている」という間接疑問文の正しい語順は？",
    choices: ["where he lives", "where does he live", "where lives he", "where he live"],
    correct: "where he lives",
    explanation: "【例文】I know where he lives.\n疑問文が他の文の一部になる場合（間接疑問文）、語順は「疑問詞 + S + V（肯定文の順）」になります。"
  },
  {
    id: 144,
    category: "文法の形",
    question: "「～しなさい」という命令文の基本的な形は？",
    choices: ["動詞の原形から始める", "You + 原形から始める", "Do + 原形から始める", "To + 原形から始める"],
    correct: "動詞の原形から始める",
    explanation: "【例文】Open the door.\n命令文は主語（You）を省略し、動詞の原形で文を始めます。"
  },
  {
    id: 145,
    category: "文法の形",
    question: "「～してはいけない」という否定命令文の形は？",
    choices: ["Don't + 原形", "No + 原形", "Not + 原形", "Never + 原形"],
    correct: "Don't + 原形",
    explanation: "【例文】Don't be late.\n禁止を表す場合、文頭に Don't（または Never）を置き、動詞の原形を続けます。"
  },
  {
    id: 146,
    category: "文法の形",
    question: "「彼は親切ですね？」と念を押す付加疑問文は He is kind, ... の後どう続く？",
    choices: ["isn't he?", "is he?", "doesn't he?", "didn't he?"],
    correct: "isn't he?",
    explanation: "【例文】He is kind, isn't he?\n前の文が肯定なら、付加疑問は否定形にします。be動詞なら be動詞を使います。"
  },
  {
    id: 147,
    category: "文法の形",
    question: "「行きましょう」という Let's go の付加疑問文は？",
    choices: ["shall we?", "will you?", "don't we?", "can we?"],
    correct: "shall we?",
    explanation: "【例文】Let's go, shall we?\nLet's ... の文に対する付加疑問は、慣用的に shall we? を使います。"
  },
  {
    id: 148,
    category: "文法の形",
    question: "「窓を開けてくれませんか」という命令文 Open the window につける付加疑問は？",
    choices: ["will you?", "shall we?", "don't you?", "aren't you?"],
    correct: "will you?",
    explanation: "【例文】Open the window, will you?\n命令文の付加疑問は、肯定・否定にかかわらず will you?（または won't you?）を使います。"
  },
  {
    id: 149,
    category: "文法の形",
    question: "「～があります」を表す There is ... 構文の本当の主語はどこ？",
    choices: ["be動詞の後ろ", "There", "文頭", "なし"],
    correct: "be動詞の後ろ",
    explanation: "【例文】There is a book on the desk.\nThere は仮の主語で、本当の主語（a book）は動詞の後ろに来ます（倒置）。"
  },
  {
    id: 150,
    category: "文法の形",
    question: "「～しませんか？（勧誘）」を表す Why don't you ...? と同じ意味の表現は？",
    choices: ["How about ...?", "What if ...?", "Why not ...?", "上記すべて"],
    correct: "上記すべて",
    explanation: "【例文】Why don't you join us?\n相手を誘ったり提案したりする表現には、Why don't you...?, How about...?, Why not...? などがあります。"
  },
];
