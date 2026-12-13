import { renderToStaticMarkup } from "react-dom/server";
import { Logo } from "../src/components/logo.tsx";

export type Card = {
  file: string;
  title: string;
  text?: string;
  url: string;
  large: boolean;
};

type Fonts = { display: string; sans: string; mono: string };

const style = (fonts: Fonts) => `
@font-face { font-family: Gloock; src: url("${fonts.display}"); font-display: block; }
@font-face { font-family: Plex Sans; src: url("${fonts.sans}"); font-display: block; }
@font-face { font-family: Plex Mono; src: url("${fonts.mono}"); font-display: block; }
* { box-sizing: border-box; margin: 0; }
body {
  width: 1200px; height: 630px; padding: 72px 80px;
  display: flex; flex-direction: column;
  background: #f5f4f0; color: #111214;
  font-family: Plex Sans, sans-serif;
}
main { flex: 1; padding: 32px 0; display: flex; flex-direction: column; justify-content: center; }
h1 { font-family: Gloock, serif; font-weight: 400; line-height: 1.05; letter-spacing: -0.005em; }
.large { font-size: 136px; }
.headline { font-size: 84px; max-width: 18ch; }
p { margin-top: 24px; max-width: 1000px; font-size: 32px; line-height: 1.4; color: #55565a; }
footer { border-top: 2px solid #dcdbd5; padding-top: 24px; font-family: Plex Mono, monospace; font-size: 28px; color: #55565a; }
`;

export function cardHtml(card: Card, fonts: Fonts): string {
  return (
    "<!doctype html>" +
    renderToStaticMarkup(
      <html lang="en-GB">
        <head>
          <meta charSet="utf-8" />
          <style dangerouslySetInnerHTML={{ __html: style(fonts) }} />
        </head>
        <body>
          <Logo variant="full" height={44} />
          <main>
            <h1 className={card.large ? "large" : "headline"}>{card.title}</h1>
            {card.text && <p>{card.text}</p>}
          </main>
          <footer>{card.url}</footer>
        </body>
      </html>,
    )
  );
}
