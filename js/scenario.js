/**
 * scenario.js — 全7日分・3ヒロイン・5エンディングのシナリオデータ
 *
 * 【後から編集・拡張しやすい外出し設計】
 * - 各セリフオブジェクトの形式:
 *   { speaker: 'rin'|'reika'|'fuwa'|'takaya'|'narration',
 *     expr?: 'normal'|'smile'|'shy'|'surprise',
 *     text: 'セリフ本文',
 *     voice?: 'ファイル名.mp3',
 *     fx?: 'shake'|'stumble'|'flash'|'hearts'|'hop' }
 * - voice に指定したファイルが assets/voice/ にあれば再生し、未配置時は自動で代替再生されます。
 */
(function (global) {
  'use strict';

  const HEROINES = {
    rin: {
      id: 'rin',
      name: '天宮 凛',
      kana: 'あまみや りん',
      role: '元気いっぱいボクっ子新米ナース',
      shortDesc: '小柄で童顔な22歳。少し生意気だけど情に厚い！',
      color: '#ff8a2b',
      subColor: '#ffd166',
      emoji: '🍊'
    },
    reika: {
      id: 'reika',
      name: '黒崎 麗華',
      kana: 'くろさき れいか',
      role: 'クール＆ドSなベテラン主任ナース',
      shortDesc: '色気と知性あふれる主任。冷たくイジる裏に優しさも…？',
      color: '#8e2a6b',
      subColor: '#e06da8',
      emoji: '🍷'
    },
    fuwa: {
      id: 'fuwa',
      name: '白石 ふわ',
      kana: 'しらいし ふわ',
      role: '天然おっちょこちょい癒やし系ナース',
      shortDesc: '抜群のスタイルとふわふわ笑顔。毎度ハプニング続出！？',
      color: '#f472b6',
      subColor: '#7dd3fc',
      emoji: '🌸'
    }
  };

  const GROWTH_STAGES = [
    {
      stage: 1,
      minScore: 0,
      shortTag: '子ども姿 1/4',
      name: 'ちびっ子形態（推定6歳）',
      image: 'protagonist_stage1.png',
      desc: '奇病の副作用で体はちっちゃな子どもサイズ！ ぶかぶかパジャマで必死にステップ中。'
    },
    {
      stage: 2,
      minScore: 25,
      shortTag: '少年姿 2/4',
      name: '少年形態（推定14歳）',
      image: 'protagonist_stage2.png',
      desc: '女の子とのときめきで少し背が伸びた！ ステップのキレもグッとアップ！'
    },
    {
      stage: 3,
      minScore: 50,
      shortTag: '青年姿 3/4',
      name: '青年一歩手前（推定18歳）',
      image: 'protagonist_stage2.png',
      desc: 'かなり元の姿に近づいてきた！ ナースたちも急にカッコよくなった姿にドキッ！？'
    },
    {
      stage: 4,
      minScore: 75,
      shortTag: '大人復活 4/4',
      name: '大人の加藤隆矢（完全復活！）',
      image: 'protagonist_stage3.png',
      desc: 'ときめきの絆が奇病を打ち破った！ 凛々しい本来の大人の姿へ完全復帰！！'
    }
  ];

  const PROLOGUE = [
    {
      speaker: 'narration',
      location: '特別病棟 302号室',
      text: '——これは、とある一人の男が「リズム」と「愛」の狭間で戦った、奇跡の7日間の記録である。'
    },
    {
      speaker: 'takaya',
      text: '「イチ、ニッ、サン、シッ……！ はぁ、はぁ……ステップを止めたら心拍が落ちるうえに、なんでオレの体まで子どもサイズに縮んでんだよぉ！！」',
      fx: 'hop'
    },
    {
      speaker: 'narration',
      text: '主人公・加藤 隆矢（かとう たかや）。原因不明の奇病『リズム・ストップ症候群』により、体が子どもサイズに縮んでしまったまま特別病棟へ緊急入院！ しかも一定のリズム運動を刻み続けないとバイタルが急低下してしまう！'
    },
    {
      speaker: 'takaya',
      text: '「主治医いわく『女の子との強いときめきで、少しずつ元の“大人の姿”に戻っていくはず』だって……！？ 手持ちの『活力サプリ』4個を駆使して、必ず元の姿に戻るぞ！」'
    },
    {
      speaker: 'narration',
      text: 'そんな隆矢の前に現れる、個性豊かな3人のナースたち——。最初は爆笑のドタバタ、やがて体も心も成長して涙あふれる感動の7日間が今、幕を開ける！'
    }
  ];

  // 朝の導入テキスト（日ごとに少しずつ雰囲気が変わる）
  const MORNING_INTROS = {
    1: [
      {
        speaker: 'narration',
        location: '特別病棟 302号室（朝）',
        text: '【1日目の朝】さわやかな朝日が病室に差し込む。ベッドの脇で軽快なサイドステップを刻む隆矢のもとへ、朝の回診の時間がやってきた。'
      },
      {
        speaker: 'takaya',
        text: '「よし、入院初日！ リズムを切らさずに、今日担当してもらうナースさんを決めよう！」'
      }
    ],
    2: [
      {
        speaker: 'narration',
        location: '特別病棟 302号室（朝）',
        text: '【2日目の朝】昨日のドタバタでふくらはぎが早くもパンパンだ。それでも隆矢の足は勝手にBPM128を刻み続けている。'
      },
      {
        speaker: 'takaya',
        text: '「筋肉痛すらビートに変えてみせる……！ 今日の担当はどのナースさんにしようかな？」'
      }
    ],
    3: [
      {
        speaker: 'narration',
        location: '特別病棟 302号室（朝）',
        text: '【3日目の朝】病棟の生活にも少しずつ慣れてきた。ナースさんたちのことも、ただの賑やかな人たちじゃない気がしてきたぞ。'
      },
      {
        speaker: 'takaya',
        text: '「今日は誰ともっと話してみようかな。よし、朝の回診コールだ！」'
      }
    ],
    4: [
      {
        speaker: 'narration',
        location: '特別病棟 302号室（朝）',
        text: '【4日目の朝】入院生活も折り返し地点。窓の外の桜並木を眺めながら、隆矢は今日も軽やかにボックスステップを踏んでいた。'
      },
      {
        speaker: 'takaya',
        text: '「折り返しの4日目！ 活力サプリの残りも意識しつつ、今日も全力でいこう！」'
      }
    ],
    5: [
      {
        speaker: 'narration',
        location: '特別病棟 302号室（朝）',
        text: '【5日目の朝】主治医から「あと3日で最終リズム検診。うまくいけば退院できる」と告げられた。嬉しいはずなのに、胸の奥が少しだけチクリとする。'
      },
      {
        speaker: 'takaya',
        text: '「あと少しで退院か……。みんなと過ごせる時間を、大事にしたいな。」'
      }
    ],
    6: [
      {
        speaker: 'narration',
        location: '特別病棟 302号室（朝）',
        text: '【6日目の朝】明日はいよいよ最終日。ふざけ合っていた初日が遠い昔のように感じるほど、この病室には大切な思い出が詰まっていた。'
      },
      {
        speaker: 'takaya',
        text: '「今日会いたい人は……もう、心の中で決まってる気がする。」'
      }
    ],
    7: [
      {
        speaker: 'narration',
        location: '特別病棟 302号室（最終日の朝）',
        text: '【最終日・7日目の朝】ついに退院判定の朝が来た。バイタルモニターの電子音が、今日はいつもより真っ直ぐに響いている。'
      },
      {
        speaker: 'takaya',
        text: '「最後の1日……悔いのないように、全力のステップで想いを伝えるぞ！」'
      }
    ]
  };

  // 朝にナースを選んだ直後のひとこと
  const MORNING_GREETINGS = {
    rin: {
      voice: 'rin_morning.mp3',
      expr: 'pose_guts',
      text: '「おっ、今日もボクをご指名じゃん！ 加藤さん、朝からステップ絶好調だねっ！ ボクに任せなよ！」'
    },
    reika: {
      voice: 'reika_morning.mp3',
      expr: 'wink',
      text: '「あら、また私を呼んだのですか？ ふふ、よほど私の厳しいケアが恋しいようですわね、加藤さん。」'
    },
    fuwa: {
      voice: 'fuwa_morning.mp3',
      expr: 'pose_cheer',
      text: '「わぁ〜、加藤さんおはようございますぅ！ 今日もわたしにお手伝いさせてくれるんですねっ、えへへ♪」'
    }
  };

  /**
   * 昼の個別イベント（全3ヒロイン × 7日分）
   * 1〜2日目はフル尺のコメディ掛け合い、3〜5日目は距離が縮まる展開、6〜7日目は感動のクライマックス！
   */
  const NOON_EVENTS = {
    rin: {
      1: {
        location: '特別病棟 302号室（昼・バイタル測定）',
        intro: [
          {
            speaker: 'rin',
            expr: 'pose_panic',
            voice: 'rin_d1_01.mp3',
            text: '「ちょ、ちょっと待って加藤さん！ 体温計くわえたままムーンウォークしないでよ！！ 測れないじゃん！！」',
            fx: 'shake'
          },
          {
            speaker: 'takaya',
            text: '「むぐぐ……っ！（止まったらバイタルが落ちるんだ、天宮さん……！）」'
          },
          {
            speaker: 'rin',
            expr: 'smile',
            voice: 'rin_d1_02.mp3',
            text: '「あははっ！ なにその必死な顔、めっちゃウケるんだけど！ ……あ、ゴホン！ ボクはプロのナースなんだから笑っちゃダメだよね！」'
          },
          {
            speaker: 'rin',
            expr: 'pose_work',
            voice: 'rin_d1_03.mp3',
            text: '「でもさ、正直びっくりしたよ。本当に1秒もリズム止められないんだね。ボク、新米だからこういう珍しい患者さん初めてなんだ。」'
          },
          {
            speaker: 'narration',
            text: '小柄な身体で一生懸命カルテを抱える凛。生意気そうに見えて、瞳はとても真面目だ。'
          }
        ],
        talkChoice: {
          prompt: '天宮 凛にどう返す？',
          options: [
            {
              label: '「新米でも天宮さんが一番頼もしいよ！」',
              affection: 10,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'shy',
                  voice: 'rin_d1_04.mp3',
                  text: '「なっ……！ い、いきなりストレートなこと言うじゃん！ べ、別に嬉しくなんかないし！ ……ちょっぴりだけだし！」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「せっかくだし一緒にステップ踏む？」',
              affection: 5,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'wink',
                  voice: 'rin_d1_05.mp3',
                  text: '「はぁ！？ ボクが踊ったら主任に怒られるじゃん！ ……まぁ、ちょっとくらいなら付き合ってあげてもいいけど？」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'rin',
            expr: 'surprise',
            voice: 'rin_d1_06.mp3',
            text: '「あっ、ヤバい！ 血圧計のチューブが加藤さんの足に絡まりそう！！ このままじゃリズムが止まるよ！」',
            fx: 'shake'
          },
          {
            speaker: 'takaya',
            text: '「まずい、足がもつれてきた……！ ここで『活力サプリ』を使って華麗にかわすか、それとも温存するか！？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「くらえ、華麗なる反復横跳びターーン！！ チューブなんて一ミリも触れさせねぇぜ！！」',
            fx: 'flash'
          },
          {
            speaker: 'rin',
            expr: 'fever',
            voice: 'rin_d1_s1.mp3',
            text: '「うそっ、すっごいキレ！！ プロのダンサーみたいじゃん！！ しかも血圧まで完璧な正常値！？」',
            fx: 'hearts'
          },
          {
            speaker: 'rin',
            expr: 'pose_highfive',
            voice: 'rin_d1_s2.mp3',
            text: '「……なんか加藤さん、変な病気なのにちょっとカッコよく見えちゃったじゃん！ ほらハイタッチ！ 責任とってよねっ！」'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「うおっ、足がもつれたぁぁぁ！！ どてっ！！」',
            fx: 'stumble'
          },
          {
            speaker: 'rin',
            expr: 'pose_panic',
            voice: 'rin_d1_f1.mp3',
            text: '「きゃあーっ！ 加藤さん、スリッパ飛んでボクのナースキャップに直撃したじゃん！！」'
          },
          {
            speaker: 'rin',
            expr: 'relief',
            voice: 'rin_d1_f2.mp3',
            text: '「もう、ドジだなぁ……。ほら、手貸して！ ボクがリズム数えてあげるから、ゆっくり立て直しなよ！」'
          }
        ]
      },
      2: {
        location: '病院の屋上テラス（昼・リハビリ）',
        intro: [
          {
            speaker: 'rin',
            expr: 'pose_guide',
            voice: 'rin_d2_01.mp3',
            text: '「はい、屋上リハビリのお時間だよー！ 病室にこもってばっかじゃ気が滅入るでしょ？ ボクの特等席に案内してあげる！」'
          },
          {
            speaker: 'takaya',
            text: '「おお、風が気持ちいいな！ ……おっと、気持ちよくてもステップは止められない。ツーステップ、ツーステップ！」'
          },
          {
            speaker: 'rin',
            expr: 'default',
            voice: 'rin_d2_02.mp3',
            text: '「ふふっ、屋上でずっと踊ってる患者さんなんて、この病院の歴史上、加藤さんだけだよ。でもさ、見てるとボクまで元気出てくるんだよね。」'
          },
          {
            speaker: 'rin',
            expr: 'shy',
            voice: 'rin_d2_03.mp3',
            text: '「ボク、背もちっちゃいし童顔だからさ、患者さんに『学生さん？』ってナメられること多くて……。でも加藤さんは最初からちゃんと『天宮さん』って頼ってくれたじゃん。」'
          }
        ],
        talkChoice: {
          prompt: '少し照れくさそうな凛にどう答える？',
          options: [
            {
              label: '「誰よりも患者の気持ちを見てくれる立派なナースだよ」',
              affection: 10,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'shy',
                  voice: 'rin_d2_04.mp3',
                  text: '「……っ！ バカ、そんなこと真顔で言うなよっ！ ほら、目元が熱くなったらボクのキャラじゃないじゃん……！」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「ちっちゃくても声のデカさは病院ナンバーワンだぞ！」',
              affection: 5,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'pout',
                  voice: 'rin_d2_05.mp3',
                  text: '「誰がちっちゃくてうるさいって！？ こら、ステップ踏みながら逃げるなーーっ！」',
                  fx: 'shake'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'narration',
            text: '突如、屋上に強風が吹き抜けた！ 凛の大切な看護メモが宙を舞い、フェンスの外へ飛ばされそうになる！'
          },
          {
            speaker: 'rin',
            expr: 'pose_panic',
            voice: 'rin_d2_06.mp3',
            text: '「あっ！ ボクの勉強ノートが！！ 先輩に教わった大事なメモなのにっ！！」'
          },
          {
            speaker: 'takaya',
            text: '「あの風速……普通のステップじゃ届かない！ サプリを使ってダッシュ＆キャッチを決めるか！？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「リズム加速、BPM180！！ 華麗なるスライディング・キャッチ！！」',
            fx: 'flash'
          },
          {
            speaker: 'rin',
            expr: 'fever',
            voice: 'rin_d2_s1.mp3',
            text: '「……取った！？ うそ、加藤さん、本当にヒーローみたいだったよ……！」',
            fx: 'hearts'
          },
          {
            speaker: 'rin',
            expr: 'pose_guts',
            voice: 'rin_d2_s2.mp3',
            text: '「ありがとうっ！ ボク、加藤さんが退院するまで絶対に一番近くで支えるって決めたから！」'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「待てーっ！ ……あ、足がつったぁぁぁ！ ぐはっ！」',
            fx: 'stumble'
          },
          {
            speaker: 'rin',
            expr: 'surprise',
            voice: 'rin_d2_f1.mp3',
            text: '「わわっ、ノートはフェンスに引っかかって無事だったよ！ それより加藤さんの足っ！ もー、無茶しすぎじゃん！」'
          },
          {
            speaker: 'rin',
            expr: 'relief',
            voice: 'rin_d2_f2.mp3',
            text: '「……でも、ボクのために本気で走ってくれて、ちょっと嬉しかったよ。」'
          }
        ]
      },
      3: {
        location: 'リハビリ室（昼・リズム体操）',
        intro: [
          {
            speaker: 'rin',
            expr: 'pose_dance_step',
            voice: 'rin_d3_01.mp3',
            text: '「じゃーん！ ボクが加藤さんのために特製プレイリスト作ってきたよ！ これに合わせて一緒にリハビリしようじゃん！」'
          },
          {
            speaker: 'takaya',
            text: '「おおっ、アップテンポでめちゃくちゃノリやすい！ 天宮さん、センス最高だな！」'
          }
        ],
        talkChoice: {
          prompt: 'ノリノリの凛に声をかけよう',
          options: [
            {
              label: '「わざわざボクのために選曲してくれたの？ 嬉しいな」',
              affection: 10,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'shy',
                  voice: 'rin_d3_02.mp3',
                  text: '「な、なにボクの口調マネしてんのさっ！ ……昨夜2時間かけて選んだなんて絶対言わないんだから！」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「もうちょっと速い曲もいけるぜ！」',
              affection: 5,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'wink',
                  voice: 'rin_d3_03.mp3',
                  text: '「おっ、強気じゃん！ じゃあBPM150の鬼曲かけちゃうよ！？」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'rin',
            expr: 'pose_panic',
            voice: 'rin_d3_04.mp3',
            text: '「うわっ、うっかり2倍速ボタン押しちゃった！ 曲が爆速になって止まらないよぉ！！」',
            fx: 'shake'
          },
          {
            speaker: 'takaya',
            text: '「BPM240はヤバいって！！ サプリで超高速ステップに食らいつくか！？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「見せてやる……音速のタップステップだぁぁっ！！」',
            fx: 'flash'
          },
          {
            speaker: 'rin',
            expr: 'pose_dance_jump',
            voice: 'rin_d3_s1.mp3',
            text: '「やばっ、足が見えない！！ 最高に笑ったよ加藤さん！ ボク、こんなに笑ったの久しぶりかもっ！」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「む、無理だ……足がこんがらがってコマみたいに回ってるぅぅ！」',
            fx: 'stumble'
          },
          {
            speaker: 'rin',
            expr: 'relief',
            voice: 'rin_d3_f1.mp3',
            text: '「ごめんごめんっ！ 電源抜いたよ！ ……あはは、でも二人で息切れするのも悪くないね！」'
          }
        ]
      },
      4: {
        location: '談話室（昼・休憩タイム）',
        intro: [
          {
            speaker: 'rin',
            expr: 'serious',
            voice: 'rin_d4_01.mp3',
            text: '「……ねぇ、加藤さん。今日ね、他の病棟で失敗しちゃってさ。ボクってやっぱりナース向いてないのかなぁ……なんて。」'
          },
          {
            speaker: 'takaya',
            text: '「いつも元気な天宮さんが珍しいな。……ほら、オレのステップ見ててくれよ。転びそうでも踏み続けるのがコツなんだぜ。」'
          }
        ],
        talkChoice: {
          prompt: '落ち込む凛をどう励ます？',
          options: [
            {
              label: '「オレが毎日元気でいられるのは天宮さんのおかげだよ」',
              affection: 10,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'shy',
                  voice: 'rin_d4_02.mp3',
                  text: '「……ずるいよ、加藤さん。そんなこと言われたら、また明日から頑張るしかないじゃん……。」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「失敗なんて笑い飛ばして次いこうぜ！」',
              affection: 5,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'relief',
                  voice: 'rin_d4_03.mp3',
                  text: '「ふふっ、加藤さんらしいね！ ありがと、ちょっとスッキリした！」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'takaya',
            text: '「よし、天宮さんを笑顔にするために、とっておきの『元気が出る応援ダンス』を披露してやる！」'
          },
          {
            speaker: 'rin',
            expr: 'surprise',
            voice: 'rin_d4_04.mp3',
            text: '「えっ、ここで！？ 談話室の真ん中で！？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「フレー！ フレー！ あ・ま・み・や！！ 渾身のバク転フィニッシュ風ステップ！！」',
            fx: 'flash'
          },
          {
            speaker: 'rin',
            expr: 'pose_dance_jump',
            voice: 'rin_d4_s1.mp3',
            text: '「あはははっ！ お腹いたいっ！ ……ほんとありがとう、加藤さん。ボク、加藤さんの担当になれてよかったよ。」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「フレー！ フレー！ ……痛っ、テーブルの角に小指ぶつけたぁぁ！」',
            fx: 'stumble'
          },
          {
            speaker: 'rin',
            expr: 'smile',
            voice: 'rin_d4_f1.mp3',
            text: '「ぷっ……あはは！ 患者さんがケガしてどうすんの！ でもおかげで元気出たよ、ありがとね！」'
          }
        ]
      },
      5: {
        location: '特別病棟 302号室（昼・夕立の窓辺）',
        intro: [
          {
            speaker: 'rin',
            expr: 'serious',
            voice: 'rin_d5_01.mp3',
            text: '「あと3日で最終検診なんだってね……。治るのはすっごく嬉しいはずなのに、なんか変な気持ちだよ。」'
          },
          {
            speaker: 'takaya',
            text: '「天宮さん……？ 珍しいな、しんみりしてるじゃないか。」'
          },
          {
            speaker: 'rin',
            expr: 'shy',
            voice: 'rin_d5_02.mp3',
            text: '「だってさ、加藤さんが退院したら、この病室でステップ踏む音も聞こえなくなっちゃうんでしょ……？」'
          }
        ],
        talkChoice: {
          prompt: '切ない表情の凛に何て伝える？',
          options: [
            {
              label: '「退院しても、天宮さんに会いに行く約束をしよう」',
              affection: 10,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'wink',
                  voice: 'rin_d5_03.mp3',
                  text: '「……っ！ ほ、ほんとに！？ じゃあ指切りだよ！ 破ったらボク、加藤さんの家まで回診しに行くからねっ！」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「寂しくなったらまた踊りながら遊びに来るよ！」',
              affection: 5,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'smile',
                  voice: 'rin_d5_04.mp3',
                  text: '「あはは、病院のロビーで踊ったら警備員さん飛んでくるじゃん！ でも……待ってるからね。」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'narration',
            text: '雷鳴が轟き、病室の照明が一瞬チラついた！ 凛が思わず隆矢の袖をぎゅっと掴む。'
          },
          {
            speaker: 'rin',
            expr: 'pose_panic',
            voice: 'rin_d5_05.mp3',
            text: '「ひゃっ！？ か、雷はちょっとだけ苦手なんだよぉ……！」'
          },
          {
            speaker: 'takaya',
            text: '「凛ちゃんを安心させたい……でもリズムも止められない！ サプリで安定した優しいリズムを刻み続けるか！？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「大丈夫、雷の音よりオレの心拍とステップを聞いてな。ほら、1・2・3・4……怖くないだろ？」',
            fx: 'flash'
          },
          {
            speaker: 'rin',
            expr: 'shy',
            voice: 'rin_d5_s1.mp3',
            text: '「……うん。加藤さんの隣にいると、すごく落ち着く。……ねぇ、ボクのこと、『凛』って呼んでくれていいんだよ？」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「だ、大丈夫だぜ……って、うわっ雷デカッ！！ ビクッて足がもつれた！」',
            fx: 'stumble'
          },
          {
            speaker: 'rin',
            expr: 'relief',
            voice: 'rin_d5_f1.mp3',
            text: '「あははっ！ 加藤さんの方がビビってるじゃん！ ……ふふ、おかげで怖いのどっか行っちゃった。」'
          }
        ]
      },
      6: {
        location: '屋上テラス（夕暮れ）',
        intro: [
          {
            speaker: 'rin',
            expr: 'pose_farewell',
            voice: 'rin_d6_01.mp3',
            text: '「明日はいよいよ最終日だね。最初はさ、『なんだこの変なステップ踏んでる人は！』って笑ってたのに……。」'
          },
          {
            speaker: 'rin',
            expr: 'shy',
            voice: 'rin_d6_02.mp3',
            text: '「いつの間にか、加藤さんが苦しくても笑顔でリズム刻んでる姿に、ボクの方が救われてたんだよ。」'
          },
          {
            speaker: 'takaya',
            text: '「凛……。オレだって、最初に笑い飛ばしてくれた凛がいたから、この奇病を前向きに受け入れられたんだ。」'
          }
        ],
        talkChoice: {
          prompt: '夕日に染まる凛へ想いを返そう',
          options: [
            {
              label: '「明日、絶対完治させて、凛に伝えたいことがあるんだ」',
              affection: 10,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'serious',
                  voice: 'rin_d6_03.mp3',
                  text: '「……うんっ！ ボクも、ちゃんと聞くから。絶対に、明日いい結果出そうね！」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「明日も最高の笑顔でゴールしよう！」',
              affection: 5,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'pose_guts',
                  voice: 'rin_d6_04.mp3',
                  text: '「もちろん！ ボクの担当患者なんだから、満点合格以外認めないよ！」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'rin',
            expr: 'pose_dance_step',
            voice: 'rin_d6_05.mp3',
            text: '「よしっ、明日の最終テストに向けてラスト特訓だよ！ 加藤さん、ボクの掛け声についてこれる？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「凛のためならどこまでも踏めるさ！！ 完璧なシンクロステップ、いくぜ！！」',
            fx: 'flash'
          },
          {
            speaker: 'rin',
            expr: 'fever',
            voice: 'rin_d6_s1.mp3',
            text: '「……すごい、バイタルが今までにないくらい安定してる。……明日が来るの、ちょっとだけ楽しみになったよ。」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「はぁ、はぁ……気持ちは100点なんだけど足が……！」',
            fx: 'stumble'
          },
          {
            speaker: 'rin',
            expr: 'relief',
            voice: 'rin_d6_f1.mp3',
            text: '「こらー、無理しすぎ！ 今夜はぐっすり休んで、明日に備えなよ。ボクがずっと見守ってるから。」'
          }
        ]
      },
      7: {
        location: '特別検診室（最終リズムテスト）',
        intro: [
          {
            speaker: 'rin',
            expr: 'serious',
            voice: 'rin_d7_01.mp3',
            text: '「いよいよ最終リズムテストだね。加藤さん……緊張してる？」'
          },
          {
            speaker: 'takaya',
            text: '「最初はただのギャグみたいな奇病だと思ってた。でも今は、凛と出会わせてくれた運命のリズムだと思ってるよ。」'
          },
          {
            speaker: 'rin',
            expr: 'tear',
            voice: 'rin_d7_02.mp3',
            text: '「……っ！ もう、泣かせるようなこと言わないでよ。ナースが泣いたらカッコつかないじゃん……。」'
          }
        ],
        talkChoice: {
          prompt: '最終テスト直前、凛に贈る言葉は？',
          options: [
            {
              label: '「凛がいてくれた7日間、一生の宝物だよ」',
              affection: 10,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'tear',
                  voice: 'rin_d7_03.mp3',
                  text: '「ボクもだよ……！ さぁ、最後のリズム、ボクと一緒に刻んで！」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「よっしゃ、一番カッコいいステップ見せてやる！」',
              affection: 5,
              reply: [
                {
                  speaker: 'rin',
                  expr: 'pose_guts',
                  voice: 'rin_d7_04.mp3',
                  text: '「うんっ！ しっかり目に焼き付けるから、思いっきり決めて！」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'narration',
            text: '検診モニターがカウントダウンを始める。これが7日間の集大成——最後の大一番だ！'
          },
          {
            speaker: 'rin',
            expr: 'pose_dance_step',
            voice: 'rin_d7_05.mp3',
            text: '「いくよ、加藤さん！ 3、2、1……スタート！！」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「これがオレの……感謝と想いのフルステップだぁぁっ！！」',
            fx: 'flash'
          },
          {
            speaker: 'rin',
            expr: 'tear',
            voice: 'rin_d7_s1.mp3',
            text: '「やった……！ バイタル完全正常！ もう止まっても大丈夫だよ、加藤さん……ううん、隆矢さんっ！！」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「ぐっ……足が限界だ……！ でも最後まで踏み切るぞ……！」',
            fx: 'stumble'
          },
          {
            speaker: 'rin',
            expr: 'relief',
            voice: 'rin_d7_f1.mp3',
            text: '「頑張ったね、加藤さん！ ほら、深呼吸して……結果はこれからだよ！」'
          }
        ]
      }
    },

    reika: {
      1: {
        location: '特別病棟 302号室（昼・主任回診）',
        intro: [
          {
            speaker: 'reika',
            expr: 'pose_cool',
            voice: 'reika_d1_01.mp3',
            text: '「あなたが噂の『リズム・ストップ症候群』の患者様ね。……あら、ご挨拶のあいだも腰を揺らしていらっしゃるの。見ていて飽きませんわ。」'
          },
          {
            speaker: 'takaya',
            text: '「は、はじめまして黒崎主任！ ふざけてるんじゃなくて、本当に止めると心臓がヒュッてなるんです……！」'
          },
          {
            speaker: 'reika',
            expr: 'strict',
            voice: 'reika_d1_02.mp3',
            text: '「ふふっ、必死な言い訳が可愛らしいこと。いいですわ、この私が7日間、あなたの体もリズムも『徹底的に』管理して差し上げます。」'
          },
          {
            speaker: 'narration',
            text: '艶のある声と涼しげな眼差し。ドSな微笑みなのに、なぜか目が離せない不思議な色気がある。'
          }
        ],
        talkChoice: {
          prompt: '黒崎 麗華の挑発にどう返す？',
          options: [
            {
              label: '「主任の厳しい指導、喜んで受けます！」',
              affection: 10,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'wink',
                  voice: 'reika_d1_03.mp3',
                  text: '「あら、素直な子犬ちゃんですこと。気に入りましたわ。特別メニューを組んであげましょうね。」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「あんまりイジメないでくださいね……！」',
              affection: 5,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'smile',
                  voice: 'reika_d1_04.mp3',
                  text: '「イジメるだなんて人聞きの悪い。これは愛あるスパルタ看護ですわよ？」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'reika',
            expr: 'pose_work',
            voice: 'reika_d1_05.mp3',
            text: '「では早速、心音チェックですわ。聴診器を当てますから、ステップは維持しつつ『上半身だけ』ピタッと止めていただけます？」'
          },
          {
            speaker: 'takaya',
            text: '「下半身ダンスで上半身静止ってアイソレーション難易度プロ級なんですけど！？ サプリで体幹を極限まで高めるか！？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「ぬおおおっ！ 下半身は高速ステップ、上半身は銅像のごとくピタッ……！！」',
            fx: 'flash'
          },
          {
            speaker: 'reika',
            expr: 'surprise',
            voice: 'reika_d1_s1.mp3',
            text: '「……あら？ 本当に微動だにしないなんて。しかも心音まで力強く澄んでいるわ。」',
            fx: 'hearts'
          },
          {
            speaker: 'reika',
            expr: 'pose_flustered',
            voice: 'reika_d1_s2.mp3',
            text: '「ふふ……少し見直しましたわ、加藤さん。……あら、私ったら少しドキドキしているのかしら。」'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「あ、あわわ……上半身までグラグラして……おっとっと！」',
            fx: 'stumble'
          },
          {
            speaker: 'reika',
            expr: 'sigh',
            voice: 'reika_d1_f1.mp3',
            text: '「あらあら、もうバテたのですか？ だらしのない姿ですこと。……ほら、支えてあげますから深呼吸なさい。」'
          }
        ]
      },
      2: {
        location: 'ナースステーション前（昼・特別処置）',
        intro: [
          {
            speaker: 'reika',
            expr: 'strict',
            voice: 'reika_d2_01.mp3',
            text: '「加藤さん、昨日のカルテを確認しましたわ。夜中にこっそりステップをサボって、アラームを鳴らしかけたそうね？」'
          },
          {
            speaker: 'takaya',
            text: '「ギクッ！？ い、いや寝返り打っただけなんですって黒崎主任！」'
          },
          {
            speaker: 'reika',
            expr: 'pose_cool',
            voice: 'reika_d2_02.mp3',
            text: '「お仕置き……いえ、再発防止のために今日は私とマンツーマンの体幹トレーニングですわ。逃げられませんわよ？」'
          },
          {
            speaker: 'narration',
            text: 'そう言いつつ、麗華は隆矢のために特製の冷たいスポーツドリンクとタオルをそっと用意してくれていた。'
          }
        ],
        talkChoice: {
          prompt: 'ツンとしながらも気遣ってくれる麗華に一言',
          options: [
            {
              label: '「タオルと飲み物まで……本当はすごく優しいですよね」',
              affection: 10,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'pose_flustered',
                  voice: 'reika_d2_03.mp3',
                  text: '「な……っ！ 勘違いなさらないで。患者の体調管理は主任の義務ですわ。……ほんの少し、気にかけているだけです。」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「スパルタすぎて筋肉が悲鳴を上げてます！」',
              affection: 5,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'wink',
                  voice: 'reika_d2_04.mp3',
                  text: '「ふふ、悲鳴を上げる余裕があるなら、あと10分は続けられますわね。」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'reika',
            expr: 'pose_work',
            voice: 'reika_d2_05.mp3',
            text: '「さぁ、このメトロノームに合わせて3分間ノンストップでステップを踏んでみせて。音を乱したら……お灸を据えますわよ？」'
          },
          {
            speaker: 'takaya',
            text: '「主任の熱い視線が刺さる……！ ここでサプリを投入して完璧なリズムを見せつけるか！？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「カッチ、カッチ……一拍のズレもなし！ 完璧に合わせきってやりましたぜ、主任！！」',
            fx: 'flash'
          },
          {
            speaker: 'reika',
            expr: 'pose_applause',
            voice: 'reika_d2_s1.mp3',
            text: '「……見事ですわ。額の汗、拭いて差し上げます。……じっとしていなさい、こういう時くらい私に甘えてもいいのよ。」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「あ、ズレた……！ 足がガクガクで踏ん張れねぇ……！」',
            fx: 'stumble'
          },
          {
            speaker: 'reika',
            expr: 'sigh',
            voice: 'reika_d2_f1.mp3',
            text: '「やれやれ、仕方ない子ですわね。今日はここまで。……無理をして倒れられたら、私が困りますから。」'
          }
        ]
      },
      3: {
        location: '病院の中庭（昼・散歩）',
        intro: [
          {
            speaker: 'reika',
            expr: 'pose_guide',
            voice: 'reika_d3_01.mp3',
            text: '「たまには外の空気を吸うのも大切ですわ。ほら、日向ぼっこをしながらゆっくりステップを続けなさい。」'
          },
          {
            speaker: 'takaya',
            text: '「黒崎主任もたまには休憩しないと倒れちゃいますよ？ いつも夜遅くまでナースステーションにいるの見えてますから。」'
          },
          {
            speaker: 'reika',
            expr: 'surprise',
            voice: 'reika_d3_02.mp3',
            text: '「あら……そんなところまで見ていたのですか？ 変わった患者様ですこと。」'
          }
        ],
        talkChoice: {
          prompt: '少し驚いた表情の麗華に続けよう',
          options: [
            {
              label: '「頑張り屋な主任のことも、たまにはオレが支えたいです」',
              affection: 10,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'shy',
                  voice: 'reika_d3_03.mp3',
                  text: '「……っ。立場が逆ですわよ、加藤さん。……でも、その言葉、胸に響きましたわ。」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「たまには一緒にコーヒーでも飲みましょうよ！」',
              affection: 5,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'smile',
                  voice: 'reika_d3_04.mp3',
                  text: '「ふふ、あなたが踊りながらコーヒーをこぼさずに飲めるなら、考えてあげますわ。」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'narration',
            text: 'そのとき、中庭のベンチで麗華が手にしていたコーヒーカップが傾き、白衣にかかりそうになる！'
          },
          {
            speaker: 'takaya',
            text: '「あぶないっ！ サプリの瞬発力で華麗にキャッチするか！？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「ナイスキャッチ！ 一滴もこぼさず、リズムも崩さず！！」',
            fx: 'flash'
          },
          {
            speaker: 'reika',
            expr: 'fever',
            voice: 'reika_d3_s1.mp3',
            text: '「……あら。普段はイジめる側の私が、すっかり助けられてしまいましたわね。ありがとう、加藤さん。」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「うおっ、届かない……！ 自分のパジャマでガードだぁ！」',
            fx: 'stumble'
          },
          {
            speaker: 'reika',
            expr: 'pose_flustered',
            voice: 'reika_d3_f1.mp3',
            text: '「まぁ！ 自分の服を盾にするなんて……本当にバカな人。でも、少しキュンとしてしまいましたわ。」'
          }
        ]
      },
      4: {
        location: '特別病棟 302号室（昼・本音）',
        intro: [
          {
            speaker: 'reika',
            expr: 'gentle',
            voice: 'reika_d4_01.mp3',
            text: '「昔、大切な患者様を『もう少し厳しく管理していれば』と悔やんだことがあって……。それから私、わざと冷たく厳しく振る舞うようになったんですの。」'
          },
          {
            speaker: 'takaya',
            text: '「そうだったんですか……。主任の厳しさは、ぜんぶ誰かを守るための優しさだったんですね。」'
          }
        ],
        talkChoice: {
          prompt: '初めて弱みを見せた麗華に何と伝える？',
          options: [
            {
              label: '「今の主任の厳しさも優しさも、全部オレは好きですよ」',
              affection: 10,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'shy',
                  voice: 'reika_d4_02.mp3',
                  text: '「……ずるい人ですわね。そんな真っ直ぐな目で見つめられたら、鎧が剥がれてしまいますわ。」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「オレは絶対に元気になって主任を安心させます！」',
              affection: 5,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'smile',
                  voice: 'reika_d4_03.mp3',
                  text: '「ええ、期待していますわ。……絶対に、笑顔で退院しなさい。」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'reika',
            expr: 'pose_dance_sharp',
            voice: 'reika_d4_04.mp3',
            text: '「さぁ、しんみりするのは終わり。あなたが元気な証拠を、最高のリズムで見せてくださる？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「任せてください！ 主任の不安なんか吹き飛ばすパーフェクトステップです！！」',
            fx: 'flash'
          },
          {
            speaker: 'reika',
            expr: 'pose_applause',
            voice: 'reika_d4_s1.mp3',
            text: '「ふふ……本当に頼もしくなりましたわね。あなたといると、心がとても軽くなりますの。」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「ぐふっ……気合が空回りしてベッドにダイブ……！」',
            fx: 'stumble'
          },
          {
            speaker: 'reika',
            expr: 'sigh',
            voice: 'reika_d4_f1.mp3',
            text: '「くすっ……あはは！ もう、湿っぽい空気を台無しにする天才ですわね、あなたは。」'
          }
        ]
      },
      5: {
        location: '特別病棟 廊下の窓辺（昼）',
        intro: [
          {
            speaker: 'reika',
            expr: 'pose_farewell',
            voice: 'reika_d5_01.mp3',
            text: '「退院の目処が立ちましたわね。主任として喜ぶべきなのに……少しだけ、この302号室が静かになるのが惜しいと思ってしまいました。」'
          },
          {
            speaker: 'takaya',
            text: '「黒崎主任……。退院した後も、またお会いしてもいいですか？」'
          }
        ],
        talkChoice: {
          prompt: '麗華の瞳を見つめて言葉を選ぼう',
          options: [
            {
              label: '「患者とナースじゃなくて、一人の男としてデートに誘いたいです」',
              affection: 10,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'pose_flustered',
                  voice: 'reika_d5_02.mp3',
                  text: '「……まぁ。ずいぶん大胆になりましたこと。……完治したら、考えてあげてもよろしくってよ？」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「また厳しいお説教をもらいに来ますよ！」',
              affection: 5,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'wink',
                  voice: 'reika_d5_03.mp3',
                  text: '「ふふ、本当に懲りない人。でも……歓迎しますわ。」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'reika',
            expr: 'strict',
            voice: 'reika_d5_04.mp3',
            text: '「さぁ、退院テストに向けた高負荷リズムチェックですわ。私にカッコいいところ、見せられますこと？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「見ててください、麗華さん！ 一切ブレない完璧なビートだ！！」',
            fx: 'flash'
          },
          {
            speaker: 'reika',
            expr: 'fever',
            voice: 'reika_d5_s1.mp3',
            text: '「……『麗華さん』だなんて。不意打ちは反則ですわよ、隆矢さん。」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「はぁ、はぁ……ステップがちょっとスローになっちまった……！」',
            fx: 'stumble'
          },
          {
            speaker: 'reika',
            expr: 'gentle',
            voice: 'reika_d5_f1.mp3',
            text: '「焦らなくていいのよ。ほら、肩を貸してあげますから、一緒に歩幅を合わせましょう。」'
          }
        ]
      },
      6: {
        location: '屋上テラス（夕暮れ）',
        intro: [
          {
            speaker: 'reika',
            expr: 'pose_farewell',
            voice: 'reika_d6_01.mp3',
            text: '「最初はね、ただの滑稽な奇病だと思っていたの。でもあなたは一度も腐らず、笑いで周りを照らし続けた。」'
          },
          {
            speaker: 'reika',
            expr: 'gentle',
            voice: 'reika_d6_02.mp3',
            text: '「……気づけば、固く閉じていた私の心のリズムを動かしてくれたのは、あなたでしたわ。」'
          }
        ],
        talkChoice: {
          prompt: '夕暮れの麗華へ想いを伝えよう',
          options: [
            {
              label: '「明日、必ず完治して麗華さんの手を取りに行きます」',
              affection: 10,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'shy',
                  voice: 'reika_d6_03.mp3',
                  text: '「……ええ。楽しみに待っていますわ、私の大事な患者様。」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「最後の仕上げ、ビシッと決めてきます！」',
              affection: 5,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'smile',
                  voice: 'reika_d6_04.mp3',
                  text: '「ふふ、その意気ですわ。私が一番前で見ていますから。」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'reika',
            expr: 'pose_dance_turn',
            voice: 'reika_d6_05.mp3',
            text: '「明日の本番前、私とワルツを踊るつもりでリズムを合わせてみてくださる？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「喜んで！ 麗華さんとなら、どんなリズムでも完璧に刻めます！！」',
            fx: 'flash'
          },
          {
            speaker: 'reika',
            expr: 'fever',
            voice: 'reika_d6_s1.mp3',
            text: '「……素敵。このまま時間が止まればいいのに、なんて初めて思いましたわ。」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「あいたっ、ワルツに慣れてなくて足がもつれた……！」',
            fx: 'stumble'
          },
          {
            speaker: 'reika',
            expr: 'wink',
            voice: 'reika_d6_f1.mp3',
            text: '「ふふ、まだまだお仕置きが足りないようですわね。……続きは退院後にたっぷり教えてあげますわ。」'
          }
        ]
      },
      7: {
        location: '特別検診室（最終リズムテスト）',
        intro: [
          {
            speaker: 'reika',
            expr: 'gentle',
            voice: 'reika_d7_01.mp3',
            text: '「ついに最終日ね。……正直に言いましょう。あなたの隣で過ごしたこの7日間は、私の看護師人生で一番温かな時間でした。」'
          },
          {
            speaker: 'takaya',
            text: '「麗華さん……。あなたが厳しくも優しく見守ってくれたから、ここまで来られました。」'
          }
        ],
        talkChoice: {
          prompt: '最終テスト前、麗華への最後の言葉',
          options: [
            {
              label: '「絶対に完治させて、今度はオレが麗華さんを幸せにします」',
              affection: 10,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'tear',
                  voice: 'reika_d7_02.mp3',
                  text: '「……もう、本番前に泣かせないでくださる？ さぁ、行きなさい、隆矢さん。」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「満点合格で、主任を唸らせてみせます！」',
              affection: 5,
              reply: [
                {
                  speaker: 'reika',
                  expr: 'pose_cool',
                  voice: 'reika_d7_03.mp3',
                  text: '「ええ、最高のパフォーマンスを期待していますわ。」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'reika',
            expr: 'pose_dance_sharp',
            voice: 'reika_d7_04.mp3',
            text: '「最終計測、開始します。さぁ、あなたの生き様を見せてちょうだい！」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「麗華さんへ捧ぐ……奇跡のラスト・リズム！！」',
            fx: 'flash'
          },
          {
            speaker: 'reika',
            expr: 'tear',
            voice: 'reika_d7_s1.mp3',
            text: '「……オールクリア、完全治癒ですわ。おめでとう、隆矢さん。……これからは、私だけのものになってもよろしくて？」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「くっ……足に力が入らない……でも止まるもんか……！」',
            fx: 'stumble'
          },
          {
            speaker: 'reika',
            expr: 'gentle',
            voice: 'reika_d7_f1.mp3',
            text: '「よく耐え抜きましたわ。ほら、私に寄りかかりなさい。結果はもうすぐ出ますわ。」'
          }
        ]
      }
    },

    fuwa: {
      1: {
        location: '特別病棟 302号室（昼・お薬の時間）',
        intro: [
          {
            speaker: 'fuwa',
            expr: 'sleepy',
            voice: 'fuwa_d1_01.mp3',
            text: '「はぁ〜い、加藤さん、お昼のお薬をお持ちしましたよ〜♪ 今日はいいお天気で、なんだか眠くなっちゃいますね〜。」'
          },
          {
            speaker: 'takaya',
            text: '「白石さんありがとう！ ……あ、あの、トレーめちゃくちゃ斜めになってますよ！？」'
          },
          {
            speaker: 'fuwa',
            expr: 'pose_clumsy',
            voice: 'fuwa_d1_02.mp3',
            text: '「あれれ〜！？ またこぼしちゃいました〜！ わわっ、お水がころころ転がって……えへへ、ごめんなさいっ！」',
            fx: 'shake'
          },
          {
            speaker: 'narration',
            text: '抜群のスタイルでふわふわと動くたび、病室の空気が一気にほのぼのする。しかし足元は今、スリップ危険地帯だ！'
          }
        ],
        talkChoice: {
          prompt: 'おっちょこちょいな白石 ふわにどう声をかける？',
          options: [
            {
              label: '「白石さんがいるだけで病室が明るくなるから大丈夫だよ！」',
              affection: 10,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'dreamy',
                  voice: 'fuwa_d1_03.mp3',
                  text: '「ほわぁ……！ そんな優しいこと言ってくれたの、加藤さんが初めてですぅ……！ なんだか胸がぽかぽかします〜！」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「ケガしなくてよかったよ、ゆっくり拭こうね」',
              affection: 5,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'smile',
                  voice: 'fuwa_d1_04.mp3',
                  text: '「えへへ、ありがとうございますぅ！ 加藤さん、踊りながらお掃除手伝ってくれるんですかぁ？ すごいですぅ♪」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'fuwa',
            expr: 'pose_clumsy',
            voice: 'fuwa_d1_05.mp3',
            text: '「あっ！！ 濡れた床でつるっと……きゃあ〜っ、加藤さんのほうに倒れちゃいますぅ〜！！」',
            fx: 'shake'
          },
          {
            speaker: 'takaya',
            text: '「このままじゃ二人とも大クラッシュだ！ サプリを使ってリズムを保ったままお姫様キャッチを決めるか！？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「華麗なるターン＆キャッチ！！ ……おっと、大丈夫か白石さん！？」',
            fx: 'flash'
          },
          {
            speaker: 'fuwa',
            expr: 'fever',
            voice: 'fuwa_d1_s1.mp3',
            text: '「はわわ……っ！ 加藤さん、ステップ踏みながらわたしを抱きとめてくれたんですかぁ……！？ まるで王子様みたいですぅ〜♡」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「うわあああ、オレまで滑ったぁぁ！！ どすーん！！」',
            fx: 'stumble'
          },
          {
            speaker: 'fuwa',
            expr: 'surprise',
            voice: 'fuwa_d1_f1.mp3',
            text: '「あわわっ、ごめんなさいっ！ でも加藤さん、クッションみたいでちょっとフカフカでしたぁ……えへへ♪」'
          }
        ]
      },
      2: {
        location: '病棟の給湯室（昼・特製ハーブティー）',
        intro: [
          {
            speaker: 'fuwa',
            expr: 'pose_work',
            voice: 'fuwa_d2_01.mp3',
            text: '「加藤さん、毎日ステップ頑張ってて疲れちゃいますよね？ わたしが特製の『元気モリモリハーブティー』を淹れてきましたよ〜♪」'
          },
          {
            speaker: 'takaya',
            text: '「おおっ、いい香り！ いただきます……って、ぶほっ！？ し、しょっぱい！？ これ砂糖じゃなくて塩じゃ……！？」',
            fx: 'shake'
          },
          {
            speaker: 'fuwa',
            expr: 'worry',
            voice: 'fuwa_d2_02.mp3',
            text: '「あれれ〜！？ お砂糖と塩の瓶、また間違えちゃいました〜！ ど、どうしよう、わたし本当にドジでダメなナースですよね……。」'
          }
        ],
        talkChoice: {
          prompt: 'しょんぼりしたふわをどうフォローする？',
          options: [
            {
              label: '「ダンスで汗かくから、ちょうどいい塩分補給になったよ！」',
              affection: 10,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'dreamy',
                  voice: 'fuwa_d2_03.mp3',
                  text: '「……っ！ 加藤さん、なんて優しいんですかぁ……！ わたし、嬉しくて涙が出ちゃいそうですぅ！」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「次は一緒に味見しながら作ろうね！」',
              affection: 5,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'pose_cheer',
                  voice: 'fuwa_d2_04.mp3',
                  text: '「はいっ！ 加藤さんと一緒なら、絶対に美味しく作れる気がしますぅ♪」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'fuwa',
            expr: 'pose_clumsy',
            voice: 'fuwa_d2_05.mp3',
            text: '「あわっ、今度は棚の上のタオル山が崩れてきちゃいましたぁ〜！！ 生き埋めになっちゃいますぅ！」',
            fx: 'shake'
          },
          {
            speaker: 'takaya',
            text: '「白石さんがタオルの雪崩に巻き込まれる！ サプリを使って華麗に全部さばき切るか！？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「リズムジャグリング・キャッチ！！ タオル10枚、1ミリも崩さず綺麗に畳んでやったぜ！！」',
            fx: 'flash'
          },
          {
            speaker: 'fuwa',
            expr: 'pose_celebrate',
            voice: 'fuwa_d2_s1.mp3',
            text: '「わぁ〜っ、すごいですぅ！！ 加藤さんのリズムって、みんなを笑顔にする魔法みたいですねっ♪」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「もごもご……二人ともタオルの山にすっぽり埋まっちまった……！」',
            fx: 'stumble'
          },
          {
            speaker: 'fuwa',
            expr: 'shy',
            voice: 'fuwa_d2_f1.mp3',
            text: '「えへへ……でも、タオルの中で加藤さんと近くて、なんだかあったかいですぅ♪」'
          }
        ]
      },
      3: {
        location: '屋上テラス（昼・ピクニック気分）',
        intro: [
          {
            speaker: 'fuwa',
            expr: 'pose_guide',
            voice: 'fuwa_d3_01.mp3',
            text: '「今日はサンドイッチを差し入れに持ってきましたぁ！ ……あ、卵サンドのはずが、ハムを挟み忘れちゃいました〜、えへへ。」'
          },
          {
            speaker: 'takaya',
            text: '「白石さんの手作りなら、パンだけでもご馳走だよ！ もぐもぐ……うん、ふわふわで美味しい！」'
          }
        ],
        talkChoice: {
          prompt: 'にこにこ見守るふわに一言',
          options: [
            {
              label: '「白石さんの笑顔が最高のおかずだよ」',
              affection: 10,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'shy',
                  voice: 'fuwa_d3_02.mp3',
                  text: '「ほぇっ！？ お、おかずだなんて……お顔が真っ赤になっちゃいましたぁ〜！」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「食後のステップも軽やかになりそうだ！」',
              affection: 5,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'pose_cheer',
                  voice: 'fuwa_d3_03.mp3',
                  text: '「ふふっ、じゃあわたしも手拍子で応援しますねっ！ パン、パンッ♪」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'fuwa',
            expr: 'surprise',
            voice: 'fuwa_d3_04.mp3',
            text: '「わぁっ、ハトさんがサンドイッチを狙って急降下してきましたぁ〜！」',
            fx: 'shake'
          },
          {
            speaker: 'takaya',
            text: '「白石さんの特製サンドは渡さない！ サプリで軽快にブロックだ！？」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「華麗なるフェイントステップ！ ハトさん、こっちはダメだぜ！」',
            fx: 'flash'
          },
          {
            speaker: 'fuwa',
            expr: 'pose_dance_hop',
            voice: 'fuwa_d3_s1.mp3',
            text: '「わぁ〜、ハトさんも加藤さんのダンスに見とれて飛んでいきましたよぉ！ すごいですっ♪」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「あっ、パンの耳だけ持っていかれたぁぁ！」',
            fx: 'stumble'
          },
          {
            speaker: 'fuwa',
            expr: 'smile',
            voice: 'fuwa_d3_f1.mp3',
            text: '「えへへ、ハトさんもお腹すいてたのかもですね。わたしの半分、加藤さんにあげますぅ♪」'
          }
        ]
      },
      4: {
        location: '特別病棟 302号室（昼・ふわの秘密）',
        intro: [
          {
            speaker: 'fuwa',
            expr: 'worry',
            voice: 'fuwa_d4_01.mp3',
            text: '「わたしね、昔からすごく不器用で失敗ばかりで……。でも『白石さんが笑ってくれると痛みが和らぐ』って言ってくれたおばあちゃんがいて、ナースになったんです。」'
          },
          {
            speaker: 'takaya',
            text: '「すごく素敵な理由だな。……オレも、白石さんと話してる時が一番、病気のことを忘れられるんだよ。」'
          }
        ],
        talkChoice: {
          prompt: '優しい瞳のふわに気持ちを伝えよう',
          options: [
            {
              label: '「不器用でも、白石さんは世界一優しいナースだよ」',
              affection: 10,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'tear',
                  voice: 'fuwa_d4_02.mp3',
                  text: '「……っ！ ありがとうございますぅ……加藤さんにそう言ってもらえて、ナースになって本当によかったです。」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「その笑顔をずっと守りたくなるな！」',
              affection: 5,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'dreamy',
                  voice: 'fuwa_d4_03.mp3',
                  text: '「えへへ、なんだか恥ずかしいですけど……すっごく嬉しいですぅ♪」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'fuwa',
            expr: 'pose_dance_sway',
            voice: 'fuwa_d4_04.mp3',
            text: '「加藤さんのリズムに合わせて、わたしも応援の歌をうたってみますねっ！ ららら〜♪」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「ふわちゃんの歌声、最高に癒やされる！！ リズムがどんどん軽くなるぞ！！」',
            fx: 'flash'
          },
          {
            speaker: 'fuwa',
            expr: 'fever',
            voice: 'fuwa_d4_s1.mp3',
            text: '「あ……いま『ふわちゃん』って呼んでくれましたぁ？ ……えへへ、もう一回呼んでほしいですぅ♡」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「ふわちゃんの歌声が心地よすぎて……うっかり眠くなってフラついたぁ！」',
            fx: 'stumble'
          },
          {
            speaker: 'fuwa',
            expr: 'sleepy',
            voice: 'fuwa_d4_f1.mp3',
            text: '「あわわっ、子守唄になっちゃいましたかぁ？ ごめんなさいっ、ほらしっかりですよ〜♪」'
          }
        ]
      },
      5: {
        location: '談話室（昼・もうすぐ退院）',
        intro: [
          {
            speaker: 'fuwa',
            expr: 'worry',
            voice: 'fuwa_d5_01.mp3',
            text: '「加藤さん、あと少しで退院できそうなんですね……。嬉しいはずなのに、わたし、なんだか胸がぎゅーってなりますぅ。」'
          },
          {
            speaker: 'takaya',
            text: '「ふわちゃん……。オレもさ、退院してもふわちゃんのドジが見られなくなると思うと、すっごく寂しいよ。」'
          }
        ],
        talkChoice: {
          prompt: 'うるうるした瞳のふわに何と言う？',
          options: [
            {
              label: '「退院したら、今度はお休みの日に二人でお出かけしよう」',
              affection: 10,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'pose_celebrate',
                  voice: 'fuwa_d5_02.mp3',
                  text: '「ほ、ほんとですかぁ！？ わぁいっ！ ぜーったい、おしゃれしてお待ちしてますねっ♡」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「これからもずっと友達でいてくれよな！」',
              affection: 5,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'shy',
                  voice: 'fuwa_d5_03.mp3',
                  text: '「はいっ！ ……でも、できればお友達よりもっと仲良くなれたら嬉しいですぅ。」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'fuwa',
            expr: 'pose_clumsy',
            voice: 'fuwa_d5_04.mp3',
            text: '「あっ！ 嬉しくて飛び跳ねたら、お花の花瓶がグラグラしちゃいましたぁ〜！！」',
            fx: 'shake'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「おっと任せて！ リズムに乗った華麗なワンハンドキャッチ！！」',
            fx: 'flash'
          },
          {
            speaker: 'fuwa',
            expr: 'dreamy',
            voice: 'fuwa_d5_s1.mp3',
            text: '「すごいですぅ……！ 加藤さんが隣にいてくれたら、わたしのドジも全部幸せなハプニングになっちゃいますね♡」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「うわっ、花瓶の水を頭からかぶっちまった……！」',
            fx: 'stumble'
          },
          {
            speaker: 'fuwa',
            expr: 'shy',
            voice: 'fuwa_d5_f1.mp3',
            text: '「きゃあ、ごめんなさいっ！ いま急いで拭きますね……あっ、近いですね、えへへ。」'
          }
        ]
      },
      6: {
        location: '屋上テラス（夕暮れ）',
        intro: [
          {
            speaker: 'fuwa',
            expr: 'pose_farewell',
            voice: 'fuwa_d6_01.mp3',
            text: '「夕焼け、とってもきれいですね……。加藤さんと過ごした毎日、最初のドタバタから全部、映画みたいに思い出せますぅ。」'
          },
          {
            speaker: 'fuwa',
            expr: 'determined',
            voice: 'fuwa_d6_02.mp3',
            text: '「わたし、失敗ばかりだけど……加藤さんのためなら、明日のテストを一番近くで応援して絶対に成功させたいんです。」'
          }
        ],
        talkChoice: {
          prompt: '真っ直ぐなふわの想いに応えよう',
          options: [
            {
              label: '「ふわちゃんが見ててくれたら、オレは無敵だよ」',
              affection: 10,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'shy',
                  voice: 'fuwa_d6_03.mp3',
                  text: '「……えへへ。じゃあ明日、わたしのぜんぶの想いを込めて応援しますね、隆矢さんっ♡」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「明日も二人で笑顔でゴールしよう！」',
              affection: 5,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'pose_cheer',
                  voice: 'fuwa_d6_04.mp3',
                  text: '「はいっ！ とびっきりの笑顔でお祝いしますね♪」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'fuwa',
            expr: 'pose_dance_sway',
            voice: 'fuwa_d6_05.mp3',
            text: '「明日のために、わたしと一緒にゆっくり深呼吸しながらリズム練習しましょ♪」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「ふわちゃんと一緒だと、心まで穏やかで完璧なステップが踏めるよ！」',
            fx: 'flash'
          },
          {
            speaker: 'fuwa',
            expr: 'pose_dance_hop',
            voice: 'fuwa_d6_s1.mp3',
            text: '「わぁ〜、バイタルがキラキラしてますよぉ！ 明日はきっと、素敵な一日になりますね♪」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「あ、夕焼けに見とれて足元が……おっとっと！」',
            fx: 'stumble'
          },
          {
            speaker: 'fuwa',
            expr: 'smile',
            voice: 'fuwa_d6_f1.mp3',
            text: '「ふふっ、おっちょこちょいがお揃いになっちゃいましたね。今日は早めに休みましょ♪」'
          }
        ]
      },
      7: {
        location: '特別検診室（最終リズムテスト）',
        intro: [
          {
            speaker: 'fuwa',
            expr: 'determined',
            voice: 'fuwa_d7_01.mp3',
            text: '「ついに最終テストですね……。わたし、緊張して手がぷるぷるしちゃってますけど、隆矢さんなら絶対に大丈夫ですっ！」'
          },
          {
            speaker: 'takaya',
            text: '「ふわちゃんの優しさに毎日救われてきたんだ。最後のステップ、最高の形で決めてみせるよ！」'
          }
        ],
        talkChoice: {
          prompt: '最終テスト直前、ふわへ伝える言葉は？',
          options: [
            {
              label: '「完治したら、これからずっとふわちゃんの隣で支えるよ」',
              affection: 10,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'tear',
                  voice: 'fuwa_d7_02.mp3',
                  text: '「……っ！ はいっ……！ 隆矢さん、がんばってくださいっ！！」',
                  fx: 'hearts'
                }
              ]
            },
            {
              label: '「最後までドタバタ楽しく乗り切るぞ！」',
              affection: 5,
              reply: [
                {
                  speaker: 'fuwa',
                  expr: 'pose_cheer',
                  voice: 'fuwa_d7_03.mp3',
                  text: '「はいっ！ えいえいおーですぅ♪」'
                }
              ]
            }
          ]
        },
        climax: [
          {
            speaker: 'fuwa',
            expr: 'determined',
            voice: 'fuwa_d7_04.mp3',
            text: '「最終計測スタートですっ！ 隆矢さん、ファイトですぅ〜！！」'
          }
        ],
        supplementSuccess: [
          {
            speaker: 'takaya',
            text: '「これがオレの……ふわちゃんへの愛のフィナーレステップだぁぁっ！！」',
            fx: 'flash'
          },
          {
            speaker: 'fuwa',
            expr: 'pose_celebrate',
            voice: 'fuwa_d7_s1.mp3',
            text: '「やりましたぁ〜！！ 完全治癒ですっ！！ 隆矢さん、おめでとうございますぅ……うぅ、嬉しくて涙が止まりませんっ♡」',
            fx: 'hearts'
          }
        ],
        supplementFail: [
          {
            speaker: 'takaya',
            text: '「はぁ、はぁ……足が重い……でもふわちゃんの前で諦めるわけには……！」',
            fx: 'stumble'
          },
          {
            speaker: 'fuwa',
            expr: 'worry',
            voice: 'fuwa_d7_f1.mp3',
            text: '「隆矢さん、最後まで本当によく頑張りましたねっ！ さぁ、結果を見てみましょ……！」'
          }
        ]
      }
    }
  };

  // 全5種類のエンディングデータ（笑えて泣けるエピローグ＋リザルト画面情報）
  const ENDINGS = {
    rin: {
      id: 'rin',
      code: 'END 1 / 5',
      title: '天宮 凛 ハッピーエンド\n〜ふたりで刻む、新しいリズム〜',
      heroines: ['rin'],
      quote: '「もう奇病じゃないのに、隆矢さんといるとボクの鼓動が止まらないじゃんっ！」',
      summary:
        '見事に『リズム・ストップ症候群』を完治させ退院した加藤隆矢。退院ゲートで待っていたのは、私服に着替えて少し照れた顔をした天宮凛だった。「リハビリ卒業祝い、ボクが奢るからさ！」と笑う小さな手を握り返し、ふたりは桜並木の下へ軽やかに歩き出す——。',
      isHappy: true,
      epilogue: [
        {
          speaker: 'narration',
          location: '病院 正面玄関（退院の日）',
          text: '——そして退院の日。不思議なことに、もうステップを踏まなくても隆矢のバイタルは安定している。'
        },
        {
          speaker: 'rin',
          expr: 'pose_farewell',
          voice: 'rin_end_01.mp3',
          text: '「……あ、やっと出てきた！ 遅いよ、隆矢さんっ！ もう、退院おめでとう！」'
        },
        {
          speaker: 'takaya',
          text: '「凛……！ 待っててくれたのか？ しかもそれ、私服……めちゃくちゃ似合ってるな！」'
        },
        {
          speaker: 'rin',
          expr: 'shy',
          voice: 'rin_end_02.mp3',
          text: '「べ、別に気合入れたわけじゃないし！ ……うそ。今日はね、ナースとしてじゃなくて、一人の女の子として隆矢さんに言いたいことがあって。」',
          fx: 'hearts'
        },
        {
          speaker: 'rin',
          expr: 'pose_highfive',
          voice: 'rin_end_03.mp3',
          text: '「最初は変なステップに笑っちゃったけど……今は、隆矢さんの隣がボクの一番落ち着く場所だよ。これからもずっと、一緒に歩幅を合わせてくれる？」'
        },
        {
          speaker: 'takaya',
          text: '「もちろんさ！ これからは病気のせいじゃなく、凛とずっと一緒に踊るみたいに生きていこう！」',
          fx: 'hearts'
        }
      ]
    },
    reika: {
      id: 'reika',
      code: 'END 2 / 5',
      title: '黒崎 麗華 ハッピーエンド\n〜主任の専属VIP患者様〜',
      heroines: ['reika'],
      quote: '「退院しても逃がしませんわよ？ これからは私生活まで、私が一生管理して差し上げます。」',
      summary:
        '厳しい指導の裏にあった深い優しさに触れ、心を通わせた隆矢と黒崎麗華。退院の日、いつも凛としていた彼女が初めて見せた穏やかで甘い微笑み。「次は患者ではなく、恋人として私の手を取って」と差し出された手に、隆矢は迷わず応えた——。',
      isHappy: true,
      epilogue: [
        {
          speaker: 'narration',
          location: '病院 桜並木のテラス（退院の日）',
          text: '——退院手続きを終えた隆矢の前に、白衣を脱ぎ大人の魅力あふれる装いの黒崎麗華が微笑んでいた。'
        },
        {
          speaker: 'reika',
          expr: 'pose_farewell',
          voice: 'reika_end_01.mp3',
          text: '「ご退院、おめでとうございますわ、隆矢さん。……あら、ステップが止まると意外と背が高くて頼もしいのね。」'
        },
        {
          speaker: 'takaya',
          text: '「麗華さん……！ 7日間、本当にありがとうございました。あなたが厳しく見守ってくれたから、今のオレがいます。」'
        },
        {
          speaker: 'reika',
          expr: 'tear',
          voice: 'reika_end_02.mp3',
          text: '「ふふ……お礼なら、言葉より行動で示してくださる？ 実は私、あなたがいない302号室を見て……少し泣きそうになってしまいましたの。」',
          fx: 'hearts'
        },
        {
          speaker: 'reika',
          expr: 'gentle',
          voice: 'reika_end_03.mp3',
          text: '「だから退院しても逃がしませんわよ？ これからは恋人の専属担当として……ずっと私のそばにいなさい、隆矢さん。」'
        },
        {
          speaker: 'takaya',
          text: '「喜んでお受けします、麗華さん。一生、あなた専属のパートナーでいさせてください！」',
          fx: 'hearts'
        }
      ]
    },
    fuwa: {
      id: 'fuwa',
      code: 'END 3 / 5',
      title: '白石 ふわ ハッピーエンド\n〜陽だまりのステップをいつまでも〜',
      heroines: ['fuwa'],
      quote: '「えへへ……もう転びそうになっても大丈夫ですね。だって隆矢さんがずっと手を繋いでくれますもんね♡」',
      summary:
        '毎回のハプニングを笑いに変えながら、誰よりも温かく寄り添ってくれた白石ふわ。退院の朝、彼女は手作りの花束（ちょっとリボンが裏返し）を抱えて駆け寄ってきた。ふたりが並んで歩く帰り道は、どんな音楽よりも優しいリズムで満ちていた——。',
      isHappy: true,
      epilogue: [
        {
          speaker: 'narration',
          location: '病院 正面ゲート（退院の日）',
          text: '——あたたかな春風の中、退院を迎えた隆矢のもとへ、大きな花束を抱えた白石ふわが小走りで駆け寄ってくる。'
        },
        {
          speaker: 'fuwa',
          expr: 'pose_clumsy',
          voice: 'fuwa_end_01.mp3',
          text: '「隆矢さーん！ 退院おめでと……わわっ、靴ひもが解けて……！」',
          fx: 'hop'
        },
        {
          speaker: 'takaya',
          text: '「おっと、ナイスキャッチ！ 最後までふわちゃんらしいなぁ！」'
        },
        {
          speaker: 'fuwa',
          expr: 'tear',
          voice: 'fuwa_end_02.mp3',
          text: '「えへへ……やっぱり隆矢さんの腕の中、世界一安心しますぅ。わたし、ずっと隆矢さんの笑顔に助けられてきました。」',
          fx: 'hearts'
        },
        {
          speaker: 'fuwa',
          expr: 'pose_celebrate',
          voice: 'fuwa_end_03.mp3',
          text: '「これからは病院の外でも、わたしの隣にいてくれますか？ ちょっとドジなわたしだけど……隆矢さんのこと、世界で一番大切にしますっ♡」'
        },
        {
          speaker: 'takaya',
          text: '「もちろん！ これからは毎日、ふわちゃんの隣で笑いながら歩いていこう！」',
          fx: 'hearts'
        }
      ]
    },
    harem: {
      id: 'harem',
      code: 'END 4 / 5',
      title: 'ハーレム退院エンド\n〜伝説のダンシング・キング降臨！〜',
      heroines: ['rin', 'reika', 'fuwa'],
      quote: '「ちょっと、退院祝いの初デートはボク／私／わたしが先だよっ！！」',
      summary:
        '3人全員の心を射止め、見事に奇病を完治させた加藤隆矢！ 退院ゲートでは凛・麗華・ふわの3人が勢揃いでお見送り。笑いと涙と少しのヤキモチに包まれながら、隆矢の人生で一番賑やかで幸せな新生活がスタートした——！',
      isHappy: true,
      epilogue: [
        {
          speaker: 'narration',
          location: '病院 正面玄関（退院の日）',
          text: '——奇病を完全克服し、爽やかに退院ゲートをくぐる隆矢。その目の前には、3人のナースが勢揃いしていた！'
        },
        {
          speaker: 'rin',
          expr: 'pose_highfive',
          voice: 'harem_end_01.mp3',
          text: '「隆矢さん、退院おめでとうっ！ まずはボクと退院祝いパーリーだよっ！」',
          fx: 'hearts'
        },
        {
          speaker: 'reika',
          expr: 'wink',
          voice: 'harem_end_02.mp3',
          text: '「あら、抜け駆けはいけませんわよ凛さん。隆矢さんの退院後のスケジュールは、すでに私が押さえてありますの。」'
        },
        {
          speaker: 'fuwa',
          expr: 'pose_celebrate',
          voice: 'harem_end_03.mp3',
          text: '「あわわっ、わたしも特製サンドイッチ（今度はお塩じゃないです！）作ってきたんですよぉ〜！」'
        },
        {
          speaker: 'takaya',
          text: '「み、みんな……本当にありがとう！！ 最初は『なんだこの奇病！』って絶望したけど、3人に出会えてオレは世界一の幸せ者だ！！」',
          fx: 'flash'
        },
        {
          speaker: 'narration',
          text: '笑い声が青空に溶けていく。奇病は治ったはずなのに——隆矢の胸の高鳴りだけは、これからもずっと止まりそうにない。'
        }
      ]
    },
    bad: {
      id: 'bad',
      code: 'END 5 / 5',
      title: 'ズッコケ再入院エンド\n〜止まらないステップ、延長戦決定！〜',
      heroines: ['rin'],
      quote: '「加藤さん、バイタル警報鳴りっぱなしじゃん！ はい、もう1週間おかわり入院ね！！」',
      summary:
        'スタミナ切れや決定打不足により、最終判定はまさかの「入院延長」！ ベッドへ強制逆戻りとなった加藤隆矢だが、3人のナースたちが呆れつつも笑顔で迎えてくれた。今度こそ活力サプリを巧みに使いこなし、真のハッピーエンドを掴み取れ！',
      isHappy: false,
      epilogue: [
        {
          speaker: 'narration',
          location: '特別病棟 302号室（延長戦）',
          text: '——ピーーーッ！ ピーーーッ！ バイタルアラームが盛大に鳴り響く中、隆矢は派手にズッコケてベッドへ逆戻りしてしまった！',
          fx: 'stumble'
        },
        {
          speaker: 'takaya',
          text: '「うそだろぉぉぉ！？ せっかくここまで頑張ったのに、まさかの入院延長！？」'
        },
        {
          speaker: 'rin',
          expr: 'pout',
          voice: 'bad_end_01.mp3',
          text: '「あーあ、無理しすぎだって言ったじゃん！ ほら、もう1週間ボクたちのケア受け直しだね！」'
        },
        {
          speaker: 'reika',
          expr: 'sigh',
          voice: 'bad_end_02.mp3',
          text: '「ふふ……どうやら私とお別れしたくなくて、わざと失敗したのかしら？ 特別に再テストの機会をあげますわ。」'
        },
        {
          speaker: 'fuwa',
          expr: 'pose_cheer',
          voice: 'bad_end_03.mp3',
          text: '「大丈夫ですよぉ加藤さん！ 次は活力サプリを上手に使って、一緒にハッピーエンド目指しましょ〜♪」'
        }
      ]
    }
  };

  global.SCENARIO_DATA = {
    HEROINES,
    GROWTH_STAGES,
    PROLOGUE,
    MORNING_INTROS,
    MORNING_GREETINGS,
    NOON_EVENTS,
    ENDINGS
  };
})(window);
