import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";

// teslog(개인용 iOS 앱)의 소개·개인정보처리방침. 구글 OAuth 동의 화면을 「프로덕션」으로 게시하려면 공개 URL이 필요해 둔다.
// 회사 서비스가 아니라서 메뉴·사이트맵에 넣지 않고 검색에도 나오지 않게 한다(구글 확인을 위해 접근은 열어 둔다).
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function TeslogLayout({ children }: { children: React.ReactNode }) {
  return (
    <Container className="max-w-3xl py-16 sm:py-20">
      <article className="text-[15px] leading-7 text-text-default [&_h1]:text-3xl [&_h1]:font-black [&_h1]:tracking-[-0.03em] [&_h1]:text-text-strong sm:[&_h1]:text-4xl [&_h2]:mt-12 [&_h2]:scroll-mt-24 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-text-strong [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_a]:font-semibold [&_a]:text-primary-strong [&_a]:underline [&_a]:underline-offset-2">
        {children}
      </article>
    </Container>
  );
}
