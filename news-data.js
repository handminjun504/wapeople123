(function () {
    'use strict';

    // 경리소식 글 메타데이터
    // 새 글 추가 방법:
    //   1) news/{slug}.html 파일을 news/_template.html을 복사하여 작성
    //   2) 아래 배열의 맨 앞(최신 글이 위로 오도록)에 객체 1개를 추가
    //
    // 필드:
    //   slug      : URL의 마지막 부분 (영문/숫자/하이픈 권장, 예: '2026-05-21-policy-fund-spring')
    //   title     : 글 제목
    //   category  : 카테고리 — '정책자금' | '지원금' | '경리뉴스' | '실무팁'
    //   date      : 작성일 'YYYY-MM-DD'
    //   summary   : 1~2줄 요약 (목록 카드 + meta description 활용 가능)
    //   cover     : (선택) 썸네일 이미지 경로 — 미지정 시 카테고리별 기본 그라디언트 사용
    //   url       : '/news/{slug}'
    window.WA_NEWS_DATA = [
    {
        slug: 'saeopjang-ijeon-seoryu-singo',
        title: '사업장을 옮길 때, 경리가 챙기는 서류와 신고',
        category: '실무팁',
        date: '2026-12-17',
        summary: '사업장을 옮길 때 챙길 서류와 순서를 정리했습니다. 이전 전 임대차·등기 서류, 사업자등록 정정, 4대보험 사업장 소재지 변경, 근무장소 변경 통지, 이전 후 주소 일괄 변경을 다룹니다. 신고 의무 판단은 세무사·행정사 영역입니다.',
        cover: '',
        url: 'news/saeopjang-ijeon-seoryu-singo.html'
    },

    {
        slug: 'byeongwon-wonmu-magam-sunseo',
        title: '병원·의원 원무 마감, 급여 확정과 어긋날 때 맞추는 순서',
        category: '실무팁',
        date: '2026-12-15',
        summary: '병원·의원 원무 마감과 급여 확정의 기준일이 어긋나는 자리를 정리했습니다. 월말 순서, 월말 입·퇴사 처리, 시점을 맞추는 세 줄 표와 인계표를 다룹니다. 수가·진료비와 급여·보험 판단은 의료·노무·세무 영역입니다.',
        cover: '',
        url: 'news/byeongwon-wonmu-magam-sunseo.html'
    },

    {
        slug: 'eopmuyong-seungyongcha-unhaeng-girok',
        title: '업무용 승용차, 연말에 운행기록과 비용을 맞춰두는 순서',
        category: '실무팁',
        date: '2026-12-13',
        summary: '업무용 승용차를 연말에 정리하는 순서를 운행일지 마감, 근거 네 갈래(운행기록·주유·정비·보험), 1월에 세무사에게 넘길 서류 묶음으로 정리했습니다. 업무 사용 판정과 손금 처리는 세무사 영역입니다.',
        cover: '',
        url: 'news/eopmuyong-seungyongcha-unhaeng-girok.html'
    },

    {
        slug: 'mijigeup-seongeup-biyong',
        title: '미지급비용·선급비용, 12월에 세워두면 1월 결산이 가벼워집니다',
        category: '실무팁',
        date: '2026-12-10',
        summary: '미지급비용과 선급비용을 12월에 어떻게 세우고 1월에 어떻게 반제하는지 절차로 정리했습니다. 발생 근거 남기기, 계정과 귀속월 정하는 순서, 반제·상계 확인 항목을 다룹니다. 손금 시기와 증빙 요건 판단은 세무사 영역입니다.',
        cover: '',
        url: 'news/mijigeup-seongeup-biyong.html'
    },

    {
        slug: 'yutyubeo-keurieiteo-jeongsan',
        title: '유튜버 정산, 플랫폼·광고·협찬·굿즈 네 갈래로 나눠 봅니다',
        category: '실무팁',
        date: '2026-12-08',
        summary: '유튜버 수익을 정산하는 네 갈래(플랫폼 수익·광고·협찬·굿즈)와 정산 주기, 통장 대사, 증빙 처리 경계를 정리했습니다. 수익 구분과 세무 처리는 세무사 영역입니다.',
        cover: '',
        url: 'news/yutyubeo-keurieiteo-jeongsan.html'
    },

            {
        slug: 'sangyeogeum-seonggwageup-woncheonse',
        title: '상여금·성과급, 원천세와 4대보험은 어떻게 달라지나',
        category: '실무팁',
        date: '2026-12-06',
        summary: '상여금·성과급을 지급할 때 원천세와 4대보험, 급여대장 표기가 어떻게 달라지는지 정리했습니다. 지급 시점과 귀속월, 보험별 반영 시점 차이, 명세서 표기 방법을 다룹니다. 세액 계산과 공제 판단은 세무사 영역입니다.',
        cover: '',
        url: 'news/sangyeogeum-seonggwageup-woncheonse.html'
    },

    {
        slug: 'gyeongri-12wol-eopmu-jeongri',
        title: '12월에 끝내야 하는 경리 업무 정리',
        category: '실무팁',
        date: '2026-12-05',
        summary: '12월 10일 원천세, 연말정산 준비, 재고 실사, 가지급금 정리까지 12월에 끝내야 하는 경리 업무를 한 장으로 묶었습니다. 대표가 직접 볼 항목과 장부 담당자 몫을 나눠 체크리스트로 정리했습니다. 세무 판단은 세무사 영역입니다.',
        cover: '',
        url: 'news/gyeongri-12wol-eopmu-jeongri.html'
    },

    {
        slug: 'yeonmal-gansohwa-jaryo-junbi',
        title: '연말정산 간소화자료, 1월에 몰리기 전에 준비할 것',
        category: '실무팁',
        date: '2026-12-04',
        summary: '연말정산 간소화자료가 열리기 전에 경리가 준비해 둘 항목을 정리했습니다. 직원별 제출 서류 목록, 작년 자료 대조, 누락 예상 항목, 1월 첫 주 실행 순서를 다룹니다. 공제 판단은 세무사 영역입니다.',
        cover: '',
        url: 'news/yeonmal-gansohwa-jaryo-junbi.html'
    },

    {
        slug: 'bugase-singo-cheotju-sunseo',
        title: '부가세 신고, 12월 첫 주에 끝내는 순서',
        category: '실무팁',
        date: '2026-12-02',
        summary: '부가세 2기 확정신고를 12월 첫 주에 정리해 두는 실행 순서를 담았습니다. 자료 마감, 신고서 작성, 검토 요청, 납부 준비를 순서대로 정리했습니다. 납부·환급 금액 판단은 세무사 영역입니다.',
        cover: '',
        url: 'news/bugase-singo-cheotju-sunseo.html'
    },

    {
        slug: 'helsgiang-hoewongwon-gangsa-jeongsan',
        title: '헬스장·필라테스 경리, 회원권과 강사 정산은 이렇게 맞춥니다',
        category: '실무팁',
        date: '2026-12-01',
        summary: '헬스장·필라테스에서 회원권 결제·이월·환불·양도를 대사하고 강사료를 정산하는 절차를 정리했습니다. 월 마감에서 확인할 세 줄과 기록 방법을 다룹니다. 환불 규정과 근로조건 판단은 전문가 영역입니다.',
        cover: '',
        url: 'news/helsgiang-hoewongwon-gangsa-jeongsan.html'
    },

    {
        slug: 'segeumgyesanseo-balsaeng-sigi',
        title: '세금계산서 발행 시기, 언제 끊어야 하나',
        category: '실무팁',
        date: '2026-11-30',
        summary: '세금계산서 발행 시기를 공급 시기와 발행 시기로 나눠 정리했습니다. 공급일과 발행일이 어긋나는 경우, 선발행·후발행이 필요한 상황, 월 마감에서 확인할 항목을 다룹니다. 공급시기 판단은 세무사 영역입니다.',
        cover: '',
        url: 'news/segeumgyesanseo-balsaeng-sigi.html'
    },

    {
        slug: '2027-coejeoimgeum-geupeyopyo',
        title: '최저임금 2027, 1월 급여표에 반영하기 전에 확인할 것',
        category: '실무팁',
        date: '2026-11-29',
        summary: '2027년 최저임금은 시간급 10,700원, 월 환산 2,236,300원(209시간 기준)입니다. 이 금액을 기준으로 급여표 반영 전 확인할 항목(209시간 구조, 수습 감액 요건, 주휴수당 포함 관계, 4대보험·인건비 영향을 정리했습니다.',
        cover: '',
        url: 'news/2027-coejeoimgeum-geupeyopyo.html'
    },

    {
        slug: 'yeonmal-jeongsan-miriboegi-gyeongni',
        title: '연말정산 미리보기, 경리가 12월 전에 직원에게 안내할 것',
        category: '실무팁',
        date: '2026-11-28',
        summary: '연말정산 미리보기 서비스를 경리 관점에서 정리했습니다. 직원 안내문에 담을 내용, 12월 전 급여·증빙 대사, 1월 간소화자료 대비까지 순서대로 다룹니다. 환급액 계산과 공제 판단은 세무사 영역입니다.',
        cover: '',
        url: 'news/yeonmal-jeongsan-miriboegi-gyeongni.html'
    },

    {
        slug: 'yeoncha-balsaeng-gijun',
        title: '연차 발생 기준, 1년 미만과 1년 이후가 다릅니다',
        category: '실무팁',
        date: '2026-11-27',
        summary: '연차 발생 기준을 1년 미만과 1년 이상으로 나눠 정리했습니다. 입사일 기준과 회계연도 기준의 차이; 발생 일수를 확인하는 순서, 급여대장에 남기는 방법을 다룹니다. 개별 사안 판단은 노무사 영역입니다.',
        cover: '',
        url: 'news/yeoncha-balsaeng-gijun.html'
    },

    {
        slug: 'woncheonse-yeongan-daesa',
        title: '원천세 연간 대사, 12월 전에 맞춰둘 것',
        category: '실무팁',
        date: '2026-11-26',
        summary: '1월부터 12월까지 원천세 신고 금액과 급여대장을 월별로 맞춰보는 절차를 정리했습니다. 대사 기준 세 가지, 12개월 표 만드는 순서, 차이가 나는 흔한 원인을 다룹니다. 납부세액·환급·가산세 판단은 세무사 영역입니다.',
        cover: '',
        url: 'news/woncheonse-yeongan-daesa.html'
    },

    {
        slug: '5in-miman-gasansudang',
        title: '5인 미만 사업장, 가산수당이 붙는 자리와 안 붙는 자리',
        category: '실무팁',
        date: '2026-11-25',
        summary: '5인 미만 사업장에서 급여대장에 가산(할증) 항목이 붙는 자리와 붙지 않는 자리를 구분했습니다. 연장·야간·휴일 가산과 연차의 적용 범위, 실제 근로시간 임금과의 차이, 급여대장 표시 방법을 정리했습니다. 상시근로자 수 판정은 노무사 확인이 필요합니다.',
        cover: '',
        url: 'news/5in-miman-gasansudang.html'
    },

    {
        slug: 'hagwon-jaego-sugangryo-jeongsan',
        title: '학원 경리, 교재 재고와 수강료 정산은 이렇게 남깁니다',
        category: '실무팁',
        date: '2026-11-24',
        summary: '학원 경리에서 매달 부딪히는 교재·교구 재고 관리와 수강료 정산 절차를 정리했습니다. 재고 수량 맞추기, 수강료 입금과 수강 기간 짝짓기, 미수금 관리, 강사료 대사까지 경리 실무 순서로 다룹니다.',
        cover: '',
        url: 'news/hagwon-jaego-sugangryo-jeongsan.html'
    },

    {
        slug: 'geullo-gyeyakseo-seomyeon-bogwan',
        title: '근로계약서, 서면에 들어가야 하는 항목과 보관 방법',
        category: '실무팁',
        date: '2026-11-23',
        summary: '근로계약서에 서면으로 적어야 하는 항목(임금·소정근로시간·휴일·연차·업무·장소), 기간제·단시간 근로자의 별도 기재 사항, 교부와 보관 방법, 내용이 바뀔 때 다시 쓰는 기준을 경리 실무 순서로 정리했습니다.',
        cover: '',
        url: 'news/geullo-gyeyakseo-seomyeon-bogwan.html'
    },

    {
        slug: 'yeoncha-sudang-gyeolsan-cheori',
        title: '연차수당, 남은 연차 정산은 급여대장에서 어떻게 처리하나',
        category: '실무팁',
        date: '2026-11-22',
        summary: '남은 연차를 급여에서 정산하는 절차를 정리했습니다. 미사용 일수 확인, 1일 통상임금 산정, 수당 항목 분리, 공제 확인, 명세서 표시 순서와 퇴사자 정산 시 확인할 점을 다룹니다. 연차 발생·소멸 판단은 노무사 영역입니다.',
        cover: '',
        url: 'news/yeoncha-sudang-gyeolsan-cheori.html'
    },

    {
        slug: 'ju-hyusageupdang-gyeosan',
        title: '주휴수당, 급여대장에서 어떻게 계산되는가',
        category: '실무팁',
        date: '2026-11-21',
        summary: '주휴수당의 요건(4주 평균 1주 소정근로시간 15시간 이상·개근)과 계산 구조(1일 소정근로시간 × 시급), 급여대장에 반영하는 방법과 자주 헷갈리는 지점을 정리했습니다. 지급 대상 여부의 판단은 노무사 확인이 필요합니다.',
        cover: '',
        url: 'news/ju-hyusageupdang-gyeosan.html'
    },

    {
        slug: 'semujosa-tongji-daeung-junbi',
        title: '세무조사 통지를 받았을 때, 경리가 준비할 것',
        category: '실무팁',
        date: '2026-11-20',
        summary: '세무조사 통지서를 받은 뒤 확인할 것(세목·기간·범위·일정)과 경리가 준비할 자료 목록, 세무사·조력자 상담 순서, 하지 말아야 할 행동을 정리했습니다. 조사 대응의 판단은 세무사·조력자 영역입니다.',
        cover: '',
        url: 'news/semujosa-tongji-daeung-junbi.html'
    },

    {
        slug: 'gaseugeum-gajigeupgeum-gyeolsan-jeongri',
        title: '가수금·가지급금, 12월 결산 전에 정리할 것',
        category: '실무팁',
        date: '2026-11-19',
        summary: '가수금과 가지급금의 차이, 12월 결산 전에 확인해야 하는 이유와 정리 대상인지 확인하는 절차(계정별 원장→성격 분류→증빙 확인→세무사 전달)를 정리했습니다. 인정이자 계산과 소득처분 판단은 담당 세무사 영역입니다.',
        cover: '',
        url: 'news/gaseugeum-gajigeupgeum-gyeolsan-jeongri.html'
    },

    {
        slug: 'gyeongri-naebutongje-checklist',
        title: '경리 내부통제 체크리스트, 매달 한 장으로 남기는 5줄',
        category: '실무팁',
        date: '2026-11-18',
        summary: '내부통제를 제도가 아니라 매달 한 장의 기록으로 운영하는 방법. 대사 결과·승인 기록·하루 마감·바뀐 계좌 확인 경로·퇴사자 권한 회수 다섯 줄과, 확인일·확인자·예외를 남기는 표 작성법을 정리했습니다.',
        cover: '',
        url: 'news/gyeongri-naebutongje-checklist.html'
    },

    {
        slug: 'toejikgeum-jigeupgijun-hwaggin',
        title: '퇴직금 지급기준, 경리가 확인할 3가지',
        category: '실무팁',
        date: '2026-11-17',
        summary: '퇴직금 지급 대상(계속근로 1년 이상·주 15시간 이상)과 평균임금 산정, 퇴직 후 14일 지급 기한, 경리가 퇴사자 정산에서 확인할 세 가지를 정리했습니다. 계산 예시는 조건만 제시하며, 판단은 노무·세무 전문가 확인이 필요합니다.',
        cover: '',
        url: 'news/toejikgeum-jigeupgijun-hwaggin.html'
    },

    {
        slug: '4dae-boheomyoryul-insang-sillyeong',
        title: '4대보험료율 인상, 실수령액이 줄었을 때 설명하는 법',
        category: '실무팁',
        date: '2026-11-15',
        summary: '2026년 4대보험 요율(국민연금 9.5%·건강보험 7.19% 등) 변동으로 실수령액이 줄었을 때, 급여명세서에서 확인할 자리와 직원에게 설명하는 방법을 정리했습니다. 요율은 법령·고시로 정해지므로 공단 확인이 필요합니다.',
        cover: '',
        url: 'news/4dae-boheomyoryul-insang-sillyeong.html'
    },

    {
        slug: 'miyongsil-kadeu-jeongsan-daesa',
        title: '미용실·네일샵 카드·간편결제 정산, 매달 어긋나는 자리',
        category: '실무팁',
        date: '2026-11-14',
        summary: '미용실·네일샵에서 카드·간편결제·현금 매출이 섞일 때 매달 어긋나는 자리와 대사 순서를 정리했습니다. 매출은 발생일, 입금은 정산일 기준으로 나눠 적고 수수료는 비용으로 처리하는 방법, 정산 예정액과 통장 입금액 대조, 소모품·약품 처리까지 다룹니다.',
        cover: '',
        url: 'news/miyongsil-kadeu-jeongsan-daesa.html'
    },

    {
        slug: 'toejik-yeongeum-dc-gyeongri',
        title: '퇴직연금 DC, 경리가 매달 확인할 3가지',
        category: '실무팁',
        date: '2026-11-13',
        summary: '확정기여형(DC) 퇴직연금에서 경리가 매달 확인할 세 가지 — 부담금 납입(연간 임금총액의 12분의 1 이상), 운용지시 접수·보관, 세액공제·퇴사자 정산 자료. 운용·수익률 조언은 다루지 않으며, 부담금 기준과 납입 주기는 규약·금융기관 안내 확인이 필요합니다.',
        cover: '',
        url: 'news/toejik-yeongeum-dc-gyeongri.html'
    },

    {
        slug: 'bugase-singo-sijeun-2gi-jeongri',
        title: '부가세 신고 시즌, 2기 확정신고 전에 정리할 것',
        category: '실무팁',
        date: '2026-11-12',
        summary: '2기 확정신고(법인 10~12월·개인 7~12월, 다음 해 1월 1~25일)를 앞두고 11월에 정리해 둘 매출·매입 증빙, 유형별 신고 횟수 차이, 신고 전에 자주 어긋나는 지점을 정리했습니다. 예정고지와 확정신고의 역할 구분, 세무 판단은 담당 세무사 영역입니다.',
        cover: '',
        url: 'news/bugase-singo-sijeun-2gi-jeongri.html'
    },

    {
        slug: 'ipsa-cheotdal-geupeo-4dae-woncheonse',
        title: '입사 첫 달 급여, 4대보험·원천세는 어느 달에 잡힐까',
        category: '실무팁',
        date: '2026-11-11',
        summary: '첫 급여에서 4대보험·원천세가 어느 달에 잡히는지, 취득신고 기한(건강보험 14일·국민연금·고용·산재 다음 달 15일)과 원천세 신고월(지급일 기준 다음 달 10일)을 순서대로 정리했습니다. 부과 시작 월은 공단 고지서로 확인해야 합니다.',
        cover: '',
        url: 'news/ipsa-cheotdal-geupeo-4dae-woncheonse.html'
    },

    {
        slug: 'hyeongeum-yeongsujeung-balgup-nurak',
        title: '현금영수증 발급·누락, 경리가 매달 확인할 것',
        category: '실무팁',
        date: '2026-11-11',
        summary: '현금영수증 발급 의무(소비자 요청·의무발행업종)와 자진발급 기한, 매달 발급내역과 매출을 대사하는 방법, 누락을 발견했을 때의 처리 순서와 가산세 기준(미발급 5%·의무발행업종 20%)을 정리했습니다. 세무 판단은 담당 세무사 영역입니다.',
        cover: '',
        url: 'news/hyeongeum-yeongsujeung-balgup-nurak.html'
    },

    {
        slug: 'imgeum-chebul-5nyeon-geupeobil-jeomgeom',
        title: '임금 체불 법정형 5년·5천만 원, 급여일 전에 볼 3가지',
        category: '실무팁',
        date: '2026-11-10',
        summary: '2026년 10월 8일 시행된 개정 근로기준법으로 임금 체불 법정형 상한이 5년·5천만 원으로 올라갔습니다. 벌칙이 걸리는 범위(임금·수당·퇴직금 구분), 합의로 끝나지 않는 경우와 예외, 급여일 전에 경리가 볼 세 가지를 정리했습니다. 체불 판단은 노무사·근로감독관 소관입니다.',
        cover: '',
        url: 'news/imgeum-chebul-5nyeon-geupeobil-jeomgeom.html'
    },

    {
        slug: 'sadaeboheom-chwideuk-sangsil-singo',
        title: '4대보험 취득·상실 신고, 입사와 퇴사가 같은 달에 겹칠 때',
        category: '실무팁',
        date: '2026-11-08',
        summary: '4대보험 취득·상실 신고 기한(건강보험 14일 이내, 국민연금·고용·산재 다음 달 15일)과 입사·퇴사가 같은 달에 겹칠 때 확인할 것, 상실신고 누락·이중 취득·소급 취득, 판단이 갈리는 지점을 문답으로 정리했습니다. 취득일·상실일 판단은 공단 확인이 필요합니다.',
        cover: '',
        url: 'news/sadaeboheom-chwideuk-sangsil-singo.html'
    },

    {
        slug: 'geupeo-myeongseo-gwandaerok-daesa',
        title: '급여명세서와 급여대장이 어긋날 때, 마감에서 볼 3가지',
        category: '실무팁',
        date: '2026-11-07',
        summary: '급여명세서와 급여대장이 갈라지는 세 자리(인원·공제·총액)와 마감 때 3단으로 확인하는 순서, 임금명세서에 남길 항목, 어긋남을 발견했을 때 처리 순서를 정리했습니다. 세무 판단은 담당 세무사 영역입니다.',
        cover: '',
        url: 'news/geupeo-myeongseo-gwandaerok-daesa.html'
    },

    {
        slug: 'yeonmal-annae-mun',
        title: '연말정산 서류 안내문, 11월에 이 문구로 정리해 두세요',
        category: '실무팁',
        date: '2026-11-06',
        summary: '12월에 몰리는 연말정산 서류 요청을 11월 안내문 한 장으로 줄이는 방법. 안내문에 들어갈 네 칸, 1차·2차 안내 문구 예시, 퇴사자 처리, 안내문에 넣으면 안 되는 표현을 정리했습니다.',
        cover: '',
        url: 'news/yeonmal-annae-mun.html'
    },

    {
        slug: 'goyong-tuja-gyehoekseo-semu-josa-jeoego',
        title: '정기 세무조사 선정 제외, 11/30까지 계획서 한 장',
        category: '실무팁',
        date: '2026-11-05',
        summary: '국세청이 2026년 10월 28일 발표한 세정지원 — 고용·투자 계획서를 내면 2025사업연도 정기 세무조사 선정에서 제외됩니다. 신청 기간(11/2~11/30), 고용·투자 요건, 제외 대상, 경리가 11월에 확인할 것을 정리했습니다. 세무 자문이 아니며, ‘선정 제외’는 ‘조사 면제’가 아닙니다.',
        cover: '',
        url: 'news/goyong-tuja-gyehoekseo-semu-josa-jeoego.html'
    },

    {
        slug: 'woncheonse-banginal-buap-seungin',
        title: '원천세 반기납부, 12월 신청 창구를 놓치면 반 년을 기다립니다',
        category: '실무팁',
        date: '2026-11-04',
        summary: '원천세 반기납부 승인의 대상(직전 연도 상시근로자 20명 이하), 신청 시기(6월·12월), 납부 기한(7/10·1/10), 경리가 11월에 확인할 것과 전환 시 달라지는 점을 정리했습니다. 세무 판단은 담당 세무사 영역입니다.',
        cover: '',
        url: 'news/woncheonse-banginal-buap-seungin.html'
    },

    {
        slug: 'yeonmal-jeongsan-11wol-junbi',
        title: '연말정산, 경리 담당자가 11월에 준비할 것',
        category: '실무팁',
        date: '2026-11-03',
        summary: '연말정산에서 회사·경리·세무사의 역할 구분, 11월에 미리 해 둘 급여대장 대사·증빙 수집·중도입사·퇴사자 정리, 1월 간소화자료부터 3월 지급명세서까지 흐름을 정리했습니다. 세무 판단은 담당 세무사 영역입니다.',
        cover: '',
        url: 'news/yeonmal-jeongsan-11wol-junbi.html'
    },

    {
        slug: 'maechul-segeumgyesanseo-nurak-hwagin',
        title: '매출 세금계산서 누락, 나중에 알았을 때 확인 순서',
        category: '실무팁',
        date: '2026-11-02',
        summary: '매출 세금계산서를 빠뜨린 걸 뒤늦게 발견했을 때 확인 순서(거래 사실·발급 여부·기록 대조)와 매월 대사 3종, 자주 하는 실수를 정리했습니다. 정정 방법과 신고는 담당 세무사 영역이고, 경리는 그 앞단의 원본 확인과 자료 정리를 맡습니다.',
        cover: '',
        url: 'news/maechul-segeumgyesanseo-nurak-hwagin.html'
    },

    {
        slug: 'sogongin-jeontongsijang-jiwonsa-eop',
        title: '소공인 판로개척·전통시장 안전관리 — 내 회사가 해당되나요?',
        category: '지원금',
        date: '2026-10-30',
        summary: '소공인 판로개척 지원사업과 전통시장 안전관리패키지의 대상·지원 내용·신청 시기, 자부담과 정산 증빙까지 경리 담당자가 확인할 것을 정리했습니다. 두 사업 모두 대상이 좁고 시기가 정해져 있어 공고 확인이 먼저입니다.',
        cover: '',
        url: 'news/sogongin-jeontongsijang-jiwonsa-eop.html'
    },

    {
        slug: 'uahan-sajangnim-salpimgigeum',
        title: '외식업 사장님, 갑작스러운 병원비 — 우아한사장님 살핌기금',
        category: '지원금',
        date: '2026-10-29',
        summary: '우아한사장님 살핌기금의 지원 내용(의료비 1인당 최대 1,700만원, 본인부담금 한정)과 대상(외식업·중위소득 140% 이하 또는 연매출 3억원 이하), 신청 시 필요한 서류와 경리 담당자가 준비할 것을 정리했습니다. 선정은 심사에 따르며, 개별 판단은 운영기관 확인이 필요합니다.',
        cover: '',
        url: 'news/uahan-sajangnim-salpimgigeum.html'
    },

    {
        slug: 'jaedojon-teukbyeoljageum-junbi',
        title: '폐업 후 다시 시작한 사장님 — 재도전특별자금, 무엇을 준비해야 할까',
        category: '정책자금',
        date: '2026-10-28',
        summary: '재도전특별자금의 대상(폐업 후 재창업 7년 미만, 채무조정 성실상환), 유형별 한도와 상환 구조, 재창업교육·폐업 증빙 등 신청 전에 준비할 것, 경리 담당자가 챙길 서류를 정리했습니다. 자격·한도·금리는 공고로 확인해야 합니다.',
        cover: '',
        url: 'news/jaedojon-teukbyeoljageum-junbi.html'
    },

    {
        slug: 'sin-yongchwiyak-sosanggongin-jageum',
        title: '신용점수 839점 이하 사장님 — 신용취약소상공인자금, 신청 전에 할 일',
        category: '정책자금',
        date: '2026-10-27',
        summary: '신용취약소상공인자금의 신청 조건(NCB 개인신용평점 839점 이하·업력 90일 이상·신용관리교육 사전 이수·체납·연체 제한), 한도와 상환 구조, 신청 전에 경리 담당자가 준비할 서류와 순서를 정리했습니다. 자격·금리·한도는 분기 공고로 확인해야 합니다.',
        cover: '',
        url: 'news/sin-yongchwiyak-sosanggongin-jageum.html'
    },

    {
        slug: 'cheongnyeon-goyong-yeongye-jageum',
        title: '청년고용연계자금, 대표가 청년이 아니어도 받을 수 있나요?',
        category: '정책자금',
        date: '2026-10-26',
        summary: '청년고용연계자금의 세 가지 신청 요건(청년 대표·청년 근로자 50% 이상·최근 1년 내 청년 고용), 한도와 상환 구조, 청년 고용 유지 조건, 경리 담당자가 확인·준비할 서류를 정리했습니다. 자격·금리·한도는 분기 공고로 확인해야 합니다.',
        cover: '',
        url: 'news/cheongnyeon-goyong-yeongye-jageum.html'
    },

    {
        slug: 'bugase-yejeonggoji-napbu',
        title: '부가세 예정고지서를 받았을 때 — 그냥 내면 되나요?',
        category: '실무팁',
        date: '2026-10-25',
        summary: '부가세 예정고지서를 받았을 때 고지 금액을 그대로 내면 되는지, 예정신고(10월 26일)와 예정고지(11월 2일)의 차이, 고지세액 산정 방식과 50만원 미만 미고지, 사업부진·조기환급 시 예정신고로 바꾸는 방법, 경리 담당자가 확인할 항목을 정리했습니다. 개별 판단은 담당 세무사 확인이 필요합니다.',
        cover: '',
        url: 'news/bugase-yejeonggoji-napbu.html'
    },

    {
        slug: 'misugeum-gwanri-maedal-chekri',
        title: '미수금 관리, 경리가 매달 챙기는 것',
        category: '실무팁',
        date: '2026-10-24',
        summary: '미수금과 외상매출금의 차이, 채권 연령표로 30·60·90일 구간을 나눠 보는 방법, 통장·장부 대사와 연락 순서, 90일 넘은 건의 처리 순서, 대손이 확정됐을 때 세무사에게 넘길 자료, 외주로 맡길 때 확인할 범위까지 정리했습니다. 회수 협상·법적 조치·대손 판단은 회사와 전문가의 영역입니다.',
        cover: '',
        url: 'news/misugeum-gwanri-maedal-chekri.html'
    },

    {
        slug: 'noranusan-gongje-sodeukgongje',
        title: '노란우산공제, 소득공제는 얼마나 되고 무엇을 조심해야 할까',
        category: '실무팁',
        date: '2026-10-23',
        summary: '노란우산공제가 정책자금(대출)이 아니라 공제인 이유, 소득 구간별 소득공제 한도(600/500/400/200만원), 납입 한도와 공제금 지급사유, 중도 해지 시 불이익, 경리 담당자가 챙길 확인 항목을 정리했습니다. 가입·세무 판단은 중소기업중앙회와 담당 세무사 확인이 필요합니다.',
        cover: '',
        url: 'news/noranusan-gongje-sodeukgongje.html'
    },

    {
        slug: 'beopinkadeu-sajeoksayong-gyeongri-cheori',
        title: '법인카드 사적사용, 경리는 어떻게 처리할까',
        category: '경리뉴스',
        date: '2026-10-22',
        summary: '법인카드 사적사용이 확인됐을 때 회계·세무상 어떤 결과가 생기는지, 경리 담당자가 하는 일(사용내역 확인·증빙·소명 자료 정리)과 하지 않는 일(세무 판단·처분 결정)을 구분해 정리했습니다. 개별 판단은 담당 세무사 확인이 필요합니다.',
        cover: '',
        url: 'news/beopinkadeu-sajeoksayong-gyeongri-cheori.html'
    },

    {
        slug: 'sosanggongin-jeongchaekjageum-chongjeongri',
        title: '소상공인 정책자금·지원금 총정리 — 경리 담당자가 챙길 체크리스트',
        category: '정책자금',
        date: '2026-10-21',
        summary: '정책자금(융자)·지원금(보조)·공제가 어떻게 다른지 구분하고, 소상공인이 다시 볼 만한 제도 7가지를 한 표로 정리했습니다. 신청 전 경리 담당자가 준비할 서류와 확인 순서까지. 자격·한도·금리·기간은 기관·공고 기준으로 확인해야 합니다.',
        cover: '',
        url: 'news/sosanggongin-jeongchaekjageum-chongjeongri.html'
    },

    {
        slug: 'gyeongri-hoengnyeong-hoegyegwanri-6nyeon',
        title: '6년간 5억5,600만원 — 회계프로그램까지 조작해 숨긴 경리, 우리 회사는 어디를 봐야 할까',
        category: '경리뉴스',
        date: '2026-10-20',
        summary: '부산의 한 회사에서 6년간 5억5,600만원이 횡령되고, 계좌 거래내역과 회계프로그램 조작으로 은폐된 사건이 보도됐습니다. 왜 오래 드러나지 않았는지, 금융감독원이 제시한 횡령 예방 체크포인트 6가지, 경리 담당자가 오늘부터 점검할 항목을 정리했습니다.',
        cover: '',
        url: '/news/gyeongri-hoengnyeong-hoegyegwanri-6nyeon'
    },

    {
        slug: 'bugase-gasansae-juligi',
        title: '부가세 가산세, 왜 나오고 어떻게 줄이나 — 경리 담당자가 먼저 볼 것',
        category: '실무팁',
        date: '2026-10-19',
        summary: '부가세 가산세가 붙는 경우(무신고·과소신고·납부지연·세금계산서·합계표)와 세율, 기한 후 신고·자진납부로 감면받는 구간, 경리 담당자가 매달 챙길 점검 항목을 정리했습니다. 개별 사안의 판단은 담당 세무사 확인이 필요합니다.',
        cover: '',
        url: '/news/bugase-gasansae-juligi'
    },

    {
        slug: 'jeongchaekjageum-teukryebojeung-junbi',
        title: '정책자금·특례보증, 신청 전에 무엇을 준비해야 할까요?',
        category: '정책자금',
        date: '2026-10-16',
        summary: '정책자금(융자)과 특례보증(보증)이 무엇이 다른지, 신청 전에 챙겨야 할 기본 서류, 평소 경리로 정리해두면 빨라지는 것을 정리했습니다. 자격·한도·금리·기간은 기관과 공고 기준으로 확인해야 합니다.',
        cover: '',
        url: '/news/jeongchaekjageum-teukryebojeung-junbi'
    },

    {
        slug: 'gyeongri-insu-ingye-checklist',
        title: '경리 담당자가 퇴사할 때, 인수인계는 무엇부터 받아야 할까요?',
        category: '실무팁',
        date: '2026-10-16',
        summary: '퇴사 통보부터 마지막 출근일까지 경리 담당자에게 받아둘 장부·급여·4대보험·세무사 자료·자금·계정 자산을 체크리스트로 정리했습니다. 담당자 개인 계정을 회사 명의로 바꾸는 것과 그다음 선택까지.',
        cover: '',
        url: '/news/gyeongri-insu-ingye-checklist'
    },

    {
        slug: 'sujeongsegeumgyesan-jaksongil-chegip',
        title: '세금계산서 수정 요청을 받았을 때 — 수정세금계산서 작성일과 경리가 챙길 것',
        category: '실무팁',
        date: '2026-10-16',
        summary: '거래처가 세금계산서를 다시 끊어달라고 할 때, 사유와 작성일자를 먼저 확인해야 합니다. 수정 요청이 오는 상황과 경리가 챙길 것, 경리 아웃소싱(경리대행)이 맡는 범위를 정리했습니다. 발급 판단과 신고는 담당 세무사가 봅니다.',
        cover: '',
        url: '/news/sujeongsegeumgyesan-jaksongil-chegip'
    },

    {
        slug: 'gongdonginjeungseo-naebonaegi',
        title: '공동인증서 내보내기, 기업은행을 안 써도 될까요? — 화면 그대로 따라하는 순서',
        category: '실무팁',
        date: '2026-10-15',
        summary: '기업은행을 쓰지 않아도 괜찮습니다. 공동인증서를 바탕화면으로 내보내 담당자에게 전달하는 방법을 화면과 강조 표시 그대로 정리했습니다. 인증서 파일과 비밀번호를 안전하게 넘기는 방법도 함께 확인하세요.',
        url: '/news/gongdonginjeungseo-naebonaegi'
    },

    {
        slug: 'bugase-yejeongsingo-maeipseaek-sujeongsegeumgyesan',
        title: '부가세 예정신고 전에 경리 담당자가 챙겨야 할 것 — 매입세액 공제와 수정세금계산서',
        category: '실무팁',
        date: '2026-10-15',
        summary: '부가세 예정신고를 앞두고 경리 담당자가 확인해야 할 매입세액 공제 대상과 불공제 항목, 수정세금계산서가 필요한 경우를 정리했습니다. 경리 아웃소싱·경리대행으로 증빙 정리를 맡기면 신고 전 준비가 한결 쉬워집니다.',
        cover: '',
        url: '/news/bugase-yejeongsingo-maeipseaek-sujeongsegeumgyesan'
    },

    {
        slug: 'bugase-singo-junbi-checklist',
        title: '부가세 신고 준비, 경리 담당자가 신고 전에 챙길 것 — 10월 26일 예정신고 체크리스트',
        category: '실무팁',
        date: '2026-10-14',
        summary: '부가세 신고는 담당 세무사가 하지만, 신고에 들어갈 매출·매입 자료와 증빙은 회사 경리가 만듭니다. 10월 26일 예정신고를 앞두고 경리 담당자가 신고 전에 챙길 것과, 경리 아웃소싱(경리대행)이 맡는 범위를 정리했습니다.',
        cover: '',
        url: '/news/bugase-singo-junbi-checklist'
    },

    {
        slug: 'woncheonse-singo-gihan',
        title: '원천세 신고, 매달 10일 놓치면 어떻게 되나요? — 대표님이 챙겨야 할 기한과 서류',
        category: '경리뉴스',
        date: '2026-10-13',
        summary: '원천세 신고·납부 기한(매월 10일)과 지급명세서 제출 일정, 기한을 놓치지 않는 경리 체크리스트를 정리했습니다. 경리 아웃소싱·경리대행으로 급여·자료 정리를 맡기면 기한 관리가 쉬워집니다.',
        cover: '',
        url: '/news/woncheonse-singo-gihan'
    },

    {
        slug: 'beopinkadeu-jichulgyeoluiseo',
        title: '지출결의서 양식은 있는데, 결재가 안 올라옵니다 — 밀린 지출결의서 정리법',
        category: '실무팁',
        date: '2026-10-12',
        summary: '지출결의서가 밀리는 이유는 양식이 없어서가 아니라, 쓸 사람·결재 기준·확인 순서가 정리되지 않아서입니다. 법인카드 점검 시리즈 2편에서 지출결의서 양식과 결재 흐름, 경리 아웃소싱(경리대행)이 맡는 범위를 정리했습니다.',
        cover: '',
        url: '/news/beopinkadeu-jichulgyeoluiseo'
    },

    {
        slug: 'beopinkadeu-jeomgeom-service',
        title: '법인카드 결제 승인·사후 검증, 경리 아웃소싱에 맡기면 어디까지 해주나요?',
        category: '실무팁',
        date: '2026-10-10',
        summary: '법인카드 결제 승인과 사후 검증을 경리 아웃소싱(경리대행)으로 맡기면 어디까지 해주는지, 서비스 범위와 도입 절차, 규모가 큰 회사가 안심하는 구조를 정리했습니다.',
        cover: '',
        url: '/news/beopinkadeu-jeomgeom-service'
    },

    {
        slug: 'beopinkadeu-gyeolje-seungin-sahu-geomjeung',
        title: '법인카드 사적 사용, 막는 것보다 어려운 건 ‘확인’입니다',
        category: '실무팁',
        date: '2026-10-10',
        summary: '법인카드 결제 승인과 사후 검증, 규정을 벗어난 사용 안내까지. 경리 담당자 한 명이 감당하기 어려운 법인카드 점검을 경리대행으로 정리하는 방법을 소개합니다.',
        cover: '',
        url: '/news/beopinkadeu-gyeolje-seungin-sahu-geomjeung'
    },

    {
        slug: 'jeonmun-geonseol-hyeonjangbyeol-sonik',
        title: '현장은 네 곳인데, 어느 현장이 남았는지는 모릅니다 — 전문건설업 현장별 손익 관리',
        category: '경리뉴스',
        date: '2026-10-09',
        summary: '동시에 여러 현장을 돌리는 전문건설업은 카드·통장 지출이 현장 구분 없이 섞이기 쉽습니다. 현장별 손익을 보려면 무엇부터 나눠야 하는지, 경리대행으로 정리하는 방법을 소개합니다.',
        cover: '',
        url: '/news/jeonmun-geonseol-hyeonjangbyeol-sonik'
    },

    {
        slug: 'gyeongri-hoengnyeong-pangyeol-gujo',
        title: '6년 동안 23억, 아무도 몰랐습니다 — 경리 횡령 판결에서 사장님이 확인해야 할 3가지',
        category: '경리뉴스',
        date: '2026-10-07',
        summary: '회삿돈 23억여 원을 6년간 빼돌린 경리 직원 판결로 본 횡령의 구조. 이체·장부·확인을 한 사람에게 맡기지 않으려면 무엇을 나눠야 하는지 정리했습니다.',
        cover: '',
        url: '/news/gyeongri-hoengnyeong-pangyeol-gujo'
    },
    {
        slug: 'b2b-domae-nappumeop-gyeongri-daehang',
        title: 'B2B 도매·납품업 경리대행 — 외상매출금, 지금 얼마인지 바로 말씀하실 수 있으세요?',
        category: '경리뉴스',
        date: '2026-09-23',
        summary: 'B2B 도매·납품업은 거래처마다 외상 조건과 결제 시점이 달라 외상매출금 파악이 쉽지 않습니다. 미수금 연령분석부터 세금계산서 확인까지 경리아웃소싱으로 정리하는 방법을 소개합니다.',
        cover: '',
        url: '/news/b2b-domae-nappumeop-gyeongri-daehang'
    },

    {
        slug: 'platform-byeol-maechul-jipgye-daehang',
        title: '판매 플랫폼이 많을수록, 매출집계가 늦어지고 의사결정도 늦어집니다',
        category: '경리뉴스',
        date: '2026-09-16',
        summary: '쿠팡·스마트스토어·배달앱·자사몰 등 판매 플랫폼이 늘어날수록 정산 주기와 수수료 체계가 제각각이라 매출집계가 늦어지고, 재고·마케팅 같은 의사결정도 함께 늦어집니다. 경리아웃소싱으로 정리하는 방법을 소개합니다.',
        cover: '',
        url: '/news/platform-byeol-maechul-jipgye-daehang'
    },

    {
        slug: 'gyeyeolsa-gyeongbi-jeongsan-daehang',
        title: '계열사 여러 곳의 법인카드 경비 정산, 담당자 한 명에게 의존하고 있다면',
        category: '경리뉴스',
        date: '2026-09-14',
        summary: '계열사 두 곳의 법인카드 경비 정산(월 수천 건)을 담당자 한 명이 전담하면, 그 담당자가 갑자기 퇴사할 때 업무가 통째로 멈출 위험이 있습니다. 카드사 데이터 대사부터 인수인계 매뉴얼까지 갖추는 경비 정산 아웃소싱 방법을 정리했습니다.',
        cover: '',
        url: '/news/gyeyeolsa-gyeongbi-jeongsan-daehang'
    },

    {
        slug: '2026-09-11',
        title: '법인·개인사업자·신규 매장까지, 사업장이 여러 개라면 경리부터 통합하세요',
        category: '경리뉴스',
        date: '2026-09-11',
        summary: '여러 사업장을 함께 운영하면 매출이 들어오는 방식도, 지출 관리 방식도 사업장마다 따로 움직여 전체 손익을 파악하기 어렵습니다. 매출 취합부터 미수금 관리, 지출결의까지 사업장 통합 경리로 정리하는 방법을 정리했습니다.',
        cover: '',
        url: '/news/2026-09-11'
    },

    {
        slug: 'ecommerce-gyeongri-daehang',
        title: '온라인 쇼핑몰 경리대행 — 정산·환불·재고가 뒤섞이면 숫자를 못 믿게 됩니다',
        category: '경리뉴스',
        date: '2026-09-04',
        summary: '스마트스토어·쿠팡 등 여러 플랫폼 정산이 겹치는 온라인 쇼핑몰 경리, 왜 유독 관리가 어려운지와 경리대행으로 정리하는 방법을 정리했습니다.',
        cover: '',
        url: '/news/ecommerce-gyeongri-daehang'
    },

    {
        slug: 'beopin-card-gyeongbi-jeongsan-outsourcing',
        title: '법인카드 경비 정산 아웃소싱 — 경비 규정, 외부에서 봐야 일관되게 지켜집니다',
        category: '경리뉴스',
        date: '2026-08-20',
        summary: '법인카드 사용내역 검토·정산은 재무팀 시간을 가장 많이 잡아먹는 반복 업무입니다. 게다가 내부 담당자가 동료 직원 경비를 반려하는 건 규정의 문제가 아니라 관계의 문제가 되기도 합니다.',
        cover: '',
        url: '/news/beopin-card-gyeongbi-jeongsan-outsourcing'
    },

    {
        slug: 'interior-gyeongri-daehang',
        title: '인테리어 업체 경리대행 — 공사대금·외주비·자재비 관리가 복잡한 이유',
        category: '경리뉴스',
        date: '2026-08-11',
        summary: '인테리어 업체는 공사마다 외주업체·자재비·인건비 구성이 달라 원가 계산이 공사별로 전부 다릅니다. 공사대금 미수금, 외주비 미지급금, 자재 세금계산서 관리까지 — 이걸 동시에 여러 현장 돌리면서 혼자 처리하기란 불가능에 가깝습니다.',
        cover: '',
        url: '/news/interior-gyeongri-daehang'
    },

    {
        slug: 'helsgiang-pilates-gyeongri-daehang',
        title: '헬스장·필라테스 경리대행 — 회원권·PT 매출 구조가 복잡한 이유',
        category: '경리뉴스',
        date: '2026-07-07',
        summary: '헬스장·필라테스는 회원권·PT·단체수업 매출이 섞이고 환불·이월·할인이 잦아 이번 달 실제 매출이 얼마인지 파악하기가 유독 어렵습니다. 트레이너별 매출 집계, 미수금 관리, 손익 파악까지 — 이걸 전부 혼자 하는 건 원장님 몫이 아닙니다.',
        cover: '',
        url: '/news/helsgiang-pilates-gyeongri-daehang'
    },

    {
        slug: 'jungjingoung-sojingoung-jeongsaekjageum',
        title: '중소기업 정책자금이란? — 중진공·소진공 한 번에 정리',
        category: '정책자금',
        date: '2026-07-03',
        summary: '정책자금은 정부가 중소기업·소상공인에게 시중 금리보다 낮은 조건으로 제공하는 융자 제도입니다. 담보가 부족하거나 시중 금융 이용이 어려운 기업에게 자금을 공급하는 것이 핵심 목적입니다.',
        cover: '',
        url: '/news/jungjingoung-sojingoung-jeongsaekjageum'
    },

    {
        slug: 'wongyeok-gyeongri-ranhgan',
        title: '원격경리란? — 비대면으로 경리 업무를 맡기는 방법 완전정리',
        category: '경리뉴스',
        date: '2026-07-01',
        summary: '원격경리는 경리 직원을 직접 채용하지 않고, 외부 전문 담당자가 비대면으로 회사 경리 업무를 처리하는 서비스입니다. 사무실에 출근하는 직원 없이 세금계산서·장부·미수미지급·손익 보고까지 온라인으로 처리됩니다.',
        cover: '',
        url: '/news/wongyeok-gyeongri-ranhgan'
    },

    {
        slug: 'gyeongri-outsourcing-ranhgan',
        title: '경리 아웃소싱이란?',
        category: '경리뉴스',
        date: '2026-06-30',
        summary: '경리 아웃소싱은 회사 내부에서 직접 처리하던 경리 업무를 외부 전문 인력에게 맡기는 것을 말합니다. 세무사에게 자료만 넘기는 기장대행과는 다릅니다. 세금계산서, 장부, 미수미지급, 손익까지 매달 일상 업무 전체를 처리합니다.',
        cover: '',
        url: '/news/gyeongri-outsourcing-ranhgan'
    },

    {
        slug: 'saeop-chogi-gyeongri-silsu-top5',
        title: '사업 초기 경리 실수 TOP 5',
        category: '실무팁',
        date: '2026-06-29',
        summary: '창업 초기에는 영업과 운영이 우선이다 보니 경리는 뒤로 밀립니다. 하지만 초기에 쌓인 경리 실수는 나중에 훨씬 더 큰 부담이 됩니다. 지금 하나씩 확인하고 잡아두세요.',
        cover: '',
        url: '/news/saeop-chogi-gyeongri-silsu-top5'
    },

    {
        slug: '2026-06-26',
        title: '식당 사장님, 메뉴별 원가율 알고 계신가요?',
        category: '경리뉴스',
        date: '2026-06-26',
        summary: '잘 팔리는 메뉴가 남는 메뉴가 아닙니다. 배달까지 포함하면 더욱 그렇습니다. 메뉴별 원가율 계산 → 배달 실질 마진 파악 → 홀·배달 구조 설계, 이 세 가지를 잡으면 바쁘게 팔면서 손해 보는 구조를 벗어날 수 있습니다.',
        cover: '',
        url: '/news/2026-06-26'
    },

        {
        slug: 'kyungrinara-guide',
        title: '경리나라란 무엇인가요 — 소상공인 경리 프로그램 기능과 활용법',
        category: '실무팁',
        date: '2026-06-25',
        summary: '경리나라는 회계 지식 없이도 쓸 수 있도록 만든 소상공인·중소기업 전용 경리 프로그램입니다. 계좌 자동 연동 → 증빙 자동 수집 → 손익 보고서 자동 생성, 반복 경리 업무를 자동화해줍니다.',
        cover: '',
        url: '/news/kyungrinara-guide'
    },

    {
        slug: 'gyeongri-jikwon-chaeyong-vs-daehang',
        title: '경리 직원 채용 vs 경리대행 — 비용·리스크·효율 완전 비교',
        category: '경리뉴스',
        date: '2026-06-24',
        summary: '경리 직원을 채용할지, 경리대행을 맡길지 고민 중이라면 먼저 실제 비용을 숫자로 비교해보세요. 직원 수, 거래 복잡도, 업종에 따라 답이 달라집니다. 이 글에서 규모별로 정리했습니다.',
        cover: '',
        url: '/news/gyeongri-jikwon-chaeyong-vs-daehang'
    },

    {
        slug: 'labor-cost-management',
        title: '매출은 그대론데 인건비만 오르고 있다면',
        category: '경리뉴스',
        date: '2026-06-23',
        summary: '매출이 늘지 않는데 인건비만 오르면 남는 돈은 매달 줄어듭니다. 인건비 비율 파악 → 원인 진단 → 구조 개선, 이 순서로 접근해야 감이 아니라 숫자로 대응할 수 있습니다.',
        cover: '',
        url: '/news/labor-cost-management'
    },

    {
        slug: 'gyeongri-jikwon-toesa-gongbaek',
        title: '경리 직원 퇴사 후 공백, 어떻게 해야 하나요?',
        category: '경리뉴스',
        date: '2026-06-19',
        summary: '경리 직원이 나가면 세금계산서, 장부정리, 미수미지급, 손익 파악이 한꺼번에 멈춥니다. 당장 무엇부터 챙겨야 하는지, 공백을 현실적으로 메우는 방법을 순서대로 정리했습니다.',
        cover: '',
        url: '/news/gyeongri-jikwon-toesa-gongbaek'
    },

    {
        slug: 'gyeongri-hoengnyeong-yeobang',
        title: '경리 횡령, 우리 회사는 괜찮을까요?',
        category: '경리뉴스',
        date: '2026-06-16',
        summary: '횡령은 뉴스에 나오는 대기업만의 이야기가 아닙니다. 실제로는 중소기업·소기업에서 훨씬 더 많이 발생합니다. 모르고 있기 때문입니다. 그리고 모르는 동안 돈은 계속 빠져나갑니다.',
        cover: '',
        url: '/news/gyeongri-hoengnyeong-yeobang'
    },

    {
        slug: 'jaego-gwanri-gyeongri',
        title: '재고관리가 안 되면 원가도 손익도 모릅니다',
        category: '경리뉴스',
        date: '2026-06-09',
        summary: '재고가 얼마나 남았는지 모르면 팔린 물건의 원가를 계산할 수 없습니다. 원가가 틀리면 손익이 왜곡되고, 손익이 왜곡되면 세금 신고까지 오류가 이어집니다. 재고관리는 단순한 창고 정리가 아닙니다.',
        cover: '',
        url: '/news/jaego-gwanri-gyeongri'
    },

    {
        slug: 'migyongil-nailshop-gyeongri-daehang',
        title: '미용실·네일샵 경리대행',
        category: '경리뉴스',
        date: '2026-06-08',
        summary: '미용실·네일샵은 직원 급여 구조가 복잡하고 현금·카드 매출이 섞여 있어 경리를 혼자 처리하면 매달 급여 날이 가장 스트레스입니다. 인센티브 계산, 세금계산서 관리, 손익 파악까지 — 이걸 전부 혼자 하는 건 원장님 몫이 아닙니다.',
        cover: '',
        url: '/news/migyongil-nailshop-gyeongri-daehang'
    },

    {
        slug: 'gyeongri-daehang-biyong',
        title: '경리대행 비용 얼마예요? — 직원 채용과 숫자로 비교했습니다',
        category: '경리뉴스',
        date: '2026-06-05',
        summary: '\"경리대행 비용이 얼마나 해요?\"라는 질문을 가장 많이 받습니다. 경리대행 비용만 놓고 보면 비싸 보일 수 있지만, 경리 직원을 직접 채용했을 때 드는 실제 비용과 비교하면 이야기가 완전히 달라집니다.',
        cover: '',
        url: '/news/gyeongri-daehang-biyong'
    },

    {
        slug: '2026-06-04',
        title: '카페 손익분기점 계산 방법 — 하루 몇 잔 팔아야 적자가 아닌가요?',
        category: '경리뉴스',
        date: '2026-06-04',
        summary: '매출은 나오는데 통장이 비는 카페, 이유는 대부분 메뉴별 원가율을 모르거나 고정비 구조를 파악하지 못해서입니다. 메뉴별 마진 분석 → 고정비·변동비 구조 파악 → 손익분기점 계산, 이 세 가지를 잡으면 어디서 새는지 보입니다.',
        cover: '',
        url: '/news/2026-06-04'
    },

    {
        slug: '2026-06-01',
        title: '유튜버·크리에이터라면 경영관리가 달라야 합니다',
        category: '경리뉴스',
        date: '2026-06-01',
        summary: '광고수익·협찬·굿즈·슈퍼챗이 섞여있는 크리에이터의 수익 구조는 일반 사업자와 다릅니다. 수익 채널별 분리 → 콘텐츠별 마진 분석 → 비용 체계화, 이 세 가지를 잡으면 매출이 오를수록 더 많이 남습니다.',
        cover: '',
        url: '/news/2026-06-01'
    },

    {
        slug: '2026-05-29-720',
        title: '청년 채용하면 최대 720만 원 — 고용지원금 신청 방법 총정리',
        category: '지원금',
        date: '2026-05-29',
        summary: '청년을 정규직으로 채용하면 최대 720만 원을 받을 수 있는 일자리도약장려금. 지원 대상, 청년 유형 10가지, 신청 방법까지 2026년 지침 기준으로 정리했습니다.',
        cover: '',
        url: '/news/2026-05-29-720'
    },

    {
        slug: '2026-05-28',
        title: '스타트업 대표님, 경영관리 시스템 없이 버티면 나중에 고생합니다.',
        category: '경리뉴스',
        date: '2026-05-28',
        summary: '사업 키우느라 바쁜 스타트업 대표님들이 놓치는 경영관리 구조 설계. 세금계산서, 손익분석, 마진분석을 지금 안 잡으면 나중에 훨씬 힘들어집니다.',
        cover: '',
        url: '/news/2026-05-28'
    },

            {
        slug: 'hagwon-gyeongri-unyeong',
        title: '학원 경리업무, 이렇게 하면 됩니다!',
        category: '경리뉴스',
        date: '2026-05-27',
        summary: '선생님별 담당 수강생 수, 매출, 수업 시간을 기준으로 인센티브를 계산합니다. 이를 자동화하려면 수강생 관리 시스템과 급여 시스템을 연동하거나, 경리대행 서비스를 통해 매월 정확하게 처리할 수 있습니다.',
        cover: '',
        url: '/news/hagwon-gyeongri-unyeong'
    },

    {
        slug: 'semusa-vs-gyeongri-daehang-chaijeom',
        title: '세무기장과 경리 아웃소싱, 뭐가 다른가요? — 어디까지 맡길 수 있나',
        category: '경리뉴스',
        date: '2026-10-13',
        summary: '세무기장은 세금 신고·결산, 경리 아웃소싱(경리대행)은 매일의 전표·급여·자금 관리입니다. 둘의 차이와 각각 어디까지 맡길 수 있는지, 비용과 고르는 기준을 정리했습니다.',
        cover: '',
        url: '/news/semusa-vs-gyeongri-daehang-chaijeom'
    },

    {
        slug: '2026-05-22',
        title: '매출은 나오는데 남는 게 없는 느낌, 기분 탓이 아닙니다',
        category: '경리뉴스',
        date: '2026-05-22',
        summary: '매출에서 인건비, 임차료, 재료비, 수수료까지 빼고 나면 실제로 얼마가 손에 남는지 숫자로 보이지 않으면 사업 판단을 감으로만 하게 됩니다.',
        cover: '',
        url: '/news/2026-05-22'
    },


        // 예시 (지운 뒤 실제 글로 교체):
        // {
        //     slug: '2026-05-21-policy-fund-spring',
        //     title: '2026년 상반기 중소기업 정책자금, 우리 회사가 받을 수 있는 항목 총정리',
        //     category: '정책자금',
        //     date: '2026-05-21',
        //     summary: '운전자금·시설자금·신성장기반자금 등 항목별 한도와 금리, 신청 일정을 한눈에 정리했습니다.',
        //     cover: '',
        //     url: '/news/2026-05-21-policy-fund-spring'
        // }
    ];

    // ───────────────────────────────────────────────────────────────────
    // 이하: 목록 페이지(news.html) 자동 렌더러
    // ───────────────────────────────────────────────────────────────────

    var CATEGORY_STYLE = {
        '정책자금': { bg: 'bg-blue-100',    text: 'text-blue-700',    grad: 'from-blue-100 to-blue-50',       icon: 'fa-building-columns',  bar: '#2563eb', border: '#93c5fd', tint: 'rgba(37,99,235,0.04)' },
        '지원금':   { bg: 'bg-emerald-100', text: 'text-emerald-700', grad: 'from-emerald-100 to-emerald-50', icon: 'fa-hand-holding-heart', bar: '#059669', border: '#6ee7b7', tint: 'rgba(5,150,105,0.04)' },
        '경리뉴스': { bg: 'bg-amber-100',   text: 'text-amber-700',   grad: 'from-amber-100 to-amber-50',     icon: 'fa-newspaper',         bar: '#d97706', border: '#fcd34d', tint: 'rgba(217,119,6,0.04)' },
        '실무팁':   { bg: 'bg-rose-100',    text: 'text-rose-700',    grad: 'from-rose-100 to-rose-50',       icon: 'fa-lightbulb',         bar: '#e11d48', border: '#fda4af', tint: 'rgba(225,29,72,0.04)' }
    };
    var DEFAULT_STYLE = { bg: 'bg-gray-100', text: 'text-gray-700', grad: 'from-gray-100 to-gray-50', icon: 'fa-newspaper', bar: '#6b7280', border: '#d1d5db', tint: 'transparent' };

    function escapeHtml(value) {
        if (value == null) return '';
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatDate(isoDate) {
        if (!isoDate) return '';
        var parts = String(isoDate).split('-');
        if (parts.length !== 3) return escapeHtml(isoDate);
        return parts[0] + '. ' + parts[1] + '. ' + parts[2] + '.';
    }

    function getStyle(category) {
        return CATEGORY_STYLE[category] || DEFAULT_STYLE;
    }

    function renderCard(post) {
        var style = getStyle(post.category);
        var safeTitle = escapeHtml(post.title || '');
        var safeSummary = escapeHtml(post.summary || '');
        var safeCategory = escapeHtml(post.category || '');
        var displayDate = formatDate(post.date);
        var url = escapeHtml(post.url || '#');

        var hasImage = !!post.cover;
        var thumbBg = {
            '정책자금': '#2563eb',
            '지원금':   '#059669',
            '경리뉴스': '#d97706',
            '실무팁':   '#e11d48'
        }[post.category] || '#6b7280';

        var coverHtml = hasImage
            ? '<div class="relative">' +
                  '<img src="' + escapeHtml(post.cover) + '" alt="" loading="lazy" class="w-full h-44 object-cover">' +
                  '<span class="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-white/90 backdrop-blur ' + style.text + ' shadow-sm">' +
                      '<i class="fas ' + style.icon + ' text-[11px]"></i>' +
                      '<span>' + safeCategory + '</span>' +
                  '</span>' +
              '</div>'
            : '<div style="background:' + thumbBg + ';padding:1.5rem 1.25rem 1rem;display:flex;flex-direction:column;justify-content:space-between;min-height:140px;">' +
                  '<p style="font-size:1.1rem;font-weight:800;color:#fff;line-height:1.5;letter-spacing:-0.02em;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin:0;">' +
                      safeTitle +
                  '</p>' +
                  '<p style="font-size:0.7rem;color:rgba(255,255,255,0.7);margin:0.75rem 0 0;letter-spacing:0.02em;">경리업무를잘하는청년들 &middot; wapeople.kr</p>' +
              '</div>';

        var metaRow = '<div class="flex items-center gap-2 mb-3">' +
                '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ' + style.bg + ' ' + style.text + '">' +
                    '<i class="fas ' + style.icon + ' text-[11px]"></i>' +
                    '<span>' + safeCategory + '</span>' +
                '</span>' +
                '<span class="text-xs text-gray-400">' + displayDate + '</span>' +
              '</div>';

        var cardStyle = 'border:1px solid #e5e7eb;background:#ffffff;';

        return '' +
            '<a href="' + url + '" class="news-card group flex flex-col rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300" ' +
                'style="' + cardStyle + '" ' +
                'data-category="' + safeCategory + '" ' +
                'data-search="' + escapeHtml(((post.title || '') + ' ' + (post.summary || '')).toLowerCase()) + '">' +
                coverHtml +
                '<div class="flex-1 flex flex-col p-5 md:p-6">' +
                    metaRow +
                    (hasImage ? '<h3 class="text-base md:text-lg font-bold text-gray-900 mb-2 leading-snug group-hover:text-blue-700 transition-colors line-clamp-2">' + safeTitle + '</h3>' : '') +
                    '<p class="text-sm text-gray-600 leading-relaxed line-clamp-3 mb-4">' +
                        safeSummary +
                    '</p>' +
                    '<div class="mt-auto inline-flex items-center gap-1 text-blue-600 font-semibold text-sm group-hover:gap-2 transition-all">' +
                        '<span>읽어보기</span>' +
                        '<i class="fas fa-arrow-right text-xs"></i>' +
                    '</div>' +
                '</div>' +
            '</a>';
    }

    function getSortedPosts() {
        var posts = (window.WA_NEWS_DATA || []).slice();
        posts.sort(function (a, b) {
            return String(b.date || '').localeCompare(String(a.date || ''));
        });
        return posts;
    }

    function renderList() {
        var grid = document.getElementById('newsGrid');
        var emptyState = document.getElementById('newsEmpty');
        var totalEl = document.getElementById('newsTotal');
        if (!grid) return;

        var posts = getSortedPosts();

        if (totalEl) totalEl.textContent = posts.length;

        if (posts.length === 0) {
            grid.innerHTML = '';
            if (emptyState) emptyState.classList.remove('hidden');
            return;
        }

        if (emptyState) emptyState.classList.add('hidden');
        grid.innerHTML = posts.map(renderCard).join('');
    }

    // 카테고리 필터 (전역에서 onclick으로 호출)
    window.filterNews = function (category) {
        var cards = document.querySelectorAll('#newsGrid .news-card');
        var visibleCount = 0;
        cards.forEach(function (card) {
            var match = (category === 'all') || (card.getAttribute('data-category') === category);
            // 검색어와 결합
            var search = (document.getElementById('newsSearch') || {}).value || '';
            var searchMatch = !search || (card.getAttribute('data-search') || '').indexOf(search.toLowerCase()) !== -1;
            if (match && searchMatch) {
                card.style.display = '';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        document.querySelectorAll('.news-filter-btn').forEach(function (btn) {
            if (btn.getAttribute('data-filter') === category) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        var searchEmpty = document.getElementById('newsSearchEmpty');
        if (searchEmpty) {
            if (cards.length > 0 && visibleCount === 0) {
                searchEmpty.classList.remove('hidden');
            } else {
                searchEmpty.classList.add('hidden');
            }
        }
    };

    function bindSearch() {
        var input = document.getElementById('newsSearch');
        if (!input) return;
        input.addEventListener('input', function () {
            var activeBtn = document.querySelector('.news-filter-btn.active');
            var category = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
            window.filterNews(category);
        });
    }

    function init() {
        renderList();
        bindSearch();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
