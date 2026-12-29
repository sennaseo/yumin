import { FadeIn } from './ui';

// [제목, 문제, 한 일, 결과]
const CASES: [string, string, string, string][] = [
  [
    '에너지 사용량이 73배로 튄 화면',
    '에너지맵의 환산 사용량이 평소의 73배로 표시됐습니다. 처음에는 필터 버그로 보였습니다.',
    '원본 시계열까지 내려가, 누적 전력량 카운터가 0에서 1.3억 kWh로 점프한 것이 원인임을 확인했습니다.',
    '백엔드에 가드를 요청했고, 화면은 값을 숨기지 않고 축만 바로잡는 공통 함수로 대응했습니다.',
  ],
  [
    '로그인 timeout',
    '로그인이 간헐적으로 30초 동안 응답하지 않았습니다.',
    'curl로 틀린 요청(0.07초 응답)과 맞는 요청(30초 무응답)을 비교해 DB 연결 단계로 범위를 좁혔습니다.',
    '발생 시각을 특정해 백엔드에 전달했습니다. 프론트 타임아웃을 늘려 덮지 않았습니다.',
  ],
  [
    '동작하지만 거짓말하는 화면',
    '조회 실패를 "기록 없음"으로, 계측하지 않은 값을 0.000으로 보여주고 있었습니다.',
    '실패, 미계측, 실제 0을 화면에서 서로 다르게 보이도록 구분했습니다.',
    '사용자가 숫자를 믿어도 되는지 화면에서 바로 알 수 있게 됐습니다.',
  ],
  [
    'CBAM 검증 부적합 2건',
    '고객사 CBAM 실사에서 검증 부적합이 2건 나왔습니다.',
    '고객사, 계측업체, 검증기관 사이에서 필요한 자료와 일정을 조율했습니다.',
    '두 사업장 모두 검증을 마쳤습니다.',
  ],
  [
    'CMTS 개선 제안',
    '입력 항목이 많고 흐름이 흩어져 고객이 화면에서 헤맸습니다.',
    '개선 제안서 14장을 만들어 대표가 참석한 UX 회의를 주도했습니다.',
    '제안이 실행 과제로 채택됐습니다.',
  ],
];

const LABELS = ['문제', '한 일', '결과'];

// 2026년 10~12월 작업 [제목, 시기, 내용]
const RECENT: [string, string, string][] = [
  [
    'CMTS React 구조 개편',
    '2026.12',
    '화면 107개가 API를 직접 불러 조회·저장 흐름까지 조립하던 구조를 화면, 훅, 설정, API 층으로 나눴습니다. 규칙을 어기면 빌드가 실패하는 검증 스크립트를 두었고, 테스트 867건이 개편 전과 똑같이 통과했습니다.',
  ],
  [
    'CMTS 레거시 제거 계획',
    '2026.12',
    '레거시 화면 142개가 공통 스크립트 10개에 묶여 있어 바로 지울 수 없었습니다. 화면 승격, 서버 진입점 전환, 주소 이동, 삭제 순서로 계획을 세웠습니다.',
  ],
  [
    'FEMS 전력 품질·대시보드 개선',
    '2026.12',
    '화면 비평에서 나온 지적을 반영했습니다. 고조파·불평형 차트에 기준선을 넣고, 기간을 빠르게 고르게 하고, 값이 없는 것과 0을 구분했습니다.',
  ],
  [
    'EARA 에너지 AI 분석 화면 재설계',
    '2026.11 ~ 12',
    '메뉴 8개짜리 화면을 기준치, 최근 7일 비교, 공정 시뮬레이션, 데이터 신뢰도, 보고서의 다섯 단계 흐름으로 다시 짰습니다. 화면마다 결론 한 문장을 가장 크게 두었습니다.',
  ],
  [
    '하이지노 홈페이지 개편',
    '2026.10 ~ 12',
    '전 화면을 개편하고 제품 소개를 추가했습니다. 검색 봇이 본문을 읽을 수 있도록 빌드할 때 HTML을 미리 채워 두는 프리렌더를 적용했습니다.',
  ],
];

export default function Cases() {
  return (
    <section id="cases" className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pb-[120px] sm:pb-36">
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-12 sm:mb-16"
        style={{ fontSize: 'clamp(3rem,12vw,160px)' }}
      >
        Cases
      </FadeIn>
      <div className="max-w-5xl mx-auto">
        {CASES.map(([title, ...rows], i) => (
          <FadeIn key={title} className="py-8 sm:py-10 border-t border-[rgba(215,226,234,.2)] last:border-b sm:grid sm:grid-cols-[1fr_2fr] sm:gap-10">
            <h3 className="font-semibold leading-snug mb-4 sm:mb-0" style={{ fontSize: 'clamp(1.15rem,2.2vw,1.9rem)' }}>
              <span className="opacity-40 mr-3">{String(i + 1).padStart(2, '0')}</span>
              {title}
            </h3>
            <dl className="grid grid-cols-[3.5em_1fr] gap-x-4 gap-y-3 font-light leading-relaxed" style={{ fontSize: 'clamp(.9rem,1.4vw,1.1rem)' }}>
              {rows.map((text, j) => (
                <div key={j} className="contents">
                  <dt className="opacity-50">{LABELS[j]}</dt>
                  <dd className="opacity-90">{text}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        ))}
      </div>

      <FadeIn
        as="h2"
        y={40}
        className="hero-heading font-black uppercase leading-none tracking-tight text-center mt-24 sm:mt-32 mb-6"
        style={{ fontSize: 'clamp(3rem,12vw,160px)' }}
      >
        Recent
      </FadeIn>
      <FadeIn as="p" className="text-center font-light opacity-60 mb-12 sm:mb-16" style={{ fontSize: 'clamp(.9rem,1.4vw,1.1rem)' }}>
        무엇을 만들지 정하고 결과를 검증하는 일은 직접, 구현은 AI 에이전트와 함께 했습니다.
      </FadeIn>
      <div className="max-w-5xl mx-auto">
        {RECENT.map(([title, when, text]) => (
          <FadeIn key={title} className="py-8 sm:py-10 border-t border-[rgba(215,226,234,.2)] last:border-b sm:grid sm:grid-cols-[1fr_2fr] sm:gap-10">
            <h3 className="font-semibold leading-snug mb-3 sm:mb-0" style={{ fontSize: 'clamp(1.15rem,2.2vw,1.9rem)' }}>
              {title}
              <span className="block mt-1 text-[13px] font-light tracking-[.08em] opacity-50">{when}</span>
            </h3>
            <p className="font-light leading-relaxed opacity-90" style={{ fontSize: 'clamp(.9rem,1.4vw,1.1rem)' }}>
              {text}
            </p>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
