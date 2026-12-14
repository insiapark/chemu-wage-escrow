import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/providers";
import "@fontsource/ibm-plex-sans-kr/400.css";
import "@fontsource/ibm-plex-sans-kr/500.css";
import "@fontsource/ibm-plex-sans-kr/600.css";
import "@fontsource/ibm-plex-sans-kr/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "체무 · 일한 만큼, 차곡차곡",
  description: "계약부터 일당 보관까지, 알바생과 사장님이 함께 확인하는 체무 시연 앱",
  appleWebApp: { title: "체무", statusBarStyle: "default" },
  openGraph: { title: "체무 시연 앱", description: "일한 날마다 그날 일당이 먼저 보관되는 알바 임금 체불 방지 서비스. 휴대폰에서 바로 눌러 보세요.", locale: "ko_KR", type: "website" },
};
// QR로 여는 휴대폰 화면: 노치 영역까지 쓰고(safe-area 여백은 CSS에서 준다), 주소창 색을 배경과 맞춘다.
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f4f3f0" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body><Providers>{children}</Providers></body></html>;
}
