const assetPathPrefix = "../../assets";
const imgLucideChevronRight = `${assetPathPrefix}/bdc9f6a13746aa8b.svg`;

type BreadcrumbProps = {
  className?: string;
  item1?: string;
  item2?: string;
  item3?: string;
};

function Breadcrumb({ className, item1 = "Overview", item2 = "Planning", item3 = "TBD" }: BreadcrumbProps) {
  return (
    <div className={className || "content-stretch flex gap-[var(--space\\/8,8px)] h-[24px] items-center relative"} data-node-id="18:459" data-name="breadcrumb">
      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:460">
        {item1}
      </p>
      <div className="relative shrink-0 size-[16px]" data-node-id="18:461" data-name="lucide-chevron-right">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronRight} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:463">
        {item2}
      </p>
      <div className="relative shrink-0 size-[16px]" data-node-id="18:464" data-name="lucide-chevron-right">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronRight} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:466">
        {item3}
      </p>
    </div>
  );
}

type SidebarGroupLabelProps = {
  className?: string;
  label?: string;
};

function SidebarGroupLabel({ className, label = "TBD" }: SidebarGroupLabelProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--space\\/8,8px)] h-[56px] items-start pb-[var(--space\\/8,8px)] pt-[var(--space\\/32,32px)] relative w-[240px]"} data-node-id="18:454" data-name="sidebar-group-label">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="18:455">
        {label}
      </p>
    </div>
  );
}

export default function ComponentsNavigation() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex flex-col gap-[var(--space\/48,48px)] items-start p-[var(--space\/48,48px)] relative size-full" data-node-id="18:200" data-name="Components / Navigation">
      <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:201">
        Components / Navigation
      </p>
      <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="18:292" data-name="sidebar-item">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:293">
          Sidebar item
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-pre" data-node-id="18:294">{`Expanded · 240 × 40     /     Collapsed · 40 × 40`}</p>
        <div className="content-stretch flex gap-[var(--space\/48,48px)] items-start overflow-clip relative shrink-0" data-node-id="18:295" data-name="sidebar-states">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0" data-node-id="18:296" data-name="state-labels">
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-[248px]" data-node-id="18:297" data-name="default">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:298">
                Default
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-[248px]" data-node-id="18:299" data-name="hover">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:300">
                Hover
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-[248px]" data-node-id="18:301" data-name="selected">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:302">
                Selected
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-[248px]" data-node-id="18:303" data-name="with-alert-badge">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:304">
                With alert badge
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-[248px]" data-node-id="18:305" data-name="with-status-dot">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:306">
                With status dot · Not started
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-[248px]" data-node-id="18:307" data-name="with-status-dot">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:308">
                With status dot · In progress
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-[248px]" data-node-id="18:309" data-name="with-status-dot">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:310">
                With status dot · In review
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-[248px]" data-node-id="18:311" data-name="with-status-dot">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:312">
                With status dot · Blocked
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-[248px]" data-node-id="18:313" data-name="with-status-dot">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:314">
                With status dot · Completed
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="18:452" data-name="sidebar-group-label">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:453">
          Sidebar group label
        </p>
        <SidebarGroupLabel className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[56px] items-start pb-[var(--space\/8,8px)] pt-[var(--space\/32,32px)] relative shrink-0 w-[240px]" />
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:456">
          Uppercase · +0.04em tracking · 32px above / 8px below
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="18:457" data-name="breadcrumb">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:458">
          Breadcrumb
        </p>
        <Breadcrumb className="content-stretch flex gap-[var(--space\/8,8px)] h-[24px] items-center relative shrink-0" />
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="18:467" data-name="underline-tab">
        <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:468">
          Underline tab
        </p>
        <div className="content-stretch flex font-['Inter:Regular'] font-normal gap-[var(--space\/32,32px)] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="18:493" data-name="tab-variant-labels">
          <p className="relative shrink-0 w-[160px]" data-node-id="18:494">
            Default
          </p>
          <p className="relative shrink-0 w-[160px]" data-node-id="18:495">
            Default · count
          </p>
          <p className="relative shrink-0 w-[160px]" data-node-id="18:496">
            Selected
          </p>
          <p className="relative shrink-0 w-[160px]" data-node-id="18:497">
            Selected · count
          </p>
        </div>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="18:1133" data-name="phase-stepper-chips">
        <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)]" data-node-id="18:1134">
          Phase stepper chip
        </p>
        <p className="font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="18:1135">
          Overview + seven phases · 154 × 72 · 60% is editable example content
        </p>
        <p className="absolute font-['Inter:Regular'] font-normal leading-[20px] left-0 not-italic text-[14px] text-[color:var(--color\/secondary,#454545)] top-[84px]" data-node-id="18:1332">
          Default
        </p>
        <p className="absolute font-['Inter:Regular'] font-normal leading-[20px] left-0 not-italic text-[14px] text-[color:var(--color\/secondary,#454545)] top-[204px]" data-node-id="18:1333">
          Hover · section background
        </p>
        <p className="absolute font-['Inter:Regular'] font-normal leading-[20px] left-0 not-italic text-[14px] text-[color:var(--color\/secondary,#454545)] top-[324px]" data-node-id="18:1334">
          Selected · 2px success border
        </p>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="18:1335" data-name="menu-item">
        <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:1336">
          Menu item
        </p>
        <div className="content-stretch flex font-['Inter:Regular'] font-normal gap-[var(--space\/16,16px)] items-start leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="18:1337" data-name="menu-variant-labels">
          <p className="relative shrink-0 w-[240px]" data-node-id="18:1338">
            Default
          </p>
          <p className="relative shrink-0 w-[240px]" data-node-id="18:1339">
            Default · icon
          </p>
          <p className="relative shrink-0 w-[240px]" data-node-id="18:1340">
            Hover
          </p>
          <p className="relative shrink-0 w-[240px]" data-node-id="18:1341">
            Hover · icon
          </p>
        </div>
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
These styles are contained in the design: h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/225/media_0.png]