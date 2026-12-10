const NATIONAL_CHOICES = ['国会', '内閣', '裁判所', '天皇'];
const LOCAL_CHOICES = ['国', '県', '市町村'];

const rawQuestions = [
  // 国会
  { id: 'n01', track: 'national', answer: '国会', prompt: '国の法律を制定するのは？', hint: '衆議院と参議院の二つの議院が話し合うよ。', explanation: '国会は、国の唯一の立法機関。法律を審議し、決める役割があるよ。' },
  { id: 'n02', track: 'national', answer: '国会', prompt: '国の予算を審議し、議決するのは？', hint: '税金の使い道を話し合って決めるところだよ。', explanation: '内閣が作った予算案を、国会が審議して議決するよ。' },
  { id: 'n03', track: 'national', answer: '国会', prompt: '内閣総理大臣を指名するのは？', hint: '国民が選挙で選んだ議員が集まるところだよ。', explanation: '国会が内閣総理大臣を指名し、その人を天皇が任命するよ。' },
  { id: 'n04', track: 'national', answer: '国会', prompt: '内閣が結んだ条約を承認するのは？', hint: '内閣の仕事をチェックする役割もあるよ。', explanation: '条約を結ぶのは内閣。国として承認する手続には国会が関わるよ。' },
  { id: 'n05', track: 'national', answer: '国会', prompt: '国の政治について調べ、証人の出席などを求めるのは？', hint: '「国政調査権」をもつ機関だよ。', explanation: '国会には国政調査権があり、国の政治を調べることができるよ。' },
  { id: 'n06', track: 'national', answer: '国会', prompt: '衆議院と参議院で構成されているのは？', hint: '国の立法を担当する機関だよ。', explanation: '国会は、衆議院と参議院の二つの議院で構成されているよ。' },
  { id: 'n07', track: 'national', answer: '国会', prompt: '憲法改正の案を発議するのは？', hint: '憲法の改正には、議員の賛成と国民投票が必要だよ。', explanation: '憲法改正の発議をするのは国会。その後、国民投票で決めるよ。' },
  { id: 'n08', track: 'national', answer: '国会', prompt: '内閣が提出した法律案を審議し、可決・否決するのは？', hint: '法律を決める「立法」の機関だよ。', explanation: '法律案を審議して、法律として成立させるかを決めるのは国会だよ。' },

  // 内閣
  { id: 'n09', track: 'national', answer: '内閣', prompt: '国の行政を担当し、政治を実際に進めるのは？', hint: '内閣総理大臣と国務大臣で組織されるよ。', explanation: '内閣は行政権を担当し、法律や予算に基づいて国の仕事を進めるよ。' },
  { id: 'n10', track: 'national', answer: '内閣', prompt: '法律に基づいて、国の仕事を実行するのは？', hint: '法律を「つくる」機関ではなく、実行する機関だよ。', explanation: '法律をつくるのは国会。法律に基づいて行政を行うのは内閣だよ。' },
  { id: 'n11', track: 'national', answer: '内閣', prompt: '国の予算案を作成し、国会に提出するのは？', hint: '予算案をつくるところと、議決するところは別だよ。', explanation: '予算案を作成して国会に提出するのは内閣。議決するのは国会だよ。' },
  { id: 'n12', track: 'national', answer: '内閣', prompt: '外国との交渉など、国の外交を進めるのは？', hint: '外国との関係を実際に担当する行政の機関だよ。', explanation: '外交を行うのは内閣。条約を結ぶときは、国会の承認も必要だよ。' },
  { id: 'n13', track: 'national', answer: '内閣', prompt: '外国と条約を締結するのは？', hint: '締結した条約は、国会の承認が必要になるよ。', explanation: '条約を締結するのは内閣。国会は、その条約を承認する役割をもつよ。' },
  { id: 'n14', track: 'national', answer: '内閣', prompt: '法律を実施するために、政令を定めるのは？', hint: '行政を担当する機関の仕事だよ。', explanation: '内閣は、憲法や法律を実施するために政令を定めることができるよ。' },
  { id: 'n15', track: 'national', answer: '内閣', prompt: '国の各省庁など、行政機関を指揮・監督するのは？', hint: '行政の仕事をまとめて進める機関だよ。', explanation: '内閣は行政各部を指揮・監督し、国の仕事を進めるよ。' },
  { id: 'n16', track: 'national', answer: '内閣', prompt: '内閣を代表して、議案を国会に提出するのは？', hint: '内閣総理大臣が代表して行う仕事だよ。', explanation: '内閣総理大臣は内閣を代表して、議案を国会に提出するよ。' },

  // 裁判所
  { id: 'n17', track: 'national', answer: '裁判所', prompt: '法律上の争いについて、裁判を行うのは？', hint: '国会や内閣とは別に、司法を担当するところだよ。', explanation: '裁判所は、法律に基づいて争いを解決する役割をもつよ。' },
  { id: 'n18', track: 'national', answer: '裁判所', prompt: '刑事事件で、被告人が有罪か無罪かを判断するのは？', hint: '証拠などを調べて判決を出すところだよ。', explanation: '刑事裁判で有罪か無罪かを判断するのは裁判所だよ。' },
  { id: 'n19', track: 'national', answer: '裁判所', prompt: 'お金の貸し借りなど、個人や会社の争いを裁判するのは？', hint: '民事裁判を担当するところだよ。', explanation: '民事裁判では、裁判所が法律に基づいて争いを解決するよ。' },
  { id: 'n20', track: 'national', answer: '裁判所', prompt: '法律や命令が憲法に違反していないかを判断するのは？', hint: '「違憲審査権」をもつ機関だよ。', explanation: '裁判所には、法律などが憲法に違反していないかを判断する権限があるよ。' },
  { id: 'n21', track: 'national', answer: '裁判所', prompt: '日本の「司法権」を担当するのは？', hint: '立法・行政と並ぶ、三つの権力の一つだよ。', explanation: '国会は立法、内閣は行政、裁判所は司法を担当するよ。' },
  { id: 'n22', track: 'national', answer: '裁判所', prompt: '上級の裁判所が、下級の裁判所の判決を審査するのは？', hint: '控訴や上告を受けて判断するところだよ。', explanation: '裁判所には複数の段階があり、上級の裁判所が判断を見直すことがあるよ。' },
  { id: 'n23', track: 'national', answer: '裁判所', prompt: '法律を具体的な事件に当てはめ、判決を出すのは？', hint: '法律をつくるのではなく、事件に適用するところだよ。', explanation: '裁判所は法律を解釈し、具体的な事件について判断するよ。' },

  // 天皇
  { id: 'n24', track: 'national', answer: '天皇', prompt: '国会で成立した法律を、内閣の助言と承認を受けて公布するのは？', hint: '法律を決めるのは国会。公布は憲法で定められた国事行為だよ。', explanation: '法律をつくるのは国会。天皇は内閣の助言と承認を受けて法律を公布するよ。' },
  { id: 'n25', track: 'national', answer: '天皇', prompt: '国会が指名した内閣総理大臣を任命するのは？', hint: '国会が「指名」し、別の人が「任命」するよ。', explanation: '国会が内閣総理大臣を指名し、天皇が任命するよ。' },
  { id: 'n26', track: 'national', answer: '天皇', prompt: '内閣が指名した最高裁判所長官を任命するのは？', hint: '内閣が「指名」し、憲法上の国事行為として任命するよ。', explanation: '内閣が最高裁判所長官を指名し、天皇が任命するよ。' },
  { id: 'n27', track: 'national', answer: '天皇', prompt: '内閣の助言と承認を受けて、国会を召集するのは？', hint: '国事行為の一つとして、国会を開く手続を行うよ。', explanation: '天皇が国会を召集する国事行為を行うよ。内閣の助言と承認が必要だよ。' },
  { id: 'n28', track: 'national', answer: '天皇', prompt: '外国の大使や公使を接受するのは？', hint: '外交の方針を決めるのではなく、国事行為として行うよ。', explanation: '外国の大使や公使を接受することは、天皇の国事行為の一つだよ。' },
  { id: 'n29', track: 'national', answer: '天皇', prompt: '憲法で定められた国の儀式を行うのは？', hint: '政治の方針を決める仕事ではないよ。', explanation: '天皇は国の儀式など、憲法で定められた国事行為を行うよ。' },
  { id: 'n30', track: 'national', answer: '天皇', prompt: '国会議員の総選挙の施行を公示するのは？', hint: '憲法第7条に定められた国事行為だよ。', explanation: '国会議員の総選挙の施行を公示することは、天皇の国事行為だよ。' },
  { id: 'n31', track: 'national', answer: '天皇', prompt: '日本国と日本国民統合の「象徴」とされているのは？', hint: '憲法の第一条に書かれているよ。', explanation: '天皇は日本国および日本国民統合の象徴。国政に関する権能はもたないよ。' },

  // 国・県・市町村
  { id: 'l01', track: 'local', answer: '国', prompt: '外国との外交を進めるのは、どの段階の政治？', hint: '日本全体を代表して、外国と交渉する仕事だよ。', explanation: '外交は国の仕事。実際に外交を行うのは内閣だよ。' },
  { id: 'l02', track: 'local', answer: '国', prompt: '日本全体の防衛を担うのは？', hint: '一つの市や県だけではなく、国全体を守る仕事だよ。', explanation: '国の安全を守る防衛は、国が担う仕事だよ。' },
  { id: 'l03', track: 'local', answer: '国', prompt: '全国に共通する年金制度の基本を定めるのは？', hint: '全国共通の制度を整える仕事だよ。', explanation: '年金制度の基本的な仕組みは、国が定めるよ。' },
  { id: 'l04', track: 'local', answer: '国', prompt: '全国で共通する税の基本的な制度を定めるのは？', hint: '日本全体で共通する仕組みだよ。', explanation: '税の基本的な制度や法律は国が定めるよ。' },
  { id: 'l05', track: 'local', answer: '国', prompt: '全国規模の高速道路や国道の整備を進めるのは？', hint: '広い地域をつなぐ、国全体の交通網に関わる仕事だよ。', explanation: '全国規模の交通網の整備は国の役割。道路によって管理者は異なるよ。' },
  { id: 'l06', track: 'local', answer: '国', prompt: '全国で共通して使う法律をつくるのは、どの段階の政治？', hint: '国会が法律をつくるよ。', explanation: '法律をつくるのは国の仕事。国会が立法を担当するよ。' },

  { id: 'l07', track: 'local', answer: '県', prompt: '県道を整備し、管理するのは？', hint: '市町村の区域をこえて、広い地域をつなぐ道路だよ。', explanation: '県道は、原則として都道府県が整備・管理するよ。' },
  { id: 'l08', track: 'local', answer: '県', prompt: '県立高校を設置し、運営するのは？', hint: '「県立」と名前についている学校だよ。', explanation: '県立高校は、都道府県が設置・運営するよ。' },
  { id: 'l09', track: 'local', answer: '県', prompt: 'いくつもの市町村にまたがる課題を調整するのは？', hint: '市町村より広い範囲を担当する自治体だよ。', explanation: '県は広域自治体として、市町村をこえる仕事や連絡調整を担うよ。' },
  { id: 'l10', track: 'local', answer: '県', prompt: '県内全体の産業や農業を広く支援するのは？', hint: '一つの市だけでなく、県内の広い地域が対象だよ。', explanation: '県は広い地域を対象に、産業や農業の振興を進めるよ。' },
  { id: 'l11', track: 'local', answer: '県', prompt: '県内の広い地域で、救急医療の体制を整えるのは？', hint: '複数の市町村に関わる医療の仕組みだよ。', explanation: '広い地域にまたがる医療体制の整備は、県が担うことがあるよ。' },
  { id: 'l12', track: 'local', answer: '県', prompt: '県立の特別支援学校を設置・運営するのは？', hint: '学校名に「県立」とつく場合を考えよう。', explanation: '県立の学校は、都道府県が設置・運営するよ。' },
  { id: 'l13', track: 'local', answer: '県', prompt: '県が管理する河川や港など、広い地域の基盤を整えるのは？', hint: '複数の市町村に関係する仕事だよ。', explanation: '広域に関わる河川や港などの整備は、県が担う仕事の一つだよ。' },

  { id: 'l14', track: 'local', answer: '市町村', prompt: '家庭から出るごみを集め、処理するのは？', hint: '住んでいる人の毎日の生活に近い仕事だよ。', explanation: '家庭ごみの収集・処理は、基本的に市町村が担うよ。' },
  { id: 'l15', track: 'local', answer: '市町村', prompt: '住民票を発行する窓口があるのは？', hint: '引っこしなど、住民の身近な手続をするところだよ。', explanation: '住民登録や住民票の発行は、市区町村の仕事だよ。' },
  { id: 'l16', track: 'local', answer: '市町村', prompt: '市町村立の小学校・中学校を設置し、運営するのは？', hint: '「市立」「町立」「村立」とつく学校だよ。', explanation: '小・中学校の設置や運営は、基本的に市町村が担うよ。' },
  { id: 'l17', track: 'local', answer: '市町村', prompt: '市道や町道など、地域の道路を整備・管理するのは？', hint: '県道よりも、住んでいる地域に近い道路だよ。', explanation: '市町村道は、その市町村が整備・管理するよ。' },
  { id: 'l18', track: 'local', answer: '市町村', prompt: '市立図書館を運営するのは？', hint: '「市立」とつく施設だよ。', explanation: '市立図書館は、市が設置・運営する施設だよ。' },
  { id: 'l19', track: 'local', answer: '市町村', prompt: '市の公園を整備し、管理するのは？', hint: '住民が身近に使う公園のことだよ。', explanation: '市町村が管理する公園は、その市町村が整備・管理するよ。' },
  { id: 'l20', track: 'local', answer: '市町村', prompt: '引っこしをしたとき、転入・転出の届け出を受け付けるのは？', hint: '市役所や町村役場で行う手続だよ。', explanation: '転入・転出などの住民登録の手続は、市区町村の仕事だよ。' },
  { id: 'l21', track: 'local', answer: '市町村', prompt: '出生届や婚姻届など、戸籍の届け出を受け付けるのは？', hint: '住民の暮らしに身近な役場の窓口だよ。', explanation: '戸籍に関する手続は、基本的に市区町村が受け付けるよ。' },
  { id: 'l22', track: 'local', answer: '市町村', prompt: '市が運営する保育所の入所手続を行うのは？', hint: '地域の子育てを支える身近な窓口だよ。', explanation: '市町村は、保育や子育てに関する身近な行政サービスを担うよ。' },
  { id: 'l23', track: 'local', answer: '市町村', prompt: '市が管理するごみ処理施設の運営を行うのは？', hint: '家庭ごみの収集とつながる仕事だよ。', explanation: '一般廃棄物の処理は、基本的に市町村が担うよ。' },
  // 災害時の国・県・市町村
  { id: 'l24', track: 'local', answer: '県', prompt: '自衛隊の災害派遣を要請するのは？', hint: '市町村長は、県の知事に「要請してほしい」と頼むことができるよ。', explanation: '自衛隊の災害派遣は、都道府県知事が防衛大臣に要請するよ。市町村長は、知事に要請を求めることができるよ。' },
  { id: 'l25', track: 'local', answer: '市町村', prompt: '避難所を開設し、運営するのは？', hint: '学校や公民館など、身近な施設が避難所になるよ。', explanation: '避難所は、市町村が指定し、災害のときに開設して運営するよ。' },
  { id: 'l26', track: 'local', answer: '市町村', prompt: '避難指示を出して、住民に避難を呼びかけるのは？', hint: '町の様子をいちばんよく知っているのは、身近な役場だよ。', explanation: '避難指示は、市町村長が出すよ。災害の危険があるとき、住民に避難を指示するよ。' },
  { id: 'l27', track: 'local', answer: '県', prompt: '災害救助法の適用を決めるのは？', hint: '国が決めるのではなく、被害の状況をまとめる県が決めるよ。', explanation: '災害救助法の適用は、都道府県知事が決めるよ。食事や避難所の提供などの救助が行われるよ。' },
  { id: 'l28', track: 'local', answer: '国', prompt: '大きな災害のとき、国全体の対策をまとめる本部を置くのは？', hint: '内閣総理大臣が、国の対策の中心になる本部を置くよ。', explanation: '国全体の対策をまとめる「非常災害対策本部」は、内閣総理大臣が置くよ。国の災害対策をまとめて進めるよ。' },
  { id: 'l29', track: 'local', answer: '国', prompt: '被害がとても大きかった地域を、国が特別に指定するのは？', hint: '国の財政の助けが大きくなる、特別な指定だよ。', explanation: '被害がとても大きい災害は、国が「激甚災害」に指定するよ。指定されると、復旧のための国のお金の助けが大きくなるよ。' },
  { id: 'l30', track: 'local', answer: '市町村', prompt: '家が壊れたことを証明する書類を出すのは？', hint: '住んでいるまちの役場で、被害を調査して出すよ。', explanation: '家が壊れたことを証明する「罹災証明書」は、市町村が出すよ。家の被害の程度を調べて証明するよ。' },
  { id: 'l31', track: 'local', answer: '国', prompt: '大雨や地震の警報を出すのは？', hint: '全国の天気や地震を見ている国の機関だよ。', explanation: '気象警報を出すのは、気象庁（国）だよ。市町村は、その情報をもとに避難指示を出すよ。' },
  { id: 'l32', track: 'local', answer: '市町村', prompt: '火を消したり、人を助けたりする消防の仕事を担うのは？', hint: '消防署は、まちの消防本部が動かしているよ。', explanation: '消防は、基本的に市町村の仕事だよ。消防署や消防団が、火を消したり、人を助けたりするよ。' }
];

export const QUESTIONS = rawQuestions.map((question) => ({
  ...question,
  choices: question.track === 'national' ? NATIONAL_CHOICES : LOCAL_CHOICES
}));

export const MODES = {
  national: { title: '国のしくみ', subtitle: '国会・内閣・裁判所・天皇', description: '国の政治を動かす4つの機関を見きわめる。', tag: 'NATIONAL SYSTEM' },
  local: { title: '地方のしごと', subtitle: '国・県・市町村', description: '仕事の広さから、担当する自治体を見きわめる。', tag: 'LOCAL GOVERNMENT' },
  mix: { title: '総合ミックス', subtitle: '国のしくみ × 地方のしごと', description: 'ジャンルをまたいで、テンポよく判断する。', tag: 'ALL MISSIONS' }
};
