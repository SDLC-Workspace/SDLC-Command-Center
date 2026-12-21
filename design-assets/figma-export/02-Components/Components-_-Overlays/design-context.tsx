const assetPathPrefix = "../../assets";
type TooltipProps = {
  className?: string;
  label?: string;
};

function Tooltip({ className, label = "TBD" }: TooltipProps) {
  return (
    <div className={className || "bg-[var(--color\\/ink,black)] border border-[var(--color\\/ink,black)] border-solid content-stretch flex items-center max-w-[240px] px-[var(--space\\/8,8px)] py-[var(--space\\/4,4px)] relative rounded-[6px]"} data-node-id="36:2142" data-name="tooltip">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] max-w-[224px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/page,white)] whitespace-nowrap" data-node-id="36:2143">
        {label}
      </p>
    </div>
  );
}

type MenuItemProps = {
  className?: string;
  icon?: "Off";
  label?: string;
  state?: "Default" | "Hover";
};

function MenuItem({ className, icon = "Off", label = "TBD", state = "Default" }: MenuItemProps) {
  const isHoverAndOff = state === "Hover" && icon === "Off";
  return (
    <div className={className || `${String.raw`content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[12px] relative rounded-[var(--radius\/control,8px)] w-[240px] `}${isHoverAndOff ? String.raw`bg-[var(--color\/hover,#f0f0f0)]` : String.raw`bg-[var(--color\/page,white)]`}`} id={isHoverAndOff ? "node-18_1351" : "node-18_1342"}>
      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:1343">
        {label}
      </p>
    </div>
  );
}

function DropdownMenu({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start p-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/card,12px)] w-[288px]"} data-node-id="36:2134" data-name="dropdown-menu">
      <MenuItem className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" />
      <MenuItem className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" state="Hover" />
      <MenuItem className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" />
    </div>
  );
}

type PopoverProps = {
  className?: string;
  description?: string;
  title?: string;
};

function Popover({ className, description = "TBD", title = "TBD" }: PopoverProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start p-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/card,12px)] w-[288px]"} data-node-id="36:2124" data-name="popover">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="36:2125" data-name="popover-intro">
        <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] w-full" data-node-id="36:2126">
          {title}
        </p>
        <p className="font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="36:2127">
          {description}
        </p>
      </div>
      <MenuItem className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" />
      <MenuItem className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" state="Hover" />
      <MenuItem className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" />
    </div>
  );
}

export default function ComponentsOverlays() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex flex-col gap-[var(--space\/48,48px)] items-start p-[var(--space\/48,48px)] relative size-full" data-node-id="36:764" data-name="Components / Overlays">
      <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:765">
        Components / Overlays
      </p>
      <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:766" data-name="dialog-section">
        <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:2266" data-name="section-heading">
          <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:767">
            Dialog
          </p>
          <div className="content-stretch flex gap-[var(--space\/16,16px)] items-start overflow-clip pl-[var(--space\/24,24px)] relative shrink-0 w-full" data-node-id="36:2267" data-name="example-labels">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[560px]" data-node-id="36:2268" data-name="example-label">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:2269">
                560 px
              </p>
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[720px]" data-node-id="36:2270" data-name="example-label">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:2271">
                720 px
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:768" data-name="slide-over-panel-section">
        <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:2272" data-name="section-heading">
          <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:769">
            Slide-over panel
          </p>
          <div className="content-stretch flex gap-[var(--space\/48,48px)] items-start overflow-clip pl-[296px] relative shrink-0 w-full" data-node-id="36:2273" data-name="example-labels">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[440px]" data-node-id="36:2274" data-name="example-label">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:2275">
                440 px
              </p>
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[560px]" data-node-id="36:2276" data-name="example-label">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:2277">
                560 px
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:770" data-name="popover-and-dropdown-menu-section">
        <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:2278" data-name="section-heading">
          <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:771">
            Popover and dropdown menu
          </p>
          <div className="content-stretch flex gap-[var(--space\/32,32px)] items-start overflow-clip pl-[var(--space\/24,24px)] relative shrink-0 w-full" data-node-id="36:2279" data-name="example-labels">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[288px]" data-node-id="36:2280" data-name="example-label">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:2281">
                Popover
              </p>
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[288px]" data-node-id="36:2282" data-name="example-label">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:2283">
                Dropdown menu
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[var(--color\/scrim,#00000066)] content-stretch flex gap-[var(--space\/32,32px)] items-start overflow-clip p-[var(--space\/24,24px)] relative shrink-0 w-full" data-node-id="36:2123" data-name="menu-scrim">
          <Popover className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start p-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[288px]" />
          <DropdownMenu className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start p-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[288px]" />
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:772" data-name="tooltip-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:773">
          Tooltip
        </p>
        <div className="bg-[var(--color\/scrim,#00000066)] content-stretch flex gap-[var(--space\/24,24px)] items-center overflow-clip p-[var(--space\/24,24px)] relative shrink-0 w-full" data-node-id="36:2141" data-name="tooltip-scrim">
          <Tooltip className="bg-[var(--color\/ink,black)] border border-[var(--color\/ink,black)] border-solid content-stretch flex items-center max-w-[240px] px-[var(--space\/8,8px)] py-[var(--space\/4,4px)] relative rounded-[6px] shrink-0" />
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:774" data-name="toast-section">
        <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:2284" data-name="section-heading">
          <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:775">
            Toast
          </p>
          <div className="content-stretch flex gap-[var(--space\/24,24px)] items-start overflow-clip pl-[var(--space\/24,24px)] relative shrink-0 w-full" data-node-id="36:2285" data-name="example-labels">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[360px]" data-node-id="36:2286" data-name="example-label">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:2287">
                Success
              </p>
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[360px]" data-node-id="36:2288" data-name="example-label">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:2289">
                Error
              </p>
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[360px]" data-node-id="36:2290" data-name="example-label">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:2291">
                Info
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:776" data-name="banner-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:777">
          Banner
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
These styles are contained in the design: h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/232/media_0.png]