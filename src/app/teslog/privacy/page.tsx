import type { Metadata } from "next";
import Link from "next/link";
import content from "@/content/content.json";

export const metadata: Metadata = {
  title: "teslog 개인정보 처리방침",
  description: "teslog 앱이 다루는 정보, 저장 위치, 외부로 보내는 정보와 삭제 방법",
  alternates: { canonical: "/teslog/privacy" },
};

// 앱의 실제 동작과 맞춰 쓴다 — teslog 저장소에서 외부로 보내는 항목이 바뀌면 이 문서와 시행일도 함께 고친다.
const UPDATED = "2026-12-25";

const TRANSFERS = [
  {
    to: "Google (시트·드라이브)",
    when: "구글 시트를 연결했을 때",
    what: "주행 기록: 시각, 출발지·도착지, 이동 경로, 거리, 속도, 전비, 배터리와 충전 수치, 주차 시간, 타이어 공기압, 날씨, 배지, 차대번호, 아이폰 모델, 음성 안내 문장(목적지 이름이 들어갈 수 있음), 앱이 붙인 기록 번호와 숨김 표시. 운행기록부를 시트로 내보내면 그 내용. 개발자 모드에서는 진단 기록(2항)",
  },
  {
    to: "Google (Gemini 음성)",
    when: "내 Gemini API 키를 넣고 연결을 확인하거나 AI 목소리를 만들 때",
    what: "API 키와 모델 이름. 목소리를 만들 때는 목소리 설정과 읽어 줄 안내 문장도 보냄. 목적지나 장소 이름이 든 문장은 보내지 않음",
  },
  {
    to: "Apple (지도·날씨)",
    when: "출발할 때 날씨를 조회하거나, 주소를 찾거나, 지도를 표시할 때",
    what: "출발·도착 지점 등 조회할 위치",
  },
  {
    to: "GitHub",
    when: "새 버전이 있는지 확인할 때",
    what: "접속 정보(IP 주소, 앱 이름). 주행·차량 정보는 보내지 않음",
  },
  {
    to: "내가 고른 앱이나 사람",
    when: "공유 기능으로 직접 보낼 때",
    what: "운행기록부(PDF·엑셀), 돌아보기 이미지(주행 거리·횟수 같은 숫자와 기록 기간), 차대번호·좌표·목적지 이름을 가린 진단 자료",
  },
];

export default function TeslogPrivacyPage() {
  const c = content.company;
  const legal = c.legal;
  return (
    <>
      <h1>teslog 개인정보 처리방침</h1>
      <p className="text-sm text-text-subtle">시행일 {UPDATED}</p>
      <p className="!mt-8">
        이 방침은 아이폰 앱 <Link href="/teslog">teslog</Link>에 적용됩니다. 운영자는 기록을 모으는
        서버를 두지 않습니다. 기록은 사용자의 아이폰과 사용자가 연결한 구글 계정에 저장되며, 운영자에게 전송되지 않습니다.
      </p>

      <h2 id="items">1. 다루는 정보와 목적</h2>
      <ul>
        <li>
          <b>위치</b>: 주행 경로와 출발·도착 지점을 기록하고, 다음 주행의 시작을 감지하고, 단속카메라를 안내하는 데 씁니다.
          위치를 항상 허용하면 앱을 보고 있지 않을 때도 씁니다.
        </li>
        <li>
          <b>차량 정보</b>: 블루투스로 읽은 속도, 배터리, 주행거리, 공기압, 충전 상태, 차에 설정된 목적지. 주행과 충전을
          기록하는 데 씁니다. 차량 등록과 통신을
          위해 이 아이폰의 공개 키와 기기 종류(iOS)를 차에 보냅니다.
        </li>
        <li>
          <b>직접 입력한 정보</b>: 차대번호, 충전 금액, 장소 이름, 메모, 운행기록부에 넣는 법인명·사업자등록번호·차량번호·부서·성명
          등. 차량 등록과 통계, 운행기록부 작성에 씁니다.
        </li>
        <li>
          <b>앱 진단 기록</b>: 연결 상태와 오류, 주행·충전 수치, 단속카메라 알림 판정. 문제의 원인을 찾는 데 씁니다.
        </li>
      </ul>
      <p>광고, 사용자 추적, 정보 판매에 쓰지 않으며, 이용 행태 분석 도구도 넣지 않았습니다.</p>

      <h2 id="google">2. 구글 사용자 데이터</h2>
      <ul>
        <li>
          teslog는 구글에 <b>파일별 접근 권한</b>(drive.file) 하나만 요청하고, 앱이 만든 주행 기록 시트와 로그
          파일·폴더에만 접근합니다. 드라이브 전체, 메일, 연락처를 읽는 권한은 요청하지 않습니다.
        </li>
        <li>
          시트에 기록을 추가하고 고치기 위해 그 시트의 이름과 기존 내용(직접 적은 내용 포함)을 읽습니다. 시트 이름과 연결
          정보는 아이폰에 저장합니다.
        </li>
        <li>
          개발자 모드에서 자동 업로드가 켜져 있거나 로그 보내기를 누르면, 최근 최대 7일의 진단 기록을 사용자의 드라이브
          폴더(teslog-logs)에 저장합니다. 차대번호, 좌표, 목적지 이름은 뺍니다. 목적지까지 남은 거리와 시간, 단속카메라까지의
          거리는 들어갈 수 있습니다.
        </li>
        <li>
          로그인을 유지하는 정보(토큰)는 아이폰의 키체인에 보관하고 구글과 통신할 때만 씁니다. 운영자는 받지 않습니다.
          구글과의 통신은 암호화(HTTPS)됩니다.
        </li>
        <li>
          구글에서 받은 정보는 위 기능에만 쓰고, 다른 곳에 넘기거나 광고 또는 AI 학습에 쓰지 않습니다. teslog는{" "}
          <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API 서비스 사용자 데이터 정책</a>
          과 그 안의 제한적 사용 요건을 따릅니다.
        </li>
      </ul>

      <h2 id="transfers">3. 아이폰 밖으로 보내는 정보</h2>
      <p>아래 경우에 아이폰에서 받는 곳으로 직접 보냅니다. 각 회사가 받은 정보는 그 회사의 방침에 따라 처리됩니다.</p>
      <dl className="mt-4 border-t border-border">
        {TRANSFERS.map((t) => (
          <div key={t.to} className="border-b border-border/70 py-4 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4">
            <dt className="font-semibold text-text-strong">{t.to}</dt>
            <dd className="mt-1 sm:mt-0">
              <span className="block text-text-muted">{t.when}</span>
              <span className="mt-1 block">{t.what}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p>
        TestFlight로 설치했다면 앱 오류 보고와 사용자가 보낸 의견이 Apple을 통해 운영자에게 전달될 수 있습니다. 앱을
        고치는 데만 씁니다.
      </p>

      <h2 id="retention">4. 보관과 삭제</h2>
      <ul>
        <li>
          주행·충전 기록은 사용자가 지울 때까지 남습니다. 아이폰 백업을 쓰면 백업에도 포함될 수 있습니다.
        </li>
        <li>
          아이폰에서는 7일이 지난 진단 기록 중 크기가 큰 파일(32MiB 초과)을 자동으로 지웁니다. 드라이브에서는 로그를 보낼 때
          90일이 지난 로그 폴더를 휴지통으로 옮깁니다.
        </li>
        <li>
          <b>아이폰의 기록</b>: 앱의 설정에서 「모든 데이터 지우기」를 누르면 주행·충전·장소·진단 기록과 차량 키를 지우고
          구글 연결을 끊습니다.
        </li>
        <li>
          <b>구글 연결</b>: 앱의 시트 연결 화면에서 끊으면 아이폰의 연결 정보를 지우고 구글에 권한 취소를 요청합니다.{" "}
          <a href="https://myaccount.google.com/connections">구글 계정의 타사 연결</a>에서도 끊을 수 있습니다.
        </li>
        <li>
          <b>구글 드라이브의 파일</b>: 주행 기록 시트와 teslog-logs 폴더는 연결을 끊어도 남습니다. 드라이브에서 직접 지워
          주세요.
        </li>
      </ul>

      <h2 id="rights">5. 권리와 문의</h2>
      <p>
        운영자는 사용자의 기록을 갖고 있지 않으므로, 열람·수정·삭제는 앱과 구글 드라이브에서 직접 할 수 있습니다.
        도움이 필요하거나 궁금한 점이 있으면 아래로 연락해 주세요.
      </p>
      <ul>
        <li>운영자: {legal.trade_name}({c.name_en})</li>
        <li>
          이메일: <a href={`mailto:${c.email}?subject=${encodeURIComponent("[teslog 개인정보 문의]")}`}>{c.email}</a>
        </li>
      </ul>

      <h2 id="changes">6. 방침의 변경</h2>
      <p>방침이 바뀌면 이 페이지에 새 시행일과 함께 알립니다.</p>
    </>
  );
}
