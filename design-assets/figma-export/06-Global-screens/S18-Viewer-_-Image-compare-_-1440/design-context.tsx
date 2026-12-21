const assetPathPrefix = "../../assets";
const imgLucidePlus = `${assetPathPrefix}/66bce32640b0a801.svg`;
const imgLucidePlus1 = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgLucidePlus2 = `${assetPathPrefix}/28bed23b91b9fa3b.svg`;
const imgLucideImage = `${assetPathPrefix}/dbc571815ef716c4.svg`;

type ButtonProps = {
  className?: string;
  iconM?: React.ReactNode | null;
  iconS?: React.ReactNode | null;
  label?: string;
  leadingIcon?: boolean;
  size?: "M" | "S";
  state?: "Default";
  type?: "Primary" | "Secondary" | "Ghost";
};

function Button({ className, iconM = null, iconS = null, label = "Button", leadingIcon = false, size = "S", state = "Default", type = "Primary" }: ButtonProps) {
  const isGhostAndMAndDefault = type === "Ghost" && size === "M" && state === "Default";
  const isGhostAndSAndDefault = type === "Ghost" && size === "S" && state === "Default";
  const isMAndDefaultAndIsSecondaryOrGhost = size === "M" && state === "Default" && ["Secondary", "Ghost"].includes(type);
  const isPrimaryAndSAndDefault = type === "Primary" && size === "S" && state === "Default";
  const isSecondaryAndMAndDefault = type === "Secondary" && size === "M" && state === "Default";
  return (
    <div className={className || `${String.raw`content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] w-[160px] `}${isMAndDefaultAndIsSecondaryOrGhost ? String.raw`h-[40px] px-[var(--space\/16,16px)]` : "h-[32px] px-[12px]"}`} id={isGhostAndSAndDefault ? "node-14_467" : isGhostAndMAndDefault ? "node-14_420" : isSecondaryAndMAndDefault ? "node-14_326" : "node-14_279"}>
      <div className={`${String.raw`absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)] `}${type === "Ghost" && state === "Default" ? "" : isSecondaryAndMAndDefault ? String.raw`bg-[var(--color\/button-secondary,#e6e6e6)]` : String.raw`bg-[var(--color\/ink,black)]`}`} id={isGhostAndSAndDefault ? "node-14_468" : isGhostAndMAndDefault ? "node-14_421" : isSecondaryAndMAndDefault ? "node-14_327" : "node-14_280"} data-name="linked-button-base" />
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" id={isGhostAndSAndDefault ? "node-14_470" : isGhostAndMAndDefault ? "node-14_423" : isSecondaryAndMAndDefault ? "node-14_329" : "node-14_282"} data-name="button-content">
        {isMAndDefaultAndIsSecondaryOrGhost &&
          leadingIcon &&
          (iconM || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="14:330" data-name="leading-icon">
              <div className="relative shrink-0 size-[20px]" data-node-id="I14:330;14:204" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus1} />
              </div>
            </div>
          ))}
        {isMAndDefaultAndIsSecondaryOrGhost && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:333">
            {label}
          </p>
        )}
        {isPrimaryAndSAndDefault &&
          leadingIcon &&
          (iconS || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="14:283" data-name="leading-icon">
              <div className="relative shrink-0 size-[16px]" data-node-id="I14:283;14:207" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus} />
              </div>
            </div>
          ))}
        {isPrimaryAndSAndDefault && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/page,white)] whitespace-nowrap" data-node-id="14:286">
            {label}
          </p>
        )}
        {isGhostAndSAndDefault &&
          leadingIcon &&
          (iconS || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="14:471" data-name="leading-icon">
              <div className="relative shrink-0 size-[16px]" data-node-id="I14:471;14:207" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus2} />
              </div>
            </div>
          ))}
        {isGhostAndSAndDefault && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:474">
            {label}
          </p>
        )}
      </div>
    </div>
  );
}

type FileThumbnailProps = {
  className?: string;
  type?: "Image";
};

function FileThumbnail({ className, type = "Image" }: FileThumbnailProps) {
  return (
    <div className={className || "bg-[var(--color\\/section,#f7f7f7)] content-stretch flex h-[72px] items-center justify-center relative rounded-[var(--radius\\/control,8px)] w-[96px]"} data-node-id="39:1422">
      <div className="relative shrink-0 size-[20px]" data-node-id="39:1423" data-name="lucide-image">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideImage} />
      </div>
    </div>
  );
}

export default function S18ViewerImageCompare() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex flex-col items-start relative size-full" data-node-id="147:1948" data-name="S18 Viewer / Image compare / 1440">
      <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex gap-[16px] items-center overflow-clip px-[48px] py-[22px] relative shrink-0 w-full" data-node-id="147:1949" data-name="Viewer header">
        <FileThumbnail className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[48px]" />
        <div className="content-stretch flex flex-[1_0_0] gap-[14px] items-center min-w-px overflow-clip relative" data-node-id="147:1955" data-name="Document identity">
          <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="147:1956">
            Export dialog
          </p>
          <div className="content-stretch flex gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="147:1957" data-name="Compared versions">
            <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="147:1958" data-name="v2 chip">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="147:1959">
                v2
              </p>
            </div>
            <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="147:1960" data-name="v3 chip">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="147:1961">
                v3
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="147:1962" data-name="Viewer actions">
          <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Download" size="M" type="Secondary" />
          <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Close" size="M" type="Ghost" />
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-h-px overflow-clip px-[48px] py-[28px] relative w-full" data-node-id="147:1984" data-name="Image compare workspace">
        <div className="[word-break:break-word] content-stretch flex font-['Inter:Medium'] font-medium items-center justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="147:1985" data-name="Compare labels">
          <p className="leading-[28px] relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)]" data-node-id="147:1986">
            Image comparison
          </p>
          <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="147:1987">
            Illustrative previews
          </p>
        </div>
        <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex h-[440px] items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="147:1988" data-name="Version wipe canvas">
          <div className="bg-[var(--color\/section,#f7f7f7)] h-[440px] overflow-clip relative shrink-0 w-[668px]" data-node-id="147:1989" data-name="v2 clipped preview">
            <div className="absolute bg-[var(--color\/page,white)] border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-col h-[326px] items-start left-[294px] overflow-clip rounded-[16px] top-[50px] w-[758px]" data-node-id="147:1991" data-name="v2 sample dialog">
              <div className="[word-break:break-word] content-stretch flex font-['Inter:Medium'] font-medium gap-[12px] items-center not-italic overflow-clip p-[24px] relative shrink-0 w-full" data-node-id="147:1992" data-name="Export dialog title">
                <p className="flex-[1_0_0] leading-[32px] min-w-px relative text-[24px] text-[color:var(--color\/ink,black)]" data-node-id="147:1993">
                  Export dialog
                </p>
                <p className="leading-[28px] relative shrink-0 text-[20px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="147:1994">
                  ×
                </p>
              </div>
              <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="147:1995" data-name="Divider" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] font-['Inter:Regular'] font-normal gap-[18px] items-start min-h-px not-italic overflow-clip p-[24px] relative w-full" data-node-id="147:1996" data-name="Export choices">
                <div className="content-stretch flex flex-col gap-[12px] items-start leading-[20px] overflow-clip relative shrink-0 text-[14px] w-[332px]" data-node-id="147:1997" data-name="Export settings">
                  <p className="relative shrink-0 text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="147:1998">
                    File format
                  </p>
                  <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[10px] items-center overflow-clip p-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="147:1999" data-name="File format control">
                    <p className="flex-[1_0_0] min-w-px relative text-[color:var(--color\/ink,black)]" data-node-id="147:2000">
                      CSV
                    </p>
                    <p className="relative shrink-0 text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="147:2001">
                      ⌄
                    </p>
                  </div>
                  <p className="relative shrink-0 text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="147:2002">
                    Choose a format for the exported results.
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px overflow-clip p-[16px] relative rounded-[8px]" data-node-id="147:2003" data-name="Export options">
                  <p className="leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="147:2004">
                    Export options
                  </p>
                  <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="147:2005">
                    Current results
                  </p>
                  <p className="leading-[20px] min-w-full relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-[min-content]" data-node-id="147:2006">
                    Uses the selected file format.
                  </p>
                </div>
              </div>
              <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="147:2007" data-name="Divider" />
              <div className="content-stretch flex gap-[8px] items-start justify-end overflow-clip px-[24px] py-[16px] relative shrink-0 w-full" data-node-id="147:2008" data-name="Illustrative dialog actions">
                <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Cancel" type="Ghost" />
                <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Export" />
              </div>
            </div>
            <div className="absolute bg-[var(--color\/ink,black)] content-stretch flex items-start left-[20px] overflow-clip px-[10px] py-[4px] rounded-[999px] top-[396px]" data-node-id="147:2064" data-name="v2 chip">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/page,white)] whitespace-nowrap" data-node-id="147:2065">
                v2
              </p>
            </div>
          </div>
          <div className="bg-[var(--color\/hover,#f0f0f0)] h-[440px] overflow-clip relative shrink-0 w-[676px]" data-node-id="147:1990" data-name="v3 clipped preview">
            <div className="absolute bg-[var(--color\/page,white)] border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-col h-[326px] items-start left-[-374px] overflow-clip rounded-[16px] top-[50px] w-[758px]" data-node-id="147:2030" data-name="v3 sample dialog">
              <div className="[word-break:break-word] content-stretch flex font-['Inter:Medium'] font-medium gap-[12px] items-center not-italic overflow-clip p-[24px] relative shrink-0 w-full" data-node-id="147:2031" data-name="Export dialog title">
                <p className="flex-[1_0_0] leading-[32px] min-w-px relative text-[24px] text-[color:var(--color\/ink,black)]" data-node-id="147:2032">
                  Export dialog
                </p>
                <p className="leading-[28px] relative shrink-0 text-[20px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="147:2033">
                  ×
                </p>
              </div>
              <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="147:2034" data-name="Divider" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] font-['Inter:Regular'] font-normal gap-[18px] items-start min-h-px not-italic overflow-clip p-[24px] relative w-full" data-node-id="147:2035" data-name="Export choices">
                <div className="content-stretch flex flex-col gap-[12px] items-start leading-[20px] overflow-clip relative shrink-0 text-[14px] w-[332px]" data-node-id="147:2036" data-name="Export settings">
                  <p className="relative shrink-0 text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="147:2037">
                    File format
                  </p>
                  <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[10px] items-center overflow-clip p-[12px] relative rounded-[12px] shrink-0 w-full" data-node-id="147:2038" data-name="File format control">
                    <p className="flex-[1_0_0] min-w-px relative text-[color:var(--color\/ink,black)]" data-node-id="147:2039">
                      CSV
                    </p>
                    <p className="relative shrink-0 text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="147:2040">
                      ⌄
                    </p>
                  </div>
                  <p className="relative shrink-0 text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="147:2041">
                    Choose a format for the exported results.
                  </p>
                </div>
                <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px overflow-clip p-[16px] relative rounded-[8px] text-[color:var(--color\/success-text,#3f6f55)]" data-node-id="147:2042" data-name="Export summary">
                  <p className="leading-[24px] relative shrink-0 text-[16px] whitespace-nowrap" data-node-id="147:2043">
                    Export summary
                  </p>
                  <p className="leading-[20px] relative shrink-0 text-[14px] whitespace-nowrap" data-node-id="147:2044">
                    Current results · CSV
                  </p>
                  <p className="leading-[20px] min-w-full relative shrink-0 text-[14px] w-[min-content]" data-node-id="147:2045">
                    Review the export before downloading.
                  </p>
                </div>
              </div>
              <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="147:2046" data-name="Divider" />
              <div className="content-stretch flex gap-[8px] items-start justify-end overflow-clip px-[24px] py-[16px] relative shrink-0 w-full" data-node-id="147:2047" data-name="Illustrative dialog actions">
                <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Cancel" type="Ghost" />
                <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Download CSV" />
              </div>
            </div>
            <div className="absolute bg-[var(--color\/ink,black)] content-stretch flex items-start left-[621px] overflow-clip px-[10px] py-[4px] rounded-[999px] top-[396px]" data-node-id="147:2066" data-name="v3 chip">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/page,white)] whitespace-nowrap" data-node-id="147:2067">
                v3
              </p>
            </div>
          </div>
          <div className="absolute bg-[var(--color\/ink,black)] h-[440px] left-[666px] top-[-1px] w-[2px]" data-node-id="147:2068" data-name="Vertical comparison rail" />
          <div className="[word-break:break-word] absolute bg-[var(--color\/page,white)] border border-[var(--color\/ink,black)] border-solid content-stretch flex font-['Inter:Medium'] font-medium gap-[5px] items-center justify-center leading-[28px] left-[643px] not-italic overflow-clip rounded-[24px] size-[48px] text-[20px] text-[color:var(--color\/ink,black)] top-[195px] whitespace-nowrap" data-node-id="147:2069" data-name="Comparison slider handle">
            <p className="relative shrink-0" data-node-id="147:2070">
              ‹
            </p>
            <p className="relative shrink-0" data-node-id="147:2071">
              ›
            </p>
          </div>
        </div>
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="147:2072">
          Compare is a later feature
        </p>
        <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="147:2073" data-name="Version list">
          <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex items-start overflow-clip px-[20px] py-[14px] relative shrink-0 w-full" data-node-id="147:2074" data-name="Version list heading">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="147:2075">
              Versions
            </p>
          </div>
          <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="147:2076" data-name="Divider" />
          <div className="content-stretch flex gap-[12px] items-center overflow-clip px-[20px] py-[10px] relative shrink-0 w-full" data-node-id="147:2077" data-name="v3 version row">
            <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="147:2078" data-name="v3 chip">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="147:2079">
                v3
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="147:2080">
              Export dialog
            </p>
            <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Download" type="Ghost" />
          </div>
          <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="147:2089" data-name="Divider" />
          <div className="content-stretch flex gap-[12px] items-center overflow-clip px-[20px] py-[10px] relative shrink-0 w-full" data-node-id="147:2090" data-name="v2 version row">
            <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="147:2091" data-name="v2 chip">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="147:2092">
                v2
              </p>
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="147:2093">
              Export dialog
            </p>
            <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Download" type="Ghost" />
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-solid border-t content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip px-[48px] py-[18px] relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="147:2102" data-name="Viewer footer">
        <p className="relative shrink-0" data-node-id="147:2103">
          SDLC Command Center
        </p>
        <p className="relative shrink-0" data-node-id="147:2104">
          Concept · Sample data
        </p>
      </div>
    </div>
  );
}
SUPER CRITICAL: The generated React+Tailwind code MUST be converted to match the target project's technology stack and styling system.
1. Analyze the target codebase to identify: technology stack, styling approach, component patterns, and design tokens
2. Convert React syntax to the target framework/library
3. Transform all Tailwind classes to the target styling system while preserving exact visual design
4. Follow the project's existing patterns and conventions
DO NOT install any Tailwind as a dependency unless the user instructs you to do so.

Node ids have been added to the code as data attributes, e.g. `data-node-id="1:2"`.
These styles are contained in the design: h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-20: Font(family: "Inter", style: Medium, size: 20, weight: 500, lineHeight: 28, letterSpacing: 0), ui-24: Font(family: "Inter", style: Medium, size: 24, weight: 500, lineHeight: 32, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/344/media_0.png]