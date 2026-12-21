const assetPathPrefix = "../../assets";
const imgLucideChevronRight = `${assetPathPrefix}/bdc9f6a13746aa8b.svg`;
const imgLucideSearch = `${assetPathPrefix}/5ea251b470346625.svg`;
const imgLucideBell = `${assetPathPrefix}/ffb7577c5bebf784.svg`;
const imgLucideSparkles = `${assetPathPrefix}/aad479bdd5d1e6b2.svg`;
const imgLucideInbox = `${assetPathPrefix}/4d182b765c9d21f7.svg`;
const imgUnreadNotification = `${assetPathPrefix}/549c4d2c589f98e7.svg`;

function AiLabel({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--color\\/section,#f7f7f7)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[6px]"} data-node-id="14:200" data-name="ai-label">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:201">
        AI
      </p>
    </div>
  );
}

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

type TopBarProps = {
  className?: string;
  view?: "Team view" | "Client view" | "Home";
};

export default function TopBar({ className, view = "Team view" }: TopBarProps) {
  const isClientView = view === "Client view";
  const isHome = view === "Home";
  return (
    <div className={className || "content-stretch flex h-[72px] items-start relative w-[1200px]"} id={isHome ? "node-66_1703" : isClientView ? "node-66_1659" : "node-66_1603"}>
      {view === "Team view" && (
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/48,48px)] relative" data-node-id="66:1604" data-name="Top bar / 1200x72">
          <Breadcrumb className="content-stretch flex gap-[var(--space\/8,8px)] h-[24px] items-center relative shrink-0" item1="Result Analysis Portal" item2="Operations" item3="Batch fetch" />
          <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="66:1613" data-name="actions">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="66:1614">
              Team view
            </p>
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="66:1615" data-name="search">
              <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="66:1616" data-name="ghost-control">
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I66:1616;14:812" data-name="linked-button-base" />
              </div>
              <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="66:1622" data-name="lucide-search">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
              </div>
            </div>
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="66:1625" data-name="alerts">
              <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="66:1626" data-name="ghost-control">
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I66:1626;14:812" data-name="linked-button-base" />
              </div>
              <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="66:1632" data-name="lucide-bell">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideBell} />
              </div>
              <div className="absolute bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center left-[22px] rounded-[var(--radius\/chip,999px)] size-[20px] top-0" data-node-id="66:1634" data-name="alerts-count">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I66:1634;14:193">
                  5
                </p>
              </div>
            </div>
            <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="66:1636" data-name="copilot">
              <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="66:1637" data-name="secondary-control">
                <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I66:1637;14:327" data-name="linked-button-base" />
              </div>
              <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="66:1643" data-name="copilot-content">
                <div className="relative shrink-0 size-[20px]" data-node-id="66:1644" data-name="lucide-sparkles">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="66:1646">
                  Copilot
                </p>
                <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
              </div>
            </div>
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="66:1649" data-name="notifications">
              <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="66:1650" data-name="ghost-control">
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I66:1650;14:812" data-name="linked-button-base" />
              </div>
              <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="66:1656" data-name="lucide-inbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
              </div>
              <div className="absolute left-[28px] size-[8px] top-[6px]" data-node-id="66:1658" data-name="unread-notification">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnreadNotification} />
              </div>
            </div>
          </div>
        </div>
      )}
      {isClientView && (
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/48,48px)] relative" data-node-id="66:1660" data-name="Top bar / Client view">
          <Breadcrumb className="content-stretch flex gap-[var(--space\/8,8px)] h-[24px] items-center relative shrink-0" item1="Result Analysis Portal" item2="Operations" item3="Batch fetch" />
          <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="66:1669" data-name="actions">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="66:1670">
              Client view
            </p>
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="66:1671" data-name="search">
              <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="66:1672" data-name="ghost-control">
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I66:1672;14:812" data-name="linked-button-base" />
              </div>
              <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="66:1678" data-name="lucide-search">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
              </div>
            </div>
            <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="66:1681" data-name="copilot">
              <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="66:1682" data-name="secondary-control">
                <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I66:1682;14:327" data-name="linked-button-base" />
              </div>
              <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="66:1688" data-name="copilot-content">
                <div className="relative shrink-0 size-[20px]" data-node-id="66:1689" data-name="lucide-sparkles">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="66:1691">
                  Copilot
                </p>
                <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
              </div>
            </div>
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="66:1694" data-name="notifications">
              <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="66:1695" data-name="ghost-control">
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I66:1695;14:812" data-name="linked-button-base" />
              </div>
              <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="66:1701" data-name="lucide-inbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
              </div>
            </div>
          </div>
        </div>
      )}
      {isHome && (
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/48,48px)] relative" data-node-id="66:1704" data-name="Top bar / Home">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="66:1705">
            Home
          </p>
          <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="66:1706" data-name="actions">
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="66:1707" data-name="search">
              <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="66:1708" data-name="ghost-control">
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I66:1708;14:812" data-name="linked-button-base" />
              </div>
              <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="66:1714" data-name="lucide-search">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
              </div>
            </div>
            <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="66:1717" data-name="copilot">
              <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="66:1718" data-name="secondary-control">
                <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I66:1718;14:327" data-name="linked-button-base" />
              </div>
              <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="66:1724" data-name="copilot-content">
                <div className="relative shrink-0 size-[20px]" data-node-id="66:1725" data-name="lucide-sparkles">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="66:1727">
                  Copilot
                </p>
                <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
              </div>
            </div>
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="66:1730" data-name="notifications">
              <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="66:1731" data-name="ghost-control">
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I66:1731;14:812" data-name="linked-button-base" />
              </div>
              <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="66:1737" data-name="lucide-inbox">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
              </div>
            </div>
          </div>
        </div>
      )}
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
These styles are contained in the design: ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/111/media_0.png]