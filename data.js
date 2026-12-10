// シメキリ先生 試験データ（最終更新: 2026-12-10）
// 追加・修正はこのファイルだけ編集すればOK。index.htmlは触らない。
// cat: eigo=英語系 / it=IT系 / kaikei=会計・金融系 / fudosan=不動産・建築系 / sonota=教養・その他
// deadline: 申込締切の日時（カウントダウン用）。なければ ""
// exam: 試験日（試験まで○日・並び替え用）。なければ ""
var EXAMS = [
  {
    "id": "fp1",
    "cat": "kaikei",
    "name": "FP技能検定1級 実技試験（きんざい）",
    "search": "FP技能検定1級 実技試験 きんざい ファイナンシャルプランナー",
    "deadline": "2026-12-11T17:30:00",
    "exam": "2027-02-06",
    "deadlineBox": {
      "label": "申込締切",
      "value": "12月11日 17:30",
      "note": ""
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年2月6〜14日",
      "note": ""
    },
    "fee": "",
    "detail": "学科試験（2027年1月24日）の申込は12月1日で終了済み。",
    "srcUrl": "https://www.kinzai.or.jp/fp",
    "srcLabel": "公式ページ（きんざい）"
  },
  {
    "id": "eiken",
    "cat": "eigo",
    "name": "英検 2026年度 第3回",
    "search": "英検 実用英語技能検定",
    "deadline": "2026-12-14T23:59:00",
    "exam": "2027-01-24",
    "deadlineBox": {
      "label": "申込締切",
      "value": "12月14日",
      "note": "コンビニ払いは12月11日まで"
    },
    "examBox": {
      "label": "一次試験",
      "value": "2027年1月24日",
      "note": ""
    },
    "fee": "2級 9,000円",
    "detail": "個人申込は10月30日から受付中。",
    "srcUrl": "http://www.eiken.or.jp/eiken/",
    "srcLabel": "公式ページ（日本英語検定協会）"
  },
  {
    "id": "kihon",
    "cat": "it",
    "name": "基本情報技術者試験",
    "search": "基本情報技術者試験 IPA",
    "deadline": "2026-12-24T23:59:00",
    "exam": "",
    "deadlineBox": {
      "label": "年内申込",
      "value": "12月24日まで",
      "note": "年内最終受験は12月27日"
    },
    "examBox": {
      "label": "試験日",
      "value": "CBT随時",
      "note": "12月28日から一時休止"
    },
    "fee": "7,500円",
    "detail": "再開は2027年1月下旬予定。",
    "srcUrl": "https://www.ipa.go.jp/shiken/2026/cbt-202701-yotei.html",
    "srcLabel": "公式ページ（IPA）"
  },
  {
    "id": "itpassport",
    "cat": "it",
    "name": "ITパスポート試験",
    "search": "ITパスポート試験 IPA",
    "deadline": "2026-12-27T23:59:00",
    "exam": "",
    "deadlineBox": {
      "label": "年内最終受験",
      "value": "12月27日",
      "note": ""
    },
    "examBox": {
      "label": "試験日",
      "value": "CBT随時",
      "note": "12月28日から一時休止"
    },
    "fee": "7,500円",
    "detail": "再開は2027年1月下旬予定。",
    "srcUrl": "https://www.ipa.go.jp/shiken/2026/cbt-202701-yotei.html",
    "srcLabel": "公式ページ（IPA）"
  },
  {
    "id": "toeic",
    "cat": "eigo",
    "name": "TOEIC L&R 公開テスト",
    "search": "TOEIC L&R 公開テスト",
    "deadline": "2027-01-07T15:00:00",
    "exam": "2027-02-14",
    "deadlineBox": {
      "label": "申込締切",
      "value": "1月7日 15:00",
      "note": "夜ではなく15時締切"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年2月14日",
      "note": ""
    },
    "fee": "7,810円",
    "detail": "",
    "srcUrl": "https://www.iibc-global.org/toeic/test/lr/guide01/schedule.html",
    "srcLabel": "公式ページ（IIBC）"
  },
  {
    "id": "kanken",
    "cat": "sonota",
    "name": "漢字検定 2026年度 第3回",
    "search": "漢字検定 漢検",
    "deadline": "2027-01-10T23:59:00",
    "exam": "2027-02-14",
    "deadlineBox": {
      "label": "申込締切",
      "value": "1月10日 23:59",
      "note": "先着順"
    },
    "examBox": {
      "label": "検定日",
      "value": "2027年2月14日",
      "note": ""
    },
    "fee": "2級 5,200円",
    "detail": "",
    "srcUrl": "https://bestcalendar.jp/topics/kanken",
    "srcLabel": "日程ページ"
  },
  {
    "id": "hisho",
    "cat": "sonota",
    "name": "秘書検定 第141回（2級・3級）",
    "search": "秘書検定",
    "deadline": "2027-01-12T23:59:00",
    "exam": "2027-02-07",
    "deadlineBox": {
      "label": "申込締切",
      "value": "1月12日",
      "note": ""
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年2月7日",
      "note": ""
    },
    "fee": "2級 5,200円",
    "detail": "2月の回は2級・3級のみ実施。",
    "srcUrl": "https://bestcalendar.jp/topics/hisho-kentei",
    "srcLabel": "日程ページ"
  },
  {
    "id": "boki",
    "cat": "kaikei",
    "name": "日商簿記検定 第175回（2級・3級）",
    "search": "日商簿記検定 簿記",
    "deadline": "2027-01-12T23:59:00",
    "exam": "2027-02-28",
    "deadlineBox": {
      "label": "申込開始",
      "value": "1月12日ごろ",
      "note": "商工会議所ごとに異なる"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年2月28日",
      "note": ""
    },
    "fee": "2級 5,500円",
    "detail": "締切は受験地の商工会議所ごとに違うので要確認。",
    "srcUrl": "https://www.8cci.or.jp/seminars/seminar-kt-jp-boki.html",
    "srcLabel": "商工会議所の案内ページ（例：八戸）"
  },
  {
    "id": "toefl",
    "cat": "eigo",
    "name": "TOEFL iBT",
    "search": "TOEFL iBT トーフル",
    "deadline": "",
    "exam": "",
    "deadlineBox": {
      "label": "申込締切",
      "value": "試験日の7日前",
      "note": "2日前までの遅い申込はUS$244"
    },
    "examBox": {
      "label": "試験日",
      "value": "随時実施",
      "note": ""
    },
    "fee": "US$195",
    "detail": "",
    "srcUrl": "https://www.shiken-techo.com/exams/toefl-ibt",
    "srcLabel": "受験料・申込ページ"
  },
  {
    "id": "takken",
    "cat": "fudosan",
    "name": "宅地建物取引士資格試験（宅建）",
    "search": "宅地建物取引士 宅建",
    "deadline": "",
    "exam": "",
    "deadlineBox": {
      "label": "次回申込",
      "value": "例年7月",
      "note": "2027年度日程は未公表"
    },
    "examBox": {
      "label": "試験日",
      "value": "年1回・10月",
      "note": "2026年度は10月18日に実施済み"
    },
    "fee": "8,200円",
    "detail": "",
    "srcUrl": "https://www.pref.chiba.lg.jp/kenfudou/shikaku/takken/shiken.html",
    "srcLabel": "案内ページ（例：千葉県）"
  },
  {
    "id": "kaigo",
    "cat": "fukushi",
    "name": "介護福祉士国家試験 第39回",
    "search": "介護福祉士 国家試験",
    "deadline": "2026-09-02T23:59:00",
    "exam": "2027-01-31",
    "deadlineBox": {
      "label": "申込締切",
      "value": "9月2日（終了）",
      "note": ""
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年1月31日",
      "note": ""
    },
    "fee": "20,510円",
    "detail": "申込は終了済み。",
    "srcUrl": "https://www.sssc.or.jp/kaigo/tetsuzuki.html",
    "srcLabel": "公式ページ（社会福祉振興・試験センター）"
  },
  {
    "id": "shakai",
    "cat": "fukushi",
    "name": "社会福祉士国家試験 第39回",
    "search": "社会福祉士 国家試験",
    "deadline": "2026-10-02T23:59:00",
    "exam": "2027-02-07",
    "deadlineBox": {
      "label": "申込締切",
      "value": "10月2日（終了）",
      "note": ""
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年2月7日",
      "note": ""
    },
    "fee": "24,300円",
    "detail": "申込は終了済み。",
    "srcUrl": "https://www.mhlw.go.jp/stf/newpage_75098.html",
    "srcLabel": "公式ページ（厚生労働省）"
  },
  {
    "id": "hoiku",
    "cat": "fukushi",
    "name": "保育士試験 2027年度 前期",
    "search": "保育士試験",
    "deadline": "2027-01-27T17:00:00",
    "exam": "2027-04-17",
    "deadlineBox": {
      "label": "申込締切",
      "value": "1月27日 17:00",
      "note": "オンライン申込・17時締切"
    },
    "examBox": {
      "label": "筆記試験",
      "value": "2027年4月17・18日",
      "note": "実技は6月27日"
    },
    "fee": "12,700円",
    "detail": "申込開始は1月7日10:00。",
    "srcUrl": "https://www.hoyokyo.or.jp/exam/",
    "srcLabel": "公式ページ（全国保育士養成協議会）"
  },
  {
    "id": "komuin",
    "cat": "komuin",
    "name": "国家公務員一般職試験（大卒程度）2027年度",
    "search": "国家公務員 一般職 公務員試験",
    "deadline": "2027-03-01T23:59:00",
    "exam": "2027-05-02",
    "deadlineBox": {
      "label": "申込締切",
      "value": "3月1日",
      "note": "インターネット申込のみ"
    },
    "examBox": {
      "label": "第1次試験",
      "value": "2027年5月2日",
      "note": ""
    },
    "fee": "無料",
    "detail": "例年より約1か月前倒し。申込開始は2月1日。",
    "srcUrl": "https://bestcalendar.jp/guides/kurashi/komuin-shiken-kokka",
    "srcLabel": "日程ページ"
  },
  {
    "id": "gyosei",
    "cat": "komuin",
    "name": "行政書士試験 2027年度",
    "search": "行政書士試験",
    "deadline": "",
    "exam": "2027-11-14",
    "deadlineBox": {
      "label": "次回申込",
      "value": "例年7月下旬〜8月下旬",
      "note": "2027年度日程は見込み"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年11月14日（見込み）",
      "note": "毎年11月第2日曜日"
    },
    "fee": "10,400円",
    "detail": "",
    "srcUrl": "https://dokugaku-navi.com/gyoseishoshi-nittei/",
    "srcLabel": "日程ページ"
  },
  {
    "id": "kikenbutsu",
    "cat": "gijutsu",
    "name": "危険物取扱者試験 乙種第4類（東京都）",
    "search": "危険物取扱者 乙4 乙種第4類",
    "deadline": "2026-12-11T23:59:00",
    "exam": "2027-01-24",
    "deadlineBox": {
      "label": "申込締切",
      "value": "12月11日",
      "note": "東京都の回・日程は県ごとに異なる"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年1月24日",
      "note": "東京都"
    },
    "fee": "5,300円",
    "detail": "試験日・申込期間は都道府県ごとに異なります。受ける県の日程を確認してください。",
    "srcUrl": "https://bestcalendar.jp/guides/kurashi/kikenbutsu-otsu4",
    "srcLabel": "日程ページ"
  },
  {
    "id": "eisei",
    "cat": "gijutsu",
    "name": "衛生管理者試験（第一種・第二種）",
    "search": "衛生管理者 第一種 第二種",
    "deadline": "2026-12-25T23:59:00",
    "exam": "2027-01-08",
    "deadlineBox": {
      "label": "申込締切",
      "value": "12月25日",
      "note": "試験日の14日前まで・定員制"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年1月8日",
      "note": "毎月複数回実施"
    },
    "fee": "8,800円",
    "detail": "オンライン申請は試験日の2か月前〜14日前。定員に達すると受付終了。受験資格（実務経験等）あり。",
    "srcUrl": "https://www.shiken-techo.com/exams/e41",
    "srcLabel": "日程ページ"
  },
  {
    "id": "denken",
    "cat": "gijutsu",
    "name": "第三種電気主任技術者試験（電験三種）令和9年度上期",
    "search": "電験三種 電気主任技術者",
    "deadline": "2027-06-03T17:00:00",
    "exam": "2027-08-29",
    "deadlineBox": {
      "label": "申込締切",
      "value": "6月3日 17:00",
      "note": "申込開始は5月17日・17時締切"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年8月29日（筆記）",
      "note": "CBTは7月20日〜8月13日"
    },
    "fee": "7,700円（ネット申込）",
    "detail": "年2回（上期・下期）実施。CBT方式は申込後に会場予約が必要。",
    "srcUrl": "https://bestcalendar.jp/guides/kurashi/denken-3shu",
    "srcLabel": "日程ページ"
  },
  {
    "id": "sharoshi",
    "cat": "komuin",
    "name": "社会保険労務士試験 2027年度",
    "search": "社労士 社会保険労務士",
    "deadline": "",
    "exam": "2027-08-22",
    "deadlineBox": {
      "label": "次回申込",
      "value": "例年4月中旬〜5月31日",
      "note": "正式日程は4月中旬公表"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年8月22日（見込み）",
      "note": "毎年8月第4日曜日"
    },
    "fee": "15,000円",
    "detail": "",
    "srcUrl": "https://test-note.com/sharoushi-nittei-2027/",
    "srcLabel": "日程ページ"
  },
  {
    "id": "shihoshoshi",
    "cat": "komuin",
    "name": "司法書士試験 2027年度",
    "search": "司法書士試験",
    "deadline": "",
    "exam": "2027-07-04",
    "deadlineBox": {
      "label": "次回申込",
      "value": "例年5月上旬〜中旬",
      "note": "受付は約2週間・法務局へ申請"
    },
    "examBox": {
      "label": "筆記試験",
      "value": "2027年7月4日（見込み）",
      "note": "正式日程は4月上旬公表"
    },
    "fee": "8,000円",
    "detail": "インターネット申込はなく、法務局への窓口・郵送申請。",
    "srcUrl": "https://www.tac-school.co.jp/kouza_shisho/shisho_sk_idx/shisho_sk_exam.html",
    "srcLabel": "日程ページ"
  },
  {
    "id": "shindanshi",
    "cat": "kaikei",
    "name": "中小企業診断士試験 2027年度",
    "search": "中小企業診断士",
    "deadline": "",
    "exam": "",
    "deadlineBox": {
      "label": "次回申込",
      "value": "例年4月下旬〜5月下旬",
      "note": "1次試験の申込"
    },
    "examBox": {
      "label": "1次試験",
      "value": "2027年8月上旬の土日（見込み）",
      "note": "2次は10月下旬"
    },
    "fee": "1次 17,200円",
    "detail": "申込はインターネットのみ。",
    "srcUrl": "https://shigyo-get.com/shindanshi-shiken-2027-schedule-nitei/",
    "srcLabel": "日程ページ"
  },
  {
    "id": "fp2",
    "cat": "kaikei",
    "name": "FP技能検定2級（CBT）",
    "search": "FP2級 ファイナンシャルプランナー",
    "deadline": "",
    "exam": "",
    "deadlineBox": {
      "label": "申込",
      "value": "CBT随時",
      "note": "予約は受検日の3日前まで"
    },
    "examBox": {
      "label": "試験日",
      "value": "休止期間を除き通年",
      "note": "年末年始12月28日〜1月5日は休止"
    },
    "fee": "学科5,700円・実技6,000円",
    "detail": "日本FP協会ときんざいの2団体で実施。",
    "srcUrl": "https://tool-erabi.com/articles/fp-cbt-yoyaku.html",
    "srcLabel": "日程ページ"
  },
  {
    "id": "fp3",
    "cat": "kaikei",
    "name": "FP技能検定3級（CBT）",
    "search": "FP3級 ファイナンシャルプランナー",
    "deadline": "",
    "exam": "",
    "deadlineBox": {
      "label": "申込",
      "value": "CBT随時",
      "note": "予約は受検日の3日前まで"
    },
    "examBox": {
      "label": "試験日",
      "value": "休止期間を除き通年",
      "note": "年末年始12月28日〜1月5日は休止"
    },
    "fee": "学科4,000円・実技4,000円",
    "detail": "日本FP協会ときんざいの2団体で実施。",
    "srcUrl": "https://tool-erabi.com/articles/fp-cbt-yoyaku.html",
    "srcLabel": "日程ページ"
  },
  {
    "id": "shobo",
    "cat": "gijutsu",
    "name": "消防設備士試験 乙種第6類（東京都）",
    "search": "消防設備士 乙6 乙種第6類 消火器",
    "deadline": "2026-12-23T23:59:00",
    "exam": "2027-02-11",
    "deadlineBox": {
      "label": "申込締切",
      "value": "12月23日",
      "note": "東京都の回・申込開始12月14日"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年2月11日",
      "note": "東京都・日程は県ごとに異なる"
    },
    "fee": "4,400円（乙種）",
    "detail": "居住地にかかわらず希望する都道府県で受験できます。",
    "srcUrl": "https://www.shiken-techo.com/exams/e40",
    "srcLabel": "日程ページ"
  },
  {
    "id": "oyo",
    "cat": "it",
    "name": "応用情報技術者試験 2026年度後期（CBT）",
    "search": "応用情報技術者 AP",
    "deadline": "2027-02-16T23:59:00",
    "exam": "2027-02-06",
    "deadlineBox": {
      "label": "申込締切",
      "value": "2月16日",
      "note": "申込開始は1月27日"
    },
    "examBox": {
      "label": "科目A",
      "value": "2027年2月6日〜19日",
      "note": "科目Bは3月3日〜15日"
    },
    "fee": "7,500円（税込）",
    "detail": "2026年度からCBT方式。科目A・Bを同時に予約します。",
    "srcUrl": "https://column.live-teachers.com/a00244/",
    "srcLabel": "日程ページ"
  },
  {
    "id": "denkikouji",
    "cat": "gijutsu",
    "name": "第二種電気工事士試験 2027年度上期",
    "search": "第二種電気工事士 電気工事士",
    "deadline": "2027-04-05T17:00:00",
    "exam": "2027-07-17",
    "deadlineBox": {
      "label": "申込締切",
      "value": "4月5日 17:00",
      "note": "申込開始は3月15日・17時締切"
    },
    "examBox": {
      "label": "技能試験",
      "value": "2027年7月17日か18日",
      "note": "学科CBTは4月20日〜6月4日"
    },
    "fee": "11,100円（ネット申込・2026年度）",
    "detail": "2027年度から学科はCBT方式。手数料は改定の可能性あり。",
    "srcUrl": "https://www.agaroot.jp/2denki/column/2nd-class-qualified-certified-electrician/",
    "srcLabel": "日程ページ"
  },
  {
    "id": "shikisai",
    "cat": "sonota",
    "name": "色彩検定 2027年度夏期",
    "search": "色彩検定",
    "deadline": "2027-05-20T23:59:00",
    "exam": "2027-06-27",
    "deadlineBox": {
      "label": "申込締切",
      "value": "5月20日",
      "note": "申込開始は4月1日"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年6月27日",
      "note": "3級・2級・UC級"
    },
    "fee": "3級7,000円・2級10,000円",
    "detail": "冬期は11月14日（全級）、申込8月16日〜10月7日。",
    "srcUrl": "https://www.shiken-techo.com/exams/ex-t06",
    "srcLabel": "日程ページ"
  },
  {
    "id": "tohan",
    "cat": "fukushi",
    "name": "登録販売者試験 2027年度（首都圏）",
    "search": "登録販売者",
    "deadline": "",
    "exam": "",
    "deadlineBox": {
      "label": "次回申込",
      "value": "例年5月中旬〜下旬",
      "note": "受付は約2週間と短い"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年9月上旬の日曜日（見込み）",
      "note": "日程は都道府県ごとに異なる"
    },
    "fee": "13,600円（東京都）",
    "detail": "受験料・日程は都道府県ごとに異なります。",
    "srcUrl": "https://piyopass.com/blog/tourokuhanbaisha-shiken-tokyo",
    "srcLabel": "日程ページ"
  },
  {
    "id": "tsukanshi",
    "cat": "komuin",
    "name": "通関士試験 2027年度（第61回）",
    "search": "通関士",
    "deadline": "",
    "exam": "2027-10-03",
    "deadlineBox": {
      "label": "次回申込",
      "value": "例年7月下旬〜8月上旬",
      "note": "受付は約2週間"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年10月3日（見込み）",
      "note": "毎年10月第1日曜日"
    },
    "fee": "3,000円（電子申請2,900円）",
    "detail": "",
    "srcUrl": "https://www.shiken-techo.com/exams/e47",
    "srcLabel": "日程ページ"
  },
  {
    "id": "chintai",
    "cat": "fudosan",
    "name": "賃貸不動産経営管理士試験 2027年度",
    "search": "賃貸不動産経営管理士",
    "deadline": "",
    "exam": "2027-11-21",
    "deadlineBox": {
      "label": "次回申込",
      "value": "例年8月上旬〜9月30日",
      "note": "WEB申込"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年11月21日（見込み）",
      "note": "毎年11月中旬"
    },
    "fee": "12,000円",
    "detail": "",
    "srcUrl": "https://www.chintaikanrishi.com/entry/test-day-property-manager-exam",
    "srcLabel": "日程ページ"
  },
  {
    "id": "mankan",
    "cat": "fudosan",
    "name": "マンション管理士試験 2027年度",
    "search": "マンション管理士 マン管",
    "deadline": "",
    "exam": "2027-11-28",
    "deadlineBox": {
      "label": "次回申込",
      "value": "例年8月上旬〜9月30日",
      "note": "WEB申込・郵送は8月末まで"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年11月28日（見込み）",
      "note": "毎年11月第4日曜日"
    },
    "fee": "9,400円",
    "detail": "",
    "srcUrl": "https://fudousan-shikaku.com/mankan-mousikomi/",
    "srcLabel": "日程ページ"
  },
  {
    "id": "iryojimu",
    "cat": "fukushi",
    "name": "医療事務技能審査試験（メディカルクラーク）",
    "search": "医療事務 メディカルクラーク",
    "deadline": "2026-12-12T23:59:00",
    "exam": "2026-12-19",
    "deadlineBox": {
      "label": "申込締切",
      "value": "12月12日",
      "note": "12月19日の回・毎週末実施"
    },
    "examBox": {
      "label": "試験日",
      "value": "2026年12月19日",
      "note": "自宅PCで受けるIBT方式"
    },
    "fee": "8,800円",
    "detail": "申込は各試験日の1か月前〜1週間前まで。",
    "srcUrl": "https://www.shiken-techo.com/exams/e29",
    "srcLabel": "日程ページ"
  },
  {
    "id": "toeicsw",
    "cat": "eigo",
    "name": "TOEIC Speaking & Writing Tests",
    "search": "TOEIC S&W Speaking Writing",
    "deadline": "2027-01-15T15:00:00",
    "exam": "2027-01-31",
    "deadlineBox": {
      "label": "申込締切",
      "value": "1月15日 15:00",
      "note": "追加申込は1月22日正午まで"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年1月31日",
      "note": "毎月1回実施"
    },
    "fee": "10,450円",
    "detail": "Speakingのみは6,930円。",
    "srcUrl": "https://manabi-terrace.com/toeic-sw-2027-nittei-moushikomi-jukenryou-shutsudai-keishiki-lr-chigai/",
    "srcLabel": "日程ページ"
  },
  {
    "id": "chizai",
    "cat": "sonota",
    "name": "知的財産管理技能検定 第56回",
    "search": "知的財産管理技能検定 知財",
    "deadline": "2027-01-25T23:59:00",
    "exam": "2027-03-07",
    "deadlineBox": {
      "label": "申込締切",
      "value": "1月25日 23:59",
      "note": "個人Web申込"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年3月7日",
      "note": "紙試験・CBT同日"
    },
    "fee": "3級 学科・実技各6,100円",
    "detail": "2級は学科・実技各8,200円。",
    "srcUrl": "https://www.shiken-techo.com/fields/horitsu",
    "srcLabel": "日程ページ"
  },
  {
    "id": "sekaiisan",
    "cat": "sonota",
    "name": "世界遺産検定 第67回",
    "search": "世界遺産検定",
    "deadline": "2027-01-27T18:00:00",
    "exam": "2027-03-14",
    "deadlineBox": {
      "label": "申込締切",
      "value": "1月27日 18:00",
      "note": "公開会場試験・申込開始12月18日"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年3月14日",
      "note": "2級・3級・4級"
    },
    "fee": "3級5,400円・2級6,500円",
    "detail": "CBTは2月28日〜3月21日、申込は3月17日まで。",
    "srcUrl": "https://manabi-terrace.com/sekai-isan-kentei-3kyu-dokugaku-2027-nittei-goukakuritsu-benkyoujikan-text-cbt/",
    "srcLabel": "日程ページ"
  },
  {
    "id": "nenkin",
    "cat": "kaikei",
    "name": "年金アドバイザー3級（CBT）",
    "search": "年金アドバイザー 銀行業務検定",
    "deadline": "2027-03-28T23:59:00",
    "exam": "",
    "deadlineBox": {
      "label": "申込締切",
      "value": "3月28日",
      "note": "CBT方式"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年3月31日まで随時",
      "note": "申込日から3日目以降で選択"
    },
    "fee": "5,500円",
    "detail": "CBTは別途事務手数料330円。",
    "srcUrl": "https://piyopass.com/blog/ginkogyomu-nenkin-3kyu-toha",
    "srcLabel": "日程ページ"
  },
  {
    "id": "bizhou",
    "cat": "komuin",
    "name": "ビジネス実務法務検定 第61回（2級・3級）",
    "search": "ビジネス実務法務検定 ビジ法",
    "deadline": "2027-05-25T18:00:00",
    "exam": "2027-06-17",
    "deadlineBox": {
      "label": "申込締切",
      "value": "5月25日 18:00",
      "note": "申込開始は5月14日・受付は約2週間"
    },
    "examBox": {
      "label": "試験期間",
      "value": "2027年6月17日〜7月5日",
      "note": "IBT・CBTから選択"
    },
    "fee": "3級5,500円・2級7,700円",
    "detail": "CBTは別途利用料2,200円。",
    "srcUrl": "https://techstudywork.jp/articles/bijihou-3kyu-shiken-2027",
    "srcLabel": "日程ページ"
  },
  {
    "id": "eco",
    "cat": "sonota",
    "name": "環境社会検定（eco検定）第42回",
    "search": "eco検定 環境社会検定",
    "deadline": "2027-06-15T23:59:00",
    "exam": "2027-07-08",
    "deadlineBox": {
      "label": "申込締切",
      "value": "6月15日",
      "note": "申込開始は6月4日・受付は約2週間"
    },
    "examBox": {
      "label": "試験期間",
      "value": "2027年7月8日〜29日",
      "note": "IBT・CBTから選択"
    },
    "fee": "5,500円",
    "detail": "CBTは別途利用料2,200円。",
    "srcUrl": "https://atsoho.com/blog/eco-exam-skills",
    "srcLabel": "日程ページ"
  },
  {
    "id": "ryoko",
    "cat": "sonota",
    "name": "総合旅行業務取扱管理者試験 2027年度",
    "search": "旅行業務取扱管理者 総合",
    "deadline": "",
    "exam": "",
    "deadlineBox": {
      "label": "次回申込",
      "value": "例年7月中旬〜8月上旬",
      "note": "インターネット申請のみ"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年10月下旬の日曜日（見込み）",
      "note": "年1回"
    },
    "fee": "13,000円",
    "detail": "国内旅行業務取扱管理者はCBT方式で9月実施、申込は6月中旬〜7月中旬。",
    "srcUrl": "https://mamcamp.com/shikaku/travel-agency-manager-schedule/",
    "srcLabel": "日程ページ"
  },
  {
    "id": "kangyo",
    "cat": "fudosan",
    "name": "管理業務主任者試験 2027年度",
    "search": "管理業務主任者 管業",
    "deadline": "",
    "exam": "2027-12-05",
    "deadlineBox": {
      "label": "次回申込",
      "value": "例年8月上旬〜9月30日",
      "note": "WEB申込"
    },
    "examBox": {
      "label": "試験日",
      "value": "2027年12月5日（見込み）",
      "note": "毎年12月第1日曜日"
    },
    "fee": "8,900円",
    "detail": "",
    "srcUrl": "https://fudousan-shikaku.com/kangyo-mousikomi/",
    "srcLabel": "日程ページ"
  }
];
