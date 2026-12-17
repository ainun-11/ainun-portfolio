/** Small, reusable pixel illustrations. The supplied fish artwork is never redrawn. */
export type PixelObject =
  | "bubble"
  | "shell"
  | "reef"
  | "flower"
  | "journal"
  | "console"
  | "star"
  | "pearl";

export function PixelArt({
  kind,
  className = "",
}: {
  kind: PixelObject;
  className?: string;
}) {
  return (
    <svg
      className={`pixel-art pixel-${kind} ${className}`}
      viewBox={kind === "reef" ? "0 0 160 112" : "0 0 64 64"}
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {kind === "bubble" && (
        <>
          <path
            d="M22 3H42V6H49V10H54V15H58V22H61V42H58V49H54V54H49V58H42V61H22V58H15V54H10V49H6V42H3V22H6V15H10V10H15V6H22Z"
            fill="#a39aad"
            fillOpacity=".6"
          />
          <path
            d="M22 6H42V9H49V13H53V18H56V24H58V41H55V48H51V52H46V56H40V58H23V55H16V51H12V46H8V39H6V24H9V17H13V13H18V9H22Z"
            fill="#e4e5e4"
            fillOpacity=".35"
          />
          <path
            d="M22 6H42V9H49V13H53V18H56V24H58V40H54V23H51V17H46V13H39V10H23V13H16V17H12V24H9V39H6V24H9V17H13V13H18V9H22Z"
            fill="#f2dce5"
          />
          <path
            d="M6 32H10V42H14V49H21V53H29V56H40V53H47V49H51V43H55V30H58V41H55V48H51V52H46V56H40V58H23V55H16V51H12V46H8V39H6Z"
            fill="#c5dede"
          />
          <path
            d="M12 42H16V47H22V51H31V54H41V51H48V47H51V40H54V47H50V52H43V55H30V57H23V54H17V50H12Z"
            fill="#e5d6af"
          />
          <path
            d="M12 19H16V15H22V12H29V16H24V20H20V25H13ZM10 30H15V35H10ZM45 40H50V45H45ZM41 47H45V51H41Z"
            fill="#fffaf0"
          />
          <path d="M26 7H40V9H26ZM7 25H9V32H7ZM53 29H55V38H53" fill="#fffaf0" />
        </>
      )}
      {kind === "shell" && (
        <>
          <path
            d="M24 7H40V10H48V14H54V20H58V40H54V46H48V51H43V56H21V51H16V46H10V40H6V20H10V14H16V10H24Z"
            fill="#9d879a"
          />
          <path
            d="M24 10H40V13H48V17H52V23H55V38H51V44H46V49H40V53H24V49H18V44H13V38H9V23H13V17H18V13H24Z"
            fill="#d8b3bc"
          />
          <path
            d="M26 12H31V45H27ZM35 12H39V42H35ZM17 17H21V28H25V43H21V31H17ZM43 17H47V31H43V43H39V28H43ZM11 25H15V35H19V42H15V37H11ZM49 25H53V36H49V42H45V35H49Z"
            fill="#f0dfcf"
          />
          <path d="M19 43H24V47H40V43H45V48H40V53H24V49H19Z" fill="#b699ae" />
          <path d="M27 47H38V50H27ZM19 14H24V17H19Z" fill="#f5e8d5" />
        </>
      )}
      {kind === "reef" && (
        <>
          <path
            d="M5 102H22V98H45V102H68V97H95V100H123V96H145V102H156V108H5Z"
            fill="#a49e9f"
            fillOpacity=".35"
          />
          <g className="kelp-frond">
            <path
              d="M30 103V79H24V60H19V43H23V31H29V17H34V7H39V20H34V35H29V45H27V57H32V74H37V103Z"
              fill="#7eaaa5"
            />
            <path
              d="M31 99V78H27V58H23V43H27V34H31V21H34V14H36V22H33V36H29V46H27V57H31V73H34V99Z"
              fill="#b9d6c8"
            />
            <path
              d="M31 67H22V61H15V51H11V41H17V46H21V53H26V58H32ZM30 49H37V42H43V30H47V23H52V37H47V48H41V55H31"
              fill="#94bcb0"
            />
            <path
              d="M18 51H21V57H27V61H24V59H18ZM40 43H44V36H47V40H44V47H38V50H35V46H40Z"
              fill="#d1e1c9"
            />
          </g>
          <g className="coral-frond">
            <path
              d="M89 103V84H77V80H69V69H63V55H58V46H63V42H68V49H72V61H78V69H87V51H82V40H77V28H80V22H85V25H89V35H93V46H97V68H102V60H108V46H114V32H119V26H125V32H123V47H118V59H114V72H106V80H97V103Z"
              fill="#aa879f"
            />
            <path
              d="M91 100V78H79V74H73V66H68V52H63V47H65V51H70V62H76V70H89V49H85V39H82V28H84V33H88V42H93V72H102V67H109V56H113V44H118V34H121V43H117V55H113V67H107V75H96V100Z"
              fill="#d8b3bc"
            />
            <path
              d="M64 44H67V49H64ZM81 24H85V29H81ZM119 29H123V34H119ZM74 68H78V72H74ZM91 77H94V99H91Z"
              fill="#f0d5ce"
            />
          </g>
          <path
            d="M133 103V86H127V72H124V62H128V59H132V68H136V79H140V62H145V52H150V56H148V71H144V84H139V103Z"
            fill="#89b3ad"
          />
          <path
            d="M135 99V82H131V71H129V66H131V72H135V80H138V87H137V99ZM142 72H145V62H147V68H145V77H142Z"
            fill="#bdd9ce"
          />
          <path d="M44 103V94H48V86H53V82H60V86H64V95H68V103Z" fill="#b5a9be" />
          <path d="M48 96H51V89H55V86H59V91H62V98H48Z" fill="#d4c1cf" />
          <path
            d="M7 102V97H11V91H18V95H22V102ZM103 103V97H108V94H115V98H120V103Z"
            fill="#d2c296"
          />
          <path d="M12 95H16V97H12ZM107 98H114V100H107Z" fill="#f0e4c6" />
          <path d="M69 102V98H74V94H81V97H85V103Z" fill="#e0decd" />
          <path d="M73 100H81V102H73" fill="#b5a9aa" />
          <path
            d="M39 100H42V103H39ZM121 99H124V102H121ZM97 106H100V108H97Z"
            fill="#eee4cd"
          />
        </>
      )}
      {kind === "flower" && (
        <>
          <path
            d="M31 43V23H34V43ZM31 35H24V31H19V27H26V30H31ZM34 31H40V25H46V30H41V35H34Z"
            fill="#7f9e8e"
          />
          <path
            d="M27 8H36V12H42V18H38V23H35V28H28V24H22V20H19V15H24V12H27Z"
            fill="#aa8499"
          />
          <path d="M28 10H34V15H39V19H34V24H29V20H23V16H28Z" fill="#ddb6bf" />
          <path d="M29 15H35V21H29Z" fill="#e8d7a4" />
          <path d="M30 16H33V18H30Z" fill="#fff0d0" />
          <path d="M19 41H46V46H43V55H39V59H25V55H22V46H19Z" fill="#a99b92" />
          <path d="M22 44H43V47H40V54H37V56H27V53H25V47H22Z" fill="#e0cfb7" />
          <path d="M23 42H42V45H23ZM27 48H29V53H27Z" fill="#f5e5ca" />
        </>
      )}
      {kind === "journal" && (
        <>
          <path d="M12 8H47V12H52V55H17V52H12Z" fill="#8b829b" />
          <path d="M16 7H47V50H18V48H16Z" fill="#c8b6c7" />
          <path d="M20 12H43V45H20Z" fill="#eee3c9" />
          <path d="M16 51H48V54H18V52Z" fill="#f0e6d2" />
          <path
            d="M24 18H38V20H24ZM24 23H36V25H24ZM24 29H39V31H24ZM24 34H34V36H24Z"
            fill="#b5a9a0"
          />
          <path d="M40 7H44V19L42 17L40 19Z" fill="#b7d0c3" />
          <path d="M7 40H12V36H16V39H20V44H16V49H11V46H7Z" fill="#ddb5bf" />
          <path d="M11 41H15V45H11Z" fill="#e2cf9f" />
          <path
            d="M47 32H51V27H55V32H58V36H53V40H49V36H45V33H47Z"
            fill="#a5c2b6"
          />
          <path d="M50 32H53V36H50Z" fill="#d7e1cb" />
        </>
      )}
      {kind === "console" && (
        <>
          <path
            d="M14 5H49V8H53V51H49V56H44V59H14V56H10V9H14Z"
            fill="#8a829a"
          />
          <path
            d="M15 9H48V13H50V49H46V54H42V56H15V53H13V12H15Z"
            fill="#c5b4ce"
          />
          <path d="M18 14H45V32H18Z" fill="#8d91a5" />
          <path d="M21 17H42V28H21Z" fill="#b5d1d3" />
          <path d="M23 19H40V21H23ZM23 21H25V26H23Z" fill="#e0e4ce" />
          <path d="M21 36H26V40H30V45H26V49H21V45H17V40H21Z" fill="#8f8098" />
          <path d="M22 37H25V41H29V44H25V48H22V44H18V41H22Z" fill="#dfcba3" />
          <path d="M39 37H44V42H39ZM33 44H38V49H33Z" fill="#8a829a" />
          <path d="M40 37H43V40H40ZM34 44H37V47H34Z" fill="#e4bdc7" />
          <path
            d="M32 52H36V54H32ZM39 51H43V53H39ZM15 11H17V32H15Z"
            fill="#ece0db"
          />
        </>
      )}
      {kind === "star" && (
        <>
          <path
            d="M29 8H35V22H41V28H55V35H41V41H35V55H29V41H23V35H9V28H23V22H29Z"
            fill="#d2c296"
          />
          <path
            d="M30 16H34V27H39V30H49V33H38V38H34V48H30V38H25V34H15V30H25V26H30Z"
            fill="#f2e8cd"
          />
          <path d="M30 28H35V34H30Z" fill="#fff7e5" />
        </>
      )}
      {kind === "pearl" && (
        <>
          <path
            d="M24 12H40V16H47V23H51V40H47V47H40V51H24V47H17V40H13V24H17V17H24Z"
            fill="#b6a9bd"
          />
          <path
            d="M25 16H39V19H44V25H47V39H43V44H38V47H25V43H20V38H17V26H21V20H25Z"
            fill="#eadbdc"
          />
          <path d="M25 18H37V21H29V25H24V32H20V26H23V21H25Z" fill="#fff1d9" />
          <path d="M29 43H39V39H44V32H47V40H43V44H38V47H29Z" fill="#bbd6d1" />
        </>
      )}
    </svg>
  );
}
