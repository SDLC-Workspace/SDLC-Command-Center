const assetPathPrefix = "../../assets";
const imgLucideChevronRight = `${assetPathPrefix}/bdc9f6a13746aa8b.svg`;
const imgLucideSearch = `${assetPathPrefix}/5ea251b470346625.svg`;
const imgLucideBell = `${assetPathPrefix}/ffb7577c5bebf784.svg`;
const imgLucideSparkles = `${assetPathPrefix}/aad479bdd5d1e6b2.svg`;
const imgLucideInbox = `${assetPathPrefix}/4d182b765c9d21f7.svg`;
const imgUnreadNotification = `${assetPathPrefix}/549c4d2c589f98e7.svg`;
const imgLucideLayoutDashboard = `${assetPathPrefix}/f27dee554a68a79b.svg`;
const imgLucideFolder = `${assetPathPrefix}/a2d459ff91582087.svg`;
const imgInProgressLiveStatus = `${assetPathPrefix}/ce5c3462a36cdc6f.svg`;
const imgInReviewStatus = `${assetPathPrefix}/ea2f8aec6c0c8e3e.svg`;
const imgBlockedStatus = `${assetPathPrefix}/87fed753bb9c900c.svg`;
const imgNotStartedStatus = `${assetPathPrefix}/3fd04570d0e5aa03.svg`;
const imgLucideFiles = `${assetPathPrefix}/2719f5da9a71ecc1.svg`;
const imgLucideSettings = `${assetPathPrefix}/4dd4668582b6ccb3.svg`;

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
  view?: "Team view";
};

function TopBar({ className, view = "Team view" }: TopBarProps) {
  return (
    <div className={className || "content-stretch flex h-[72px] items-start relative w-[1200px]"} data-node-id="66:1603">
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
    </div>
  );
}

type AvatarProps = {
  className?: string;
  initials?: string;
  size?: "32";
  state?: "Default";
};

function Avatar({ className, initials = "TB", size = "32", state = "Default" }: AvatarProps) {
  return (
    <div className={className || "bg-[var(--color\\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\\/chip,999px)] size-[32px]"} data-node-id="39:1349">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1350">
        {initials}
      </p>
    </div>
  );
}

export default function SShell() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="70:2182" data-name="S-shell / 1024">
      <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-r border-solid content-stretch flex flex-col h-full items-center justify-between pb-[var(--space\/16,16px)] relative shrink-0 w-[72px]" data-node-id="70:2347" data-name="Collapsed project sidebar">
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="70:2348" data-name="Project and module navigation">
          <div className="content-stretch flex flex-col h-[72px] items-center justify-center relative shrink-0 w-[40px]" data-node-id="70:2349" data-name="SDLC Command Center mark">
            <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="70:2350">
              S
            </p>
          </div>
          <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2351" data-name="Project dashboard">
            <div className="relative shrink-0 size-[20px]" data-node-id="70:2352" data-name="lucide-layout-dashboard">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLayoutDashboard} />
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2357" data-name="Project workspace">
            <div className="relative shrink-0 size-[20px]" data-node-id="70:2358" data-name="lucide-folder">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFolder} />
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="70:2360" data-name="WORKSPACE">
            <div className="content-stretch flex flex-col h-[9px] items-center justify-center relative shrink-0 w-[40px]" data-node-id="70:2361" data-name="WORKSPACE divider">
              <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-[32px]" data-node-id="70:2362" data-name="Divider line" />
            </div>
            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2363" data-name="Dashboard">
              <div className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-node-id="70:2364" data-name="Dashboard initial circle">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="70:2365">
                  D
                </p>
              </div>
              <div className="absolute left-[33px] size-[6px] top-[29px]" data-node-id="70:2366" data-name="In progress (live) status">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressLiveStatus} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2367" data-name="Data browser">
              <div className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-node-id="70:2368" data-name="Data browser initial circle">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="70:2369">
                  D
                </p>
              </div>
              <div className="absolute left-[33px] size-[6px] top-[29px]" data-node-id="70:2370" data-name="In review status">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatus} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2371" data-name="Student lookup">
              <div className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-node-id="70:2372" data-name="Student lookup initial circle">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="70:2373">
                  S
                </p>
              </div>
              <div className="absolute left-[33px] size-[6px] top-[29px]" data-node-id="70:2374" data-name="In progress status">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressLiveStatus} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="70:2375" data-name="OPERATIONS">
            <div className="content-stretch flex flex-col h-[9px] items-center justify-center relative shrink-0 w-[40px]" data-node-id="70:2376" data-name="OPERATIONS divider">
              <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-[32px]" data-node-id="70:2377" data-name="Divider line" />
            </div>
            <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex flex-col items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="70:2378" data-name="Batch fetch">
              <div className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-node-id="70:2379" data-name="Batch fetch initial circle">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="70:2380">
                  B
                </p>
              </div>
              <div className="absolute left-[33px] size-[6px] top-[29px]" data-node-id="70:2381" data-name="In progress status">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressLiveStatus} />
              </div>
              <div className="absolute bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center left-[29px] rounded-[var(--radius\/chip,999px)] size-[16px] top-0" data-node-id="70:2382" data-name="Alert count">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I70:2382;14:193">
                  1
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2384" data-name="Exports">
              <div className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-node-id="70:2385" data-name="Exports initial circle">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="70:2386">
                  E
                </p>
              </div>
              <div className="absolute left-[33px] size-[6px] top-[29px]" data-node-id="70:2387" data-name="In review status">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatus} />
              </div>
              <div className="absolute bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center left-[29px] rounded-[var(--radius\/chip,999px)] size-[16px] top-0" data-node-id="70:2388" data-name="Alert count">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I70:2388;14:193">
                  1
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2390" data-name="Master data">
              <div className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-node-id="70:2391" data-name="Master data initial circle">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="70:2392">
                  M
                </p>
              </div>
              <div className="absolute left-[33px] size-[6px] top-[29px]" data-node-id="70:2393" data-name="In progress status">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressLiveStatus} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2394" data-name="Intelligence">
              <div className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-node-id="70:2395" data-name="Intelligence initial circle">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="70:2396">
                  I
                </p>
              </div>
              <div className="absolute left-[33px] size-[6px] top-[29px]" data-node-id="70:2397" data-name="In progress status">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressLiveStatus} />
              </div>
              <div className="absolute bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center left-[29px] rounded-[var(--radius\/chip,999px)] size-[16px] top-0" data-node-id="70:2398" data-name="Alert count">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I70:2398;14:193">
                  1
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2400" data-name="Student database">
              <div className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-node-id="70:2401" data-name="Student database initial circle">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="70:2402">
                  S
                </p>
              </div>
              <div className="absolute left-[33px] size-[6px] top-[29px]" data-node-id="70:2403" data-name="Blocked status">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBlockedStatus} />
              </div>
              <div className="absolute bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center left-[29px] rounded-[var(--radius\/chip,999px)] size-[16px] top-0" data-node-id="70:2404" data-name="Alert count">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I70:2404;14:193">
                  1
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="70:2406" data-name="ADMINISTRATION">
            <div className="content-stretch flex flex-col h-[9px] items-center justify-center relative shrink-0 w-[40px]" data-node-id="70:2407" data-name="ADMINISTRATION divider">
              <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-[32px]" data-node-id="70:2408" data-name="Divider line" />
            </div>
            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2409" data-name="Users">
              <div className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-node-id="70:2410" data-name="Users initial circle">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="70:2411">
                  U
                </p>
              </div>
              <div className="absolute left-[33px] size-[6px] top-[29px]" data-node-id="70:2412" data-name="In progress status">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressLiveStatus} />
              </div>
              <div className="absolute bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center left-[29px] rounded-[var(--radius\/chip,999px)] size-[16px] top-0" data-node-id="70:2413" data-name="Alert count">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I70:2413;14:193">
                  1
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2415" data-name="Invitations">
              <div className="border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[24px]" data-node-id="70:2416" data-name="Invitations initial circle">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="70:2417">
                  I
                </p>
              </div>
              <div className="absolute left-[33px] size-[6px] top-[29px]" data-node-id="70:2418" data-name="Not started status">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotStartedStatus} />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="70:2419" data-name="Pinned utilities">
          <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2420" data-name="Document library">
            <div className="relative shrink-0 size-[20px]" data-node-id="70:2421" data-name="lucide-files">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFiles} />
            </div>
          </div>
          <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2423" data-name="Settings">
            <div className="relative shrink-0 size-[20px]" data-node-id="70:2424" data-name="lucide-settings">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSettings} />
            </div>
          </div>
          <div className="content-stretch flex flex-col h-[9px] items-center justify-center relative shrink-0 w-[40px]" data-node-id="70:2426" data-name="Account divider">
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-[32px]" data-node-id="70:2427" data-name="Divider line" />
          </div>
          <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[40px]" data-node-id="70:2428" data-name="Aarav Mehta · Platform Admin">
            <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="AM" />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="70:2184" data-name="main">
        <TopBar className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" />
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip p-[var(--space\/48,48px)] relative w-full" data-node-id="70:2186" data-name="workspace-area">
          <div className="border border-[var(--color\/border-input,#8a8a8a)] border-dashed content-stretch flex flex-[1_0_0] flex-col items-start min-h-px overflow-clip pl-[var(--space\/16,16px)] pt-[var(--space\/16,16px)] relative w-full" data-node-id="70:2187" data-name="workspace-guide">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="70:2188">
              Workspace
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="70:2189" data-name="footer">
            <p className="relative shrink-0" data-node-id="70:2190">
              SDLC Command Center
            </p>
            <p className="relative shrink-0" data-node-id="70:2191">
              Concept · Sample data
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--color\/ink,black)] border border-[var(--color\/ink,black)] border-solid content-stretch flex items-center left-[78px] max-w-[240px] px-[var(--space\/8,8px)] py-[var(--space\/4,4px)] rounded-[6px] top-[298px]" data-node-id="70:2431" data-name="Batch fetch tooltip example">
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] max-w-[224px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/page,white)] whitespace-nowrap" data-node-id="I70:2431;36:2143">
          Batch fetch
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
These styles are contained in the design: title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/220/media_0.png]