export type WorldObject =
  | "shield"
  | "ledger"
  | "planet"
  | "notebook"
  | "sketchbook"
  | "suitcase"
  | "jellyfish"
  | "seahorse"
  | "turtle"
  | "starfish"
  | "oyster"
  | "seaweed"
  | "treasure";
const ink = "#82798e",
  rose = "#d8b3bc",
  mint = "#b5d1d3",
  cream = "#e0decd",
  gold = "#d2c296",
  blue = "#8690a2";
/** Crisp stepped contours and layered shading, not smooth vector clip art. */
export function WorldArt({
  kind,
  className = "",
}: {
  kind: WorldObject;
  className?: string;
}) {
  return (
    <svg
      className={`world-art world-${kind} ${className}`}
      viewBox="0 0 96 96"
      shapeRendering="crispEdges"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {kind === "shield" && (
        <>
          <path
            d="M46 9h8v5h13v5h15v34h-5v13h-7v9H59v7H47v-6H36v-8H25V57h-6V19h15v-5h12Z"
            fill={ink}
          />
          <path
            d="M47 15h6v5h14v5h9v27h-5v12h-7v9H53v4h-5v-5H38v-9H28V52h-3V25h13v-5h9Z"
            fill={mint}
          />
          <path d="M31 27h9v-4h7v7H37v24h-6Z" fill={cream} />
          <path
            d="M37 35h10v6h6v-6h10v5h5v13h-6v7h-8v7h-7v-7h-8v-7h-6V40h4Z"
            fill={rose}
          />
          <path d="M38 39h8v4h-8Zm17 0h8v4h-8Z" fill="#f7e7df" />
          <path d="M53 61h6v-6h8v-8h-4v6h-9Z" fill="#b990a7" />
        </>
      )}
      {kind === "ledger" && (
        <>
          <path d="M20 12h45v5h6v65H20v-5h-6V18h6Z" fill={ink} />
          <path d="M22 18h42v57H22Z" fill={mint} />
          <path d="M22 18h7v57h-7Z" fill={blue} />
          <path d="M29 19h33v4H29Z" fill="#e8eee3" />
          <path d="M22 76h43v3H22Z" fill={cream} />
          <path d="M36 30h22v15H36Z" fill={cream} />
          <path d="M40 34h14v3H40Zm0 6h9v2h-9Z" fill={ink} />
          <path d="M35 53h14v3H35Zm18 0h6v3h-6ZM35 62h14v3H35Zm18 0h6v3h-6Z" fill={ink} />
          <path d="M55 17h7v13l-4-3-3 3Z" fill={rose} />
          <path d="M69 54h13v4h6v19h-6v5H68v-5h-6V60h7Z" fill={ink} />
          <path d="M70 59h10v4h4v11h-5v4h-9v-4h-4V63h4Z" fill={gold} />
          <path d="M70 61h8v3h-8Zm-2 4h3v8h-3Z" fill="#f4ead6" />
          <path d="M77 65h3v9h-7v-3h4Z" fill="#b5a386" />
        </>
      )}
      {kind === "planet" && (
        <>
          <path
            d="M37 14h24v5h12v9h7v12h4v20h-7v12H64v7H37v-6H24V61h-6V38h5V26h14Z"
            fill={ink}
          />
          <path
            d="M38 20h21v5h12v13h6v19h-7v12H59v5H39v-7H29V56h-5V39h6V29h8Z"
            fill={rose}
          />
          <path
            d="M38 24h22v5H44v7H32v-7h6ZM26 42h48v6H26Zm7 14h36v7H33Z"
            fill="#ead9d4"
          />
          <path
            d="M74 28h14v7h5v11h-8v8H72v7H52v7H29v5H9v-7H3V54h8v-8h10v7H13v8h18v-5h21v-7h20v-7h12v-8H74Z"
            fill={gold}
          />
          <path
            d="M12 63h18v-4h22v-6h19v-6h14v-9h4v12H76v7H54v7H31v5H12Z"
            fill={cream}
          />
        </>
      )}
      {kind === "notebook" && (
        <>
          <path
            d="M9 20h28v4h11v-4h12v-4h27v58H60v5H47v-4H34v-4H9Z"
            fill={ink}
          />
          <path d="M15 25h21v4h10v39H35v-4H15Z" fill={cream} />
          <path d="M52 27h10v-5h19v45H61v5h-9Z" fill="#f3ead9" />
          <path d="M64 20h9v33l-5-4-4 4Z" fill={rose} />
          <path
            d="M20 35h18v3H20Zm0 9h18v3H20Zm0 9h18v3H20Zm38 3h17v3H58Z"
            fill={blue}
          />
          <path
            d="M13 70h22v4h11v6H34v-4H13Zm40 7h9v-4h21v4H63v5H53Z"
            fill={mint}
          />
        </>
      )}
      {kind === "sketchbook" && (
        <>
          <path d="M14 13h53v71H14Z" fill={ink} />
          <path d="M21 17h41v62H21Z" fill={cream} />
          <path
            d="M17 22h9v4h-9Zm0 13h9v4h-9Zm0 13h9v4h-9Zm0 13h9v4h-9Z"
            fill={blue}
          />
          <path d="M33 35h18v5h6v17h-7v6H33v-6h-6V40h6Z" fill={mint} />
          <path d="M37 42h9v4h5v6H37Z" fill={rose} />
          <path
            d="M75 17h9v11h-5v12h-5v12h-5v12h-5v12h-9v-9h5V55h5V43h5V30h5Z"
            fill={ink}
          />
          <path
            d="M77 23h5v5h-5v12h-5v12h-5v12h-5v9h-5v-5h5V55h5V43h5V30h5Z"
            fill={gold}
          />
          <path d="M75 17h9v9h-9Z" fill={rose} />
        </>
      )}
      {kind === "suitcase" && (
        <>
          <path
            d="M35 16h26v16h17v6h6v38H16V38h6v-6h13Zm6 6v10h14V22Z"
            fill={ink}
          />
          <path d="M22 38h56v32H22Z" fill={gold} />
          <path d="M29 38h6v32h-6Zm30 0h6v32h-6Z" fill={blue} />
          <path d="M23 40h5v24h-5Zm14 1h19v4H37Z" fill={cream} />
          <path d="M66 52h16v5h8v19h-6v7H66v-6h-6V59h6Z" fill={ink} />
          <path d="M68 57h12v5h5v12h-6v4H69v-5h-4V63h3Z" fill={mint} />
          <path d="M75 59v8h7v3h-9v-9Z" fill={rose} />
          <path d="M68 72h7v-5h3v9H68Z" fill={cream} />
        </>
      )}
      {kind === "jellyfish" && (
        <>
          <path d="M32 10h30v5h12v9h8v14h5v12H11V37h5V24h8v-9h8Z" fill={ink} />
          <path d="M33 16h28v5h11v10h7v14H18V32h6V23h9Z" fill={rose} />
          <path d="M34 20h23v5H39v6H28v-6h6Z" fill="#eee2db" />
          <path
            d="M22 47h6v16h-5v12h8v10h-5v-7h-9V62h5Zm18 0h6v24h8v15h-6V75h-8Zm22 0h6v17h9v17h-6V69h-9Z"
            fill={mint}
          />
          <path d="M18 40h12v5H18Zm20 0h15v5H38Zm23 0h15v5H61Z" fill={cream} />
        </>
      )}
      {kind === "seahorse" && (
        <>
          <path
            d="M41 10h21v7h9v9h13v8H63v12h-6v9h7v12h-5v13H39v-6H29V63h10v9h12v-8H40V53h-6V36h5V23h-5V13h7Z"
            fill={ink}
          />
          <path
            d="M43 17h16v7h9v5H57v16h-7v12h8v9h-6v10H40v-6h-5v-5h4v5h13v-7H45V52h-6V37h6V25h-3Z"
            fill={gold}
          />
          <path d="M52 23h5v5h-5Z" fill="#343f52" />
          <path d="M33 36h-9v7h-5v9h15Z" fill={rose} />
          <path d="M44 37h9v3h-9Zm0 8h8v3h-8Z" fill={cream} />
        </>
      )}
      {kind === "turtle" && (
        <>
          <path
            d="M30 26h32v6h12v12h14v13H74v10H61v7H29v-7H18V38h12Z"
            fill={ink}
          />
          <path d="M32 32h27v5h10v24H58v7H32v-6H24V40h8Z" fill="#94b9b0" />
          <path d="M37 37h17v6h7v14H51v6H37v-7h-7V43h7Z" fill={gold} />
          <path d="M40 42h12v13H40Z" fill={mint} />
          <path
            d="M73 47h11v7H73ZM27 24h-9V14h13v15Zm31 2V16h15v9H65ZM27 68v13H14V69Zm29 3v12h15V70Z"
            fill={mint}
          />
          <path d="M80 47h3v3h-3Z" fill="#343f52" />
        </>
      )}
      {kind === "starfish" && (
        <>
          <path
            d="M44 8h8l6 23 25-5 5 8-20 17 15 24-7 8-28-16-25 16-9-6 16-28L9 33l3-8 25 6Z"
            fill={ink}
          />
          <path
            d="M46 15h4l5 24 26-7-20 18 15 25-27-16-26 16 15-27-21-16 25 7Z"
            fill={rose}
          />
          <path
            d="M44 42h10v10H44Zm-9 15h4v4h-4Zm24-3h4v4h-4Zm-12-24h4v5h-4Z"
            fill={cream}
          />
        </>
      )}
      {kind === "oyster" && (
        <>
          <path
            d="M25 19h46v6h10v13H71v9H60v8H38v-7H25v-9H14V26h11Z"
            fill={ink}
          />
          <path d="M27 25h42v6h7v6H65v8H38v-5H26v-8h-6v-4h7Z" fill={rose} />
          <path d="M18 49h61v7h8v15H76v8H23v-8H11V57h7Z" fill={ink} />
          <path d="M22 53h54v7h6v8H72v6H27v-6H17v-8h5Z" fill={mint} />
          <path d="M41 41h15v5h6v14h-7v6H40v-6h-6V48h7Z" fill={cream} />
          <path d="M41 45h10v5H41Z" fill="#fff9e9" />
        </>
      )}
      {kind === "seaweed" && (
        <>
          <path
            d="M40 90V68H28V49H17V25h7v19h12v17h10V34H35V12h8v17h11v30h8V43h10V19h8v28H68v21H55v22Z"
            fill="#7da69c"
          />
          <path
            d="M44 90V67H33V46H22V29h4v15h11v21h11V32H40V16h4v15h8v59Zm12-23h10V45h9V24h4v23H70v22H56Z"
            fill={mint}
          />
        </>
      )}
      {kind === "treasure" && (
        <>
          <path d="M17 31h8V20h46v11h8v49H17Z" fill={ink} />
          <path d="M24 34h5V26h37v8h7v15H24Z" fill="#ab9b8c" />
          <path d="M23 54h50v20H23Z" fill={gold} />
          <path d="M27 27h7v46h-7Zm33 0h7v46h-7Z" fill={cream} />
          <path d="M20 46h57v8H20Z" fill={gold} />
          <path d="M43 45h13v16H43Z" fill={ink} />
          <path d="M47 49h5v6h-5Z" fill={cream} />
          <path d="M4 76h13v6H4Zm75 7h13v6H79Z" fill={gold} />
        </>
      )}
    </svg>
  );
}
