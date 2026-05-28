import Image, { type ImageProps } from "next/image";
import { Button } from "@repo/ui/atoms/Button";

type ThemeImageProps = Omit<ImageProps, "src"> & {
  srcLight: string;
  srcDark: string;
};

const cta =
  "flex h-12 cursor-pointer items-center justify-center rounded-full border border-transparent px-5 font-sans text-base font-medium leading-5 transition-[background,color,border-color] duration-200 max-[600px]:h-10 max-[600px]:px-4 max-[600px]:text-sm";

const ctaPrimary = `${cta} gap-2 bg-[var(--foreground)] text-[var(--background)] [@media(hover:hover)_and_(pointer:fine)]:hover:border-transparent [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#383838] dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#ccc]`;

const ctaSecondary = `${cta} min-w-[180px] border-black/8 bg-transparent dark:border-white/[0.145] [@media(hover:hover)_and_(pointer:fine)]:hover:border-transparent [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#f2f2f2] dark:[@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#1a1a1a] max-[600px]:min-w-0`;

const ThemeImage = ({
  srcLight,
  srcDark,
  className,
  ...rest
}: ThemeImageProps) => {
  const imageClass = [className, "dark:invert"].filter(Boolean).join(" ");

  return (
    <>
      <Image
        {...rest}
        src={srcLight}
        className={`imgLight ${imageClass}`}
      />
      <Image
        {...rest}
        src={srcDark}
        className={`imgDark ${imageClass}`}
      />
    </>
  );
};

export default function Home() {
  return (
    <div className="grid min-h-svh grid-rows-[20px_1fr_20px] items-center justify-items-center gap-16 p-20 font-synthesis-none max-[600px]:p-8 max-[600px]:pb-20">
      <main className="row-start-2 flex flex-col gap-8 max-[600px]:items-center">
        <ThemeImage
          srcLight="turborepo-dark.svg"
          srcDark="turborepo-light.svg"
          alt="Turborepo logo"
          width={180}
          height={38}
          priority
        />
        <ol className="m-0 list-inside p-0 font-mono text-sm leading-6 tracking-tight [&>li:not(:last-child)]:mb-2 max-[600px]:text-center">
          <li>
            Get started by editing{" "}
            <code className="rounded bg-black/5 px-1 py-0.5 font-semibold dark:bg-white/[0.06]">
              apps/web/app/page.tsx
            </code>
          </li>
          <li>Save and see your changes instantly.</li>
        </ol>

        <div className="flex gap-4 max-[600px]:flex-col">
          <a
            className={ctaPrimary}
            href="https://vercel.com/new/clone?demo-description=Learn+to+implement+a+monorepo+with+a+two+Next.js+sites+that+has+installed+three+local+packages.&demo-image=%2F%2Fimages.ctfassets.net%2Fe5382hct74si%2F4K8ZISWAzJ8X1504ca0zmC%2F0b21a1c6246add355e55816278ef54bc%2FBasic.png&demo-title=Monorepo+with+Turborepo&demo-url=https%3A%2F%2Fexamples-basic-web.vercel.sh%2F&from=templates&project-name=Monorepo+with+Turborepo&repository-name=monorepo-turborepo&repository-url=https%3A%2F%2Fgithub.com%2Fvercel%2Fturborepo%2Ftree%2Fmain%2Fexamples%2Fbasic&root-directory=apps%2Fdocs&skippable-integrations=1&teamSlug=vercel&utm_source=create-turbo"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy now
          </a>
          <a
            href="https://turborepo.dev/docs?utm_source"
            target="_blank"
            rel="noopener noreferrer"
            className={ctaSecondary}
          >
            Read our docs
          </a>
        </div>
        <Button
          appName="web"
          className={ctaSecondary}
        >
          Open alert
        </Button>
      </main>
      <footer className="row-start-3 flex flex-wrap gap-6 font-sans max-[600px]:items-center max-[600px]:justify-center">
        <a
          href="https://vercel.com/templates?search=turborepo&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 [@media(hover:hover)_and_(pointer:fine)]:hover:underline [@media(hover:hover)_and_(pointer:fine)]:hover:underline-offset-4"
        >
          <Image
            aria-hidden
            className="shrink-0"
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          href="https://turborepo.dev?utm_source=create-turbo"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 [@media(hover:hover)_and_(pointer:fine)]:hover:underline [@media(hover:hover)_and_(pointer:fine)]:hover:underline-offset-4"
        >
          <Image
            aria-hidden
            className="shrink-0"
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to turborepo.dev →
        </a>
      </footer>
    </div>
  );
}
