/* ============================================================
   초대교회 홈페이지 내용 — 이 파일만 고치면 사이트 전체가 바뀝니다.
   (메모장으로 열어 따옴표 " " 안의 글자만 바꾸세요)
   ※ 표시된 항목(★)은 주보에 없어 확인이 필요한 내용입니다.
   ============================================================ */
window.CHURCH = {
  name: "초대교회",
  nameEn: "CHODAE CHURCH",
  denomination: "기독교한국침례회",
  slogan: ["사도행전의", "그 교회처럼."],
  sloganSub: "사도행전 속 아름다운 교회를 꿈꾸는 따뜻한 성령 공동체. 처음이어도 괜찮아요.",
  phone: "",                             // 비워 두면 전화 관련 버튼이 숨겨집니다
  email: "weejaes@gmail.com",
  address: "대전광역시 동구 백룡로 131",
  addressDetail: "(용운동)",
  youtube: "https://www.youtube.com/@초대교회성의제",
  instagram: "",
  offering: "국민은행 480401-04-333002 (예금주: 초대교회)",

  /* 후원 버튼 링크 — 효성CMS 후원 페이지 주소가 나오면 따옴표 안에 넣으세요.
     비어 있으면 버튼이 '후원'이라는 글자로만 표시됩니다. */
  donateUrl: "",

  verses: [
    "오직 성령이 너희에게 임하시면 너희가 권능을 받고 … 땅 끝까지 이르러 내 증인이 되리라 — 사도행전 1:8",
    "주께서 구원 받는 사람을 날마다 더하게 하시니라 — 사도행전 2:47",
    "하나님은 영이시니 예배하는 자가 영과 진리로 예배할지니라 — 요한복음 4:24",
    "주의 말씀은 내 발에 등이요 내 길에 빛이니이다 — 시편 119:105"
  ],

  /* 예배 시간: day 0=주일, 1=월 ... 6=토 / time "HH:MM" 24시간
     repeat: 여러 요일 반복 / note: 반복 예배는 요일 설명으로 표시됨 */
  services: [
    { name: "주일 오전 예배", day: 0, time: "11:00", place: "용운 성전", note: "" },
    { name: "주일 오후 예배", day: 0, time: "13:30", place: "용운 성전", note: "직분자 교육" },
    { name: "주일학교 [사무엘반]", day: 0, time: "10:00", place: "용운 성전", note: "어린이" },
    { name: "학생부 [루티드]", day: 0, time: "10:00", place: "용운 성전", note: "중·고등부" },
    { name: "수요예배", day: 3, time: "19:30", place: "용운 성전", note: "" },
    { name: "금요성령집회", day: 5, time: "19:30", place: "용운 성전", note: "" },
    { name: "새벽기도회", day: 1, time: "06:00", place: "용운 성전", note: "평일", repeat: [1,2,3,4,5] },
    { name: "저녁기도회", day: 1, time: "20:00", place: "용운 성전", note: "매일", repeat: [0,1,2,3,4,5,6] }
  ],

  pastor: {
    name: "성의제 목사",
    role: "담임목사",
    photo: "images/pastor.jpg",
    quote: "말씀으로 생각이 바뀌고, 기도로 삶이 세워지며, 그 열매가 이웃에게 흘러가는 교회를 꿈꿉니다.",
    greeting: "기독교한국침례회에 소속된 우리 초대교회는 사도행전 속 아름다운 교회의 모습을 꿈꾸는 따뜻한 성령 공동체입니다. 성도님들이 매일 성령 안에서 충만한 삶을 누리고 기쁨으로 사역을 감당하실 수 있도록 늘 깨어 기도하며, 생명의 말씀으로 정성껏 양육하고 세워가고 있습니다. 초대교회와의 만남을 통해 여러분의 영혼과 삶에 풍성한 축복이 깃드시기를 기도하며, 진심으로 환영하고 축복합니다.",
    bio: [
      "침례신학대학원 목회학 (M.Div.)",
      "대흥침례교회 고등부·초등부 사역",
      "기독교한국침례회 진흥원 공과 집필위원",
      "2016년 1월 대전 초대교회 개척",
      "2021년 목사 안수 · 현 초대교회 담임목사",
      { text: "살리는공동체 사회적협동조합 이사장", url: "community.html" }
    ]
  },

  /* 담임목사 저서 — 책날개 판매 링크 (전자책만 부크크)
     url 이 "" 이면 '출간 준비 중'으로 표시됩니다 */
  books: [
    {
      series: "소돔에서 안디옥까지",
      kind: "설교집",
      tagline: "내 생각의 소돔을 떠나 성령의 안디옥으로 가는 여정",
      desc: "도곡산 기도원 축복 대성회에서 선포한 설교 세 편을 세 장으로 엮었습니다. 익숙한 생각의 자리를 떠나, 성령이 일하시는 안디옥 교회로 걸어가는 길을 그립니다.",
      cover: "https://file.bookk.co.kr/thumbnails/products/6ad7178349f66c195269453c/thumbnail?w=600",
      items: [
        { title: "종이책", sub: "A5", price: "13,000원", url: "https://chaeknalgae-publishing.weejaes.workers.dev/books/antioch" },
        { title: "전자책", sub: "eBook · 부크크", price: "9,000원", url: "https://bookk.co.kr/bookStore/6adb013c13b8a276e6a68084" }
      ]
    },
    {
      series: "오늘도 사도행전",
      kind: "365일 말씀 묵상집 · 전 4권",
      tagline: "하루 한 편, 말씀 앞에 앉는 시간",
      desc: "초대교회 강단에서 선포된 설교를 따라 본문과 묵상, 두 가지 질문과 기도를 담았습니다. 사도행전의 교회가 오늘 우리의 자리에서 다시 살아나기를 바라며 엮었습니다.",
      cover: "images/acts-today-1.jpg",
      items: [
        { title: "1권", sub: "1~3월 · 말씀하시는 하나님, 십자가의 그리스도", price: "13,000원", url: "https://chaeknalgae-publishing.weejaes.workers.dev/books/acts-1", cover: "images/acts-today-1.jpg" },
        { title: "2권", sub: "4~6월 · 부활의 증인, 성령의 교회, 땅끝까지", price: "13,000원", url: "https://chaeknalgae-publishing.weejaes.workers.dev/books/acts-2", cover: "images/acts-today-2.jpg" },
        { title: "3권", sub: "7~9월 · 감사의 사람, 기도의 사람, 열매 맺는 사람", price: "13,000원", url: "https://chaeknalgae-publishing.weejaes.workers.dev/books/acts-3", cover: "images/acts-today-3.jpg" },
        { title: "4권", sub: "10~12월 · 깨어 기도함, 다시 오실 주님, 오신 주님", price: "13,000원", url: "https://chaeknalgae-publishing.weejaes.workers.dev/books/acts-4", cover: "images/acts-today-4.jpg" }
      ]
    },
    {
      series: "교회가 희망입니다",
      kind: "직분자 교육 교재 · 전 4권",
      tagline: "너희는 세상의 빛이라 (마 5:14)",
      desc: "말씀과 매일 묵상, 42일 작정기도로 걷는 6주 제자훈련 교재입니다. 직분자의 자격부터 교회 생활까지, 교회를 세우는 사람의 길을 함께 배웁니다.",
      cover: "https://file.bookk.co.kr/thumbnails/products/6af0227ab530d7bf01cfe86f/thumbnail?w=600",
      items: [
        { title: "1권", sub: "직분자의 자격", price: "7,100원", url: "https://chaeknalgae-publishing.weejaes.workers.dev/books/hope-1" },
        { title: "2권", sub: "직분자와 담임목사의 관계", price: "7,200원", url: "https://chaeknalgae-publishing.weejaes.workers.dev/books/hope-2" },
        { title: "3권", sub: "직분자와 개인의 삶", price: "7,100원", url: "https://chaeknalgae-publishing.weejaes.workers.dev/books/hope-3" },
        { title: "4권", sub: "직분자의 교회 생활 · 예배와 헌금", price: "7,300원", url: "https://chaeknalgae-publishing.weejaes.workers.dev/books/hope-4" }
      ]
    },
    {
      series: "왜?",
      kind: "초대교회 새가족 양육 교재",
      tagline: "처음 신앙을 시작하는 분을 위한 4주 과정",
      desc: "\"왜 구원을 받아야 하지?\" \"왜 하필 예수님이지?\" 신앙을 처음 시작할 때 생기는 질문에 성경이 무엇이라 대답하는지 양육자와 함께 찾아갑니다.",
      cover: "https://file.bookk.co.kr/thumbnails/products/6ae88fb3b81461bb8ecd5fa4/thumbnail?w=600",
      items: [
        { title: "종이책", sub: "4주 과정 · 62쪽", price: "6,300원", url: "https://chaeknalgae-publishing.weejaes.workers.dev/books/new-members" }
      ]
    }
  ],

  /* 교회 소식 — tag: 공지 | 행사 | 모임 | 선교 | 기도
     until: "YYYY-MM-DD" 을 넣으면 그 날짜가 지나면 자동으로 숨겨집니다.
     화면에는 최근 4개가 보이고, 나머지는 '지난 소식 더 보기'로 펼쳐집니다. */
  news: [
    { date: "2026-12-20", tag: "선교", title: "대만 가오슝 단기선교를 감사로 마쳤습니다", body: "12월 18일(금)~20일(주일) 대만 가오슝 위먼교회에서 성탄 잔치와 주일예배로 섬기고 돌아왔습니다. 기도로 함께해 주신 모든 성도님께 감사드립니다. 선교보고 영상과 사진은 아래 '사역 이야기'에서 보실 수 있습니다." },
    { date: "2026-12-06", tag: "행사", until: "2026-12-11", title: "크리스마스 콘서트", body: "12월 11일(금) 성령집회 후 교회 주차장에서 크리스마스 콘서트를 엽니다. 인근 이웃들과 크리스마스의 은혜를 나눕니다. 금요일에는 주차장을 비워 주세요." },
    { date: "2026-12-06", tag: "모임", until: "2027-01-10", title: "직분자 교육 진행 중 (12/6 ~ 1/10)", body: "주일 오후예배 시간에 직분자 교육 1~6강이 진행됩니다. 교재 「교회가 희망입니다」 1권을 준비해 주세요." },
    { date: "2026-12-06", tag: "공지", title: "매월 첫째 주일은 학생부 참여 예배", body: "매월 첫째 주일에는 학생부가 대예배실에서 어른들과 함께 예배합니다." },
    { date: "2026-11-29", tag: "공지", title: "찬양대 새 이름은 ‘가브리엘 찬양대’입니다", body: "함께 기도하며 이름을 지어 주신 모든 성도님께 감사드립니다." },
    { date: "2026-11-29", tag: "공지", title: "예배 장소 안내", body: "주일 오후예배는 본교회(용운 성전)에서 드립니다. 목요 구국성회는 모이지 않습니다." },
    { date: "2026-11-29", tag: "모임", until: "2026-12-06", title: "운영위원회 모임", body: "12월 6일 오후예배 후에 운영위원회 모임을 갖습니다." },
    { date: "2026-11-29", tag: "기도", title: "성탄 발표회와 단기선교를 위해", body: "학생부 성탄절 발표회(12월 25일) 준비와 대만 가오슝 단기선교(12월 18~20일)를 위해 기도해 주십시오." },
    { date: "2026-11-16", tag: "선교", title: "광양 초교파 연합성회를 감사로 마쳤습니다", body: "11월 15일 주일 저녁, 전남 광양 초교파 연합성회에서 여러 교회 성도들과 함께 추수감사예배를 드렸습니다. 기도로 함께해 주신 모든 성도님께 감사드립니다. 현장 스케치 영상과 사진은 아래 '사역 이야기'에서 보실 수 있습니다." },
    { date: "2026-11-08", tag: "공지", until: "2026-11-15", title: "11월 15일은 추수감사주일입니다", body: "설교 본문 신명기 26장 1-11절을 미리 읽으시고, 감사의 예물과 감사 제목을 준비해 주십시오." },
    { date: "2026-11-08", tag: "모임", title: "새가족 말씀 양육", body: "11월 13일(금) 금요성령집회부터 전 교인이 새가족 교육 과정에 함께 참여해 훈련받습니다." },
    { date: "2026-11-08", tag: "기도", until: "2026-11-19", title: "수험생을 위해 기도해 주세요", body: "11월 19일(목) 수능을 치르는 학생들을 위해 기도해 주십시오. 학생부는 이날 응원 모임을 갖습니다." },
    { date: "2026-11-08", tag: "선교", title: "대만 가오슝 단기선교", body: "12월 18일(금)~20일(주일) 단기선교팀의 준비를 위해 계속 기도해 주십시오." },
    { date: "2026-11-08", tag: "공지", until: "2026-11-22", title: "찬양대 이름 공모", body: "찬양대 이름과 그 뜻(성경 구절)을 11월 22일(주일)까지 담임목사님께 제출해 주십시오." }
  ],

  /* 주보: file 에 PDF 경로 (bulletins 폴더). file 이 "" 이면 '다음 주 예고' 카드로 표시
     ※ 헌금자 명단이 있는 면은 빼고 올리세요 */
  bulletins: [
    { date: "2026-12-20", no: "", title: "새 생명을 주시는 예수", text: "디도서 3:4~7 · 대림절 넷째 주일", file: "bulletins/2026-12-20.html" },
    { date: "2026-12-13", no: "", title: "믿음으로 의롭다 하심", text: "로마서 3:23~26 · 대림절 셋째 주일", file: "bulletins/2026-12-13.html" },
    { date: "2026-12-06", no: "", title: "우리 죄를 지신 하나님의 어린양", text: "요한복음 1:29 · 대림절 둘째 주일", file: "bulletins/2026-12-06.html" },
    { date: "2026-11-29", no: "", title: "약속대로 오신 구원자", text: "이사야 9:6-7 · 대림절 첫째 주일", file: "bulletins/2026-11-29.html" },
    { date: "2026-11-15", no: "", title: "첫 열매를 드리는 감사", text: "신명기 26:1-11 · 추수감사주일", file: "bulletins/2026-11-15.html" },
    { date: "2026-11-08", no: "", title: "날마다 더하게 하시는 교회", text: "사도행전 2:42-47", file: "bulletins/2026-11-08.html" },
    { date: "2026-10-25", no: "", title: "말씀 위에 다시 서는 교회", text: "사도행전 11:19-26 · 종교개혁주일", file: "bulletins/2026-10-25.html" }
  ],

  /* 주요 행사 */
  events: [
    { date: "2026-11-13", title: "새가족 말씀 양육 시작", desc: "금요성령집회 · 전 교인 참여" },
    { date: "2026-11-15", title: "추수감사주일", desc: "신명기 26:1-11 · 감사의 예물과 감사 제목" },
    { date: "2026-11-15", title: "광양 연합성회", desc: "전남 광양 초교파 연합성회 · 저녁" },
    { date: "2026-11-19", title: "수험생 응원 모임", desc: "학생부 · 수능일" },
    { date: "2026-11-22", title: "찬양대 이름 공모 마감", desc: "이름과 뜻(성경 구절) 제출" },
    { date: "2026-11-29", title: "대림절 시작", desc: "대림절 첫째 주일 · 직분자 세미나 오리엔테이션" },
    { date: "2026-12-06", title: "직분자 교육 1강", desc: "주일 오후예배 · 「교회가 희망입니다」 1권 · 예배 후 운영위원회" },
    { date: "2026-12-11", title: "크리스마스 콘서트", desc: "금요성령집회 후 · 교회 주차장 · 이웃 초청" },
    { date: "2026-12-18", title: "대만 가오슝 단기선교", desc: "12월 18일(금) ~ 20일(주일)" },
    { date: "2026-12-25", title: "성탄절 발표회", desc: "학생부 성탄 발표회" },
    { date: "2027-01-10", title: "직분자 교육 6강", desc: "주일 오후예배 · 직분자 교육 마지막 강의" }
  ],

  /* 교회 사진: images 폴더에 같은 이름으로 넣으면 자동 반영 */
  gallery: [
    { src: "images/gallery-1.jpg", caption: "주일 예배", wide: true },
    { src: "images/gallery-2.jpg", caption: "샬롬 찬양대" },
    { src: "images/gallery-3.jpg", caption: "주일학교 사무엘반" },
    { src: "images/gallery-4.jpg", caption: "목장 예배" },
    { src: "images/gallery-5.jpg", caption: "용운 성전", wide: true }
  ],

  /* 사역 이야기 — 새 사역은 맨 위에 추가하세요.
     photos: images/ministry 폴더의 사진 (첫 사진이 크게 보입니다, 1~3장 권장) */
  ministries: [
    {
      place: "대만 가오슝 · 浸信會我們教會高雄堂",
      title: "대만 가오슝 주일예배 말씀, 믿음으로 걸어갈 때",
      verse: "“그 성에 큰 기쁨이 있더라” (행 8:8)",
      text: [
        "대만 가오슝 단기선교 중 12월 20일 주일예배에서 전해진 말씀입니다. 한국어 설교를 중국어로 통역하며, 두 나라 성도들이 함께 말씀을 들었습니다.",
        "박해로 흩어진 사람들이 두루 다니며 복음을 전한 사도행전 8장의 말씀과, 부족했던 선교 재정을 하나님께서 채워 주신 간증이 담겨 있습니다.",
        "우리가 믿음으로 발을 내디딜 때 함께하시는 하나님을 영상으로 만나 보세요."
      ],
      tags: ["주일예배 말씀", "대만 가오슝", "단기선교"],
      video: { src: "images/ministry/kaohsiung-sermon-2026.mp4", poster: "images/ministry/kaohsiung-sermon-2026.jpg", caption: "주일예배 말씀 영상 · 7분" },
      photos: [
        { src: "images/ministry/kaohsiung-sermon-1.jpg", caption: "통역과 함께 전한 말씀" },
        { src: "images/ministry/kaohsiung-sermon-2.jpg", caption: "주일, 예배당에서" },
        { src: "images/ministry/kaohsiung-sermon-3.jpg", caption: "함께 모인 선교팀" },
        { src: "images/ministry/kaohsiung-sermon-4.jpg", caption: "공항에서 함께한 선교팀" }
      ]
    },
    {
      place: "대만 가오슝 · 浸信會我們教會高雄堂",
      title: "대만 가오슝 단기선교, 그 성에 큰 기쁨이 있더라",
      verse: "“그 흩어진 사람들이 두루 다니며 복음의 말씀을 전할새 … 그 성에 큰 기쁨이 있더라” (행 8:4, 8)",
      text: [
        "12월 18일(금)부터 20일(주일)까지 2박 3일, 초대교회 선교팀이 대만 가오슝의 위먼교회(我們教會)를 찾아 함께 섬겼습니다. 토요일에는 아침 예배와 기도로 하루를 열고, 거리로 나가 전도지를 나누며 이웃들을 초대했습니다.",
        "이어진 성탄 잔치에서는 정성껏 준비한 음식과 풍선, 페이스페인팅, 바이올린과 플루트 캐럴, 중국어 찬양으로 예수님의 나심을 전했습니다. 주일에는 사도행전 8장 말씀으로 함께 예배드리고, 식탁에 둘러앉아 교제했습니다.",
        "“하나님이 인도하시는 여호와 이레를 경험하고 왔습니다.” 다녀온 집사님의 고백입니다. 기도로 함께해 주신 모든 성도님께 감사드립니다. 가오슝 땅과 앞으로의 선교를 위해 계속 기도해 주세요."
      ],
      tags: ["해외선교", "대만 가오슝", "단기선교"],
      video: { src: "images/ministry/kaohsiung-mission-2026.mp4", poster: "images/ministry/kaohsiung-mission-2026.jpg", caption: "선교보고 영상 · 7분" },
      photos: [
        { src: "images/ministry/kaohsiung-mission-1.jpg", caption: "주일예배 후 가오슝 성도들과 함께" },
        { src: "images/ministry/kaohsiung-mission-2.jpg", caption: "전도지를 들고 거리로" },
        { src: "images/ministry/kaohsiung-mission-3.jpg", caption: "교회 앞에서 만난 이웃들" },
        { src: "images/ministry/kaohsiung-mission-4.jpg", caption: "중국어로 올려 드린 찬양" },
        { src: "images/ministry/kaohsiung-mission-5.jpg", caption: "함께 드린 주일예배" }
      ]
    },
    {
      place: "전남 광양 · 초교파 연합성회",
      title: "광양 초교파 연합성회, 함께 드린 추수감사예배",
      verse: "“감사함으로 그의 문에 들어가며 찬송함으로 그의 궁정에 들어가서 그에게 감사하며 그의 이름을 송축할지어다” (시 100:4)",
      text: [
        "11월 15일 주일 저녁, 전남 광양에서 열린 초교파 연합성회에 초대교회가 함께했습니다. 여러 교회 성도들이 한자리에 모여 추수감사예배를 드리고 말씀을 나누었습니다.",
        "교회와 교파를 넘어 한마음으로 찬양하며, 한 해의 열매를 주신 하나님께 감사를 올려 드린 귀한 시간이었습니다. 기도로 함께해 주신 모든 성도님께 감사드립니다."
      ],
      tags: ["연합집회", "전남 광양", "추수감사"],
      video: { src: "images/ministry/gwangyang-sketch.mp4", poster: "images/ministry/gwangyang-sketch.jpg", caption: "현장 스케치 영상 · 1분 30초" },
      photos: [
        { src: "images/ministry/gwangyang-2.jpg", caption: "함께 올려 드린 찬양" },
        { src: "images/ministry/gwangyang-1.jpg", caption: "말씀 선포", pos: "center 25%" },
        { src: "images/ministry/gwangyang-3.jpg", caption: "한자리에 모인 성도들" },
        { src: "images/ministry/gwangyang-4.jpg", caption: "추수감사예배 현장" },
        { src: "images/ministry/gwangyang-5.jpg", caption: "예배를 섬긴 찬양팀" }
      ]
    },
    {
      place: "대만 가오슝 · 浸信會我們教會高雄堂",
      title: "가오슝, 유원일·조혜경 선교사님과 함께",
      verse: "“내 집은 만민이 기도하는 집이라 일컬음이 될 것임이라” (사 56:7)",
      text: [
        "대만 가오슝에서 침례회 ‘우리교회 고웅당’을 섬기시는 유원일·조혜경 선교사님을 찾아가 예배 처소를 함께 둘러보고 교제했습니다.",
        "‘만민이 기도하는 집’이라는 이름처럼, 이 작은 예배당이 가오슝의 많은 영혼이 주께 돌아오는 기도의 집이 되기를 함께 기도합니다. 12월 단기선교를 위해서도 계속 기도로 함께해 주세요."
      ],
      tags: ["해외선교", "대만 가오슝", "선교사 동역"],
      photos: [
        { src: "images/ministry/kaohsiung-1.jpg", caption: "유원일·조혜경 선교사님과 함께" },
        { src: "images/ministry/kaohsiung-2.jpg", caption: "浸信會我們教會高雄堂 · 만민이 기도하는 집" },
        { src: "images/ministry/kaohsiung-3.jpg", caption: "함께 둘러본 예배 처소" }
      ]
    }
  ],

  /* 처음 오신 분 안내 */
  visit: [
    { t: "오시는 길", d: "용운 성전은 대전 동구 백룡로 131(용방마을아파트·용운고층주공아파트 사이)에 있고, 교회 바로 옆 주차장을 이용하시면 돼요." },
    { t: "맞이", d: "처음 오신 분들을 주님의 이름으로 진심으로 환영합니다. 안내 위원이 자리까지 안내해 드려요." },
    { t: "예배 후", d: "예배를 마치고 새가족 양육이 있어요. 안내 위원과 교역자의 안내를 따라 편하게 함께하시면 됩니다." }
  ],

  /* 성전별 찾아오시는 길 (첫 번째가 처음에 보입니다) */
  campuses: [
    {
      name: "용운 성전",
      address: "대전광역시 동구 백룡로 131",
      detail: "(용운동)",
      directions: [
        ["위치", "용방마을아파트 · 용운고층주공아파트 인근"],
        ["예배", "주일·수요예배 · 금요성령집회 · 새벽기도회 · 저녁기도회(8:00)"],
        ["주차", "교회 바로 옆 주차장 이용"]
      ]
    }
  ],

  /* ★ 교회 비전 · 핵심가치 (사도행전 2:42-47 바탕 초안 — 확인 필요) */
  vision: {
    verse: "그들이 사도의 가르침을 받아 서로 교제하고 떡을 떼며 오로지 기도하기를 힘쓰니라 — 사도행전 2:42",
    values: [
      { k: "WORD", t: "말씀으로 세워지는 교회", d: "1년 동안 사도행전을 함께 묵상하며, 강단과 가정과 일터가 같은 말씀으로 이어집니다." },
      { k: "FELLOWSHIP", t: "기도와 사랑으로 하나 되는 교회", d: "매일 저녁기도회와 목장 모임으로 서로의 삶을 돌보며 하나님의 가족이 되어 갑니다." },
      { k: "MISSION", t: "땅끝까지 증인 되는 교회", d: "대전 동구의 이웃에서 대만 가오슝까지, 성령의 능력으로 복음을 들고 나아갑니다." }
    ]
  },

  /* ★ 다음세대 (예배 시간은 위 services 와 같게) */
  nextgen: [
    { name: "주일학교 사무엘반", who: "어린이", time: "주일 오전 10:00 · 용운 성전", verse: "사무엘이 자라매 여호와께서 그와 함께 계시니라 (삼상 3:19)",
      d: "사무엘처럼 어려서부터 하나님의 음성을 듣는 아이로 자라도록, 말씀과 찬양과 기도로 함께합니다." },
    { name: "학생부 루티드", who: "중·고등부", time: "주일 오전 10:00 · 용운 성전", verse: "그리스도 안에 뿌리를 박으며 세움을 받아 (골 2:7)",
      d: "‘뿌리내린(Rooted)’ 세대. 어른 예배와 같은 사도행전 본문으로, 흔들리는 시기에도 말씀에 뿌리내린 청소년으로 세워 갑니다." }
  ],

  /* ★ 목장(소그룹) */
  smallgroup: {
    d: "목장은 가까운 성도들이 한 주에 한 번 모여 함께 밥을 먹고, 말씀을 나누고, 서로를 위해 기도하는 작은 교회입니다. 큰 예배에서 다 나누지 못한 삶의 이야기를 목장에서 나눕니다.",
    steps: ["새가족 성경공부 4주", "침례 교육", "목장(소그룹)", "직분자 교육"]
  },

  /* 유튜브 업로드 목록(최근 설교) — 채널 ID 의 UC 를 UU 로 바꾼 값 */
  sermonPlaylist: "UUVKjh1nHqVUfyDqZlj_o3_Q",

  /* 찾아오시는 길 상세 (예전 형식 — campuses 가 있으면 쓰이지 않음) */
  directions: [
    ["위치", "용방마을아파트 · 용운고층주공아파트 인근"],
    ["성전", "용운 성전 (주일·수요·금요·새벽·저녁기도회)"],
    ["주차", "교회 바로 옆 주차장 이용"]
  ]
};
