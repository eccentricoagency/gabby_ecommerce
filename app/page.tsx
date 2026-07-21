// app/page.tsx

import { cookies } from "next/headers";
import About from "./components/About";
import Faq from "./components/Faq";
import Hero from "./components/Hero";
import IntroProvider from "./components/IntroProvider";
import Showcase from "./components/Showcase";

export default async function HomePage() {
  const isLoggedIn = Boolean((await cookies()).get("sh_access_token")?.value);

  return (
    <IntroProvider>
      <Hero isLoggedIn={isLoggedIn} />
      <Showcase />
      <About />
      <Faq />
    </IntroProvider>
  );
}
