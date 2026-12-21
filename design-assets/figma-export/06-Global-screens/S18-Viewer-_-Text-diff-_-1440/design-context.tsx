const assetPathPrefix = "../../assets";
const imgLucidePlus = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgLucideFileText = `${assetPathPrefix}/67866e9245b0a028.svg`;

type ButtonProps = {
  className?: string;
  iconM?: React.ReactNode | null;
  label?: string;
  leadingIcon?: boolean;
  size?: "M";
  state?: "Default";
  type?: "Secondary";
};

function Button({ className, iconM = null, label = "Button", leadingIcon = false, size = "M", state = "Default", type = "Secondary" }: ButtonProps) {
  return (
    <div className={className || "content-stretch flex h-[40px] items-center justify-center px-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/control,8px)] w-[160px]"} data-node-id="14:326">
      <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="14:327" data-name="linked-button-base" />
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="14:329" data-name="button-content">
        {leadingIcon &&
          (iconM || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="14:330" data-name="leading-icon">
              <div className="relative shrink-0 size-[20px]" data-node-id="I14:330;14:204" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus} />
              </div>
            </div>
          ))}
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:333">
          {label}
        </p>
      </div>
    </div>
  );
}

type FileThumbnailProps = {
  className?: string;
  type?: "DOCX";
};

function FileThumbnail({ className, type = "DOCX" }: FileThumbnailProps) {
  return (
    <div className={className || "bg-[var(--color\\/section,#f7f7f7)] content-stretch flex h-[72px] items-center justify-center relative rounded-[var(--radius\\/control,8px)] w-[96px]"} data-node-id="39:1434">
      <div className="relative shrink-0 size-[20px]" data-node-id="39:1435" data-name="lucide-file-text">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFileText} />
      </div>
    </div>
  );
}

export default function S18ViewerTextDiff() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex flex-col items-start relative size-full" data-node-id="147:2105" data-name="S18 Viewer / Text diff / 1440">
      <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex gap-[16px] items-center overflow-clip px-[48px] py-[22px] relative shrink-0 w-full" data-node-id="147:2106" data-name="Viewer header">
        <FileThumbnail className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex h-[40px] items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 w-[48px]" />
        <div className="content-stretch flex flex-[1_0_0] items-center min-w-px overflow-clip relative" data-node-id="147:2114" data-name="Document identity">
          <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="147:2115">
            Release notes
          </p>
        </div>
        <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="147:2116" data-name="Viewer actions">
          <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Previous change" />
          <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Next change" />
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-h-px overflow-clip px-[48px] py-[28px] relative w-full" data-node-id="147:2133" data-name="Text diff workspace">
        <div className="[word-break:break-word] content-stretch flex font-['Inter:Medium'] font-medium items-center justify-between not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="147:2134" data-name="Text comparison heading">
          <p className="leading-[28px] relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)]" data-node-id="147:2135">
            Text comparison
          </p>
          <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="147:2136">
            Illustrative release notes
          </p>
        </div>
        <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="147:2137" data-name="Side-by-side release notes">
          <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="147:2138" data-name="Version column headings">
            <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px overflow-clip p-[20px] relative" data-node-id="147:2139" data-name="v2 heading">
              <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="147:2140" data-name="v2 chip">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="147:2141">
                  v2
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="147:2142">
                Previous version
              </p>
            </div>
            <div className="border-[var(--color\/border,#e6e6e6)] border-l border-solid content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px overflow-clip p-[20px] relative" data-node-id="147:2143" data-name="v3 heading">
              <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex items-start overflow-clip px-[10px] py-[4px] relative rounded-[999px] shrink-0" data-node-id="147:2144" data-name="v3 chip">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="147:2145">
                  v3
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="147:2146">
                Updated version
              </p>
            </div>
          </div>
          <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="147:2147" data-name="Divider" />
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="147:2148" data-name="Compared line 1">
            <div className="bg-[var(--color\/page,white)] content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-[64px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2149" data-name="v2 line">
              <div className="h-[20px] relative shrink-0 w-[16px]" data-node-id="147:2150" data-name="Unchanged marker" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[28px] min-w-px not-italic relative text-[20px] text-[color:var(--color\/ink,black)]" data-node-id="147:2151">
                Release notes
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-l border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-[64px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2152" data-name="v3 line">
              <div className="h-[20px] relative shrink-0 w-[16px]" data-node-id="147:2153" data-name="Unchanged marker" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[28px] min-w-px not-italic relative text-[20px] text-[color:var(--color\/ink,black)]" data-node-id="147:2154">
                Release notes
              </p>
            </div>
          </div>
          <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="147:2155" data-name="Divider" />
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="147:2156" data-name="Compared line 2">
            <div className="bg-[var(--color\/page,white)] content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-[52px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2157" data-name="v2 line">
              <div className="h-[20px] relative shrink-0 w-[16px]" data-node-id="147:2158" data-name="Unchanged marker" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="147:2159">
                Export results
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-l border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-[52px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2160" data-name="v3 line">
              <div className="h-[20px] relative shrink-0 w-[16px]" data-node-id="147:2161" data-name="Unchanged marker" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="147:2162">
                Export results
              </p>
            </div>
          </div>
          <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="147:2163" data-name="Divider" />
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="147:2164" data-name="Compared line 3">
            <div className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-[52px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2165" data-name="v2 line">
              <div className="content-stretch flex h-[20px] items-start overflow-clip relative shrink-0 w-[16px]" data-node-id="147:2166" data-name="Removed marker">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="147:2167">
                  −
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/danger-text,#b03a40)]" data-node-id="147:2168">
                Exports contain the default columns.
              </p>
            </div>
            <div className="bg-[var(--color\/success-tint,#eaf2ed)] border-[var(--color\/border,#e6e6e6)] border-l border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-[52px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2169" data-name="v3 line">
              <div className="content-stretch flex h-[20px] items-start overflow-clip relative shrink-0 w-[16px]" data-node-id="147:2170" data-name="Added marker">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="147:2171">
                  +
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/success-text,#3f6f55)]" data-node-id="147:2172">
                Exports include the selected columns.
              </p>
            </div>
          </div>
          <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="147:2173" data-name="Divider" />
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="147:2174" data-name="Compared line 4">
            <div className="bg-[var(--color\/page,white)] content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-[52px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2175" data-name="v2 line">
              <div className="h-[20px] relative shrink-0 w-[16px]" data-node-id="147:2176" data-name="Unchanged marker" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="147:2177">
                Review the downloaded results before sharing.
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-l border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-[52px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2178" data-name="v3 line">
              <div className="h-[20px] relative shrink-0 w-[16px]" data-node-id="147:2179" data-name="Unchanged marker" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="147:2180">
                Review the downloaded results before sharing.
              </p>
            </div>
          </div>
          <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="147:2181" data-name="Divider" />
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="147:2182" data-name="Compared line 5">
            <div className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-[52px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2183" data-name="v2 line">
              <div className="content-stretch flex h-[20px] items-start overflow-clip relative shrink-0 w-[16px]" data-node-id="147:2184" data-name="Removed marker">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="147:2185">
                  −
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/danger-text,#b03a40)]" data-node-id="147:2186">
                Download starts as soon as you select Export.
              </p>
            </div>
            <div className="bg-[var(--color\/success-tint,#eaf2ed)] border-[var(--color\/border,#e6e6e6)] border-l border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-[52px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2187" data-name="v3 line">
              <div className="content-stretch flex h-[20px] items-start overflow-clip relative shrink-0 w-[16px]" data-node-id="147:2188" data-name="Added marker">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="147:2189">
                  +
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/success-text,#3f6f55)]" data-node-id="147:2190">
                Review the export summary before downloading.
              </p>
            </div>
          </div>
          <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="147:2191" data-name="Divider" />
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="147:2192" data-name="Compared line 6">
            <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex flex-[1_0_0] items-center min-h-[52px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2193" data-name="v2 line">
              <div className="h-[20px] relative shrink-0 w-[16px]" data-node-id="147:2194" data-name="Unchanged marker" />
            </div>
            <div className="bg-[var(--color\/success-tint,#eaf2ed)] border-[var(--color\/border,#e6e6e6)] border-l border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-[52px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2195" data-name="v3 line">
              <div className="content-stretch flex h-[20px] items-start overflow-clip relative shrink-0 w-[16px]" data-node-id="147:2196" data-name="Added marker">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="147:2197">
                  +
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/success-text,#3f6f55)]" data-node-id="147:2198">
                Choose CSV before starting the download.
              </p>
            </div>
          </div>
          <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="147:2199" data-name="Divider" />
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="147:2200" data-name="Compared line 7">
            <div className="bg-[var(--color\/page,white)] content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-[52px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2201" data-name="v2 line">
              <div className="h-[20px] relative shrink-0 w-[16px]" data-node-id="147:2202" data-name="Unchanged marker" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="147:2203">
                Archived batches remain available.
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-l border-solid content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-[52px] min-w-px overflow-clip p-[16px] relative" data-node-id="147:2204" data-name="v3 line">
              <div className="h-[20px] relative shrink-0 w-[16px]" data-node-id="147:2205" data-name="Unchanged marker" />
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="147:2206">
                Archived batches remain available.
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0 w-full" data-node-id="147:2207" data-name="Diff key">
          <div className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="147:2208" data-name="Removed key">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="147:2209">
              − Removed
            </p>
          </div>
          <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex items-start overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-node-id="147:2210" data-name="Added key">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="147:2211">
              + Added
            </p>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-solid border-t content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip px-[48px] py-[18px] relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="147:2212" data-name="Viewer footer">
        <p className="relative shrink-0" data-node-id="147:2213">
          SDLC Command Center
        </p>
        <p className="relative shrink-0" data-node-id="147:2214">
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
These styles are contained in the design: h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-20: Font(family: "Inter", style: Medium, size: 20, weight: 500, lineHeight: 28, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/345/media_0.png]