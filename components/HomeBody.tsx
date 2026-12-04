import { ArticleLightboxProvider } from "@/components/ArticleLightboxProvider";
import { AlumniMarqueeProvider } from "@/components/AlumniMarqueeContext";
import { HomeFeed } from "@/components/HomeFeed";

export function HomeBody() {
  return (
    <ArticleLightboxProvider>
      <AlumniMarqueeProvider>
        <HomeFeed />
      </AlumniMarqueeProvider>
    </ArticleLightboxProvider>
  );
}