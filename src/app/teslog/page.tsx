import type { Metadata } from "next";
import Link from "next/link";
import content from "@/content/content.json";

export const metadata: Metadata = {
  title: "teslog",
  description: "테슬라 주행과 충전을 기록하고 주행 기록을 내 구글 시트에 저장하는 아이폰 앱",
  alternates: { canonical: "/teslog" },
};

export default function TeslogPage() {
  const c = content.company;
  return (
    <>
      <h1>teslog</h1>
      <p className="!mt-4 text-lg text-text-strong">
        테슬라 주행과 충전을 자동으로 기록하고, 원하면 주행 기록을 내 구글 시트에 저장하는 아이폰 앱입니다.
      </p>

      <h2>하는 일</h2>
      <ul>
        <li>차와 블루투스로 연결해 주행 거리, 배터리, 전비를 기록합니다. 차를 제어하지는 않습니다.</li>
        <li>주행 경로, 충전 기록, 월별 통계를 아이폰에서 보여 줍니다.</li>
        <li>주행 중에는 계기판 화면과 단속카메라 알림을 제공합니다.</li>
        <li>업무용승용차 운행기록부를 만들 수 있습니다.</li>
      </ul>

      <h2>구글 계정을 쓰는 이유</h2>
      <p>
        구글 시트 연결은 선택 기능입니다. 연결하면 teslog가 내 구글 드라이브에 시트를 새로 만들고 주행 기록을 적습니다.
      </p>
      <ul>
        <li>teslog는 자신이 만든 시트와 로그 파일·폴더에만 접근합니다. 드라이브 전체를 보는 권한은 요청하지 않습니다.</li>
        <li>시트는 내 구글 계정에 있고, 직접 공유하지 않으면 나만 볼 수 있습니다.</li>
        <li>연결은 앱의 시트 연결 화면이나 구글 계정 설정에서 언제든 끊을 수 있습니다.</li>
      </ul>

      <h2>이용 안내</h2>
      <p>지금은 초대받은 사람만 TestFlight로 쓸 수 있습니다. teslog는 Tesla, Inc.와 관련이 없는 앱입니다.</p>

      <h2>개인정보와 문의</h2>
      <ul>
        <li>
          <Link href="/teslog/privacy">teslog 개인정보 처리방침</Link>
        </li>
        <li>
          문의: <a href={`mailto:${c.email}?subject=${encodeURIComponent("[teslog 문의]")}`}>{c.email}</a>
        </li>
      </ul>
    </>
  );
}
