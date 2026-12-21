const assetPathPrefix = "../../assets";
const imgCustomHalfFilledCircle = `${assetPathPrefix}/0e74fc68d1954fe0.svg`;
const imgLucideLayoutDashboard = `${assetPathPrefix}/a43bfc2b1bebbe74.svg`;
const imgLucidePlus = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgRingTrack = `${assetPathPrefix}/ce683230b89f89d3.svg`;
const imgRingProgress = `${assetPathPrefix}/9c548cbb1bdac39f.svg`;
const imgLucideChevronRight = `${assetPathPrefix}/bdc9f6a13746aa8b.svg`;
const imgLucideSearch = `${assetPathPrefix}/5ea251b470346625.svg`;
const imgLucideBell = `${assetPathPrefix}/ffb7577c5bebf784.svg`;
const imgLucideSparkles = `${assetPathPrefix}/aad479bdd5d1e6b2.svg`;
const imgLucideInbox = `${assetPathPrefix}/4d182b765c9d21f7.svg`;
const imgUnreadNotification = `${assetPathPrefix}/549c4d2c589f98e7.svg`;
const imgLucideChevronDown = `${assetPathPrefix}/ab0537aa00a90c45.svg`;
const imgLucideLayoutDashboard1 = `${assetPathPrefix}/f27dee554a68a79b.svg`;
const imgLucideFolder = `${assetPathPrefix}/a2d459ff91582087.svg`;
const imgInProgressStatusDot = `${assetPathPrefix}/0c9d9f70aa756b9a.svg`;
const imgInReviewStatusDot = `${assetPathPrefix}/c6c2b7fe9068d650.svg`;
const imgCompletedStatusDot = `${assetPathPrefix}/92cea740f621f501.svg`;
const imgNotStartedStatusDot = `${assetPathPrefix}/5df666c92e197bb7.svg`;
const imgLucideFiles = `${assetPathPrefix}/2719f5da9a71ecc1.svg`;
const imgLucideSettings = `${assetPathPrefix}/4dd4668582b6ccb3.svg`;
const imgLucideEllipsis = `${assetPathPrefix}/b327c875c4ad4fe0.svg`;

type SkeletonBlockProps = {
  className?: string;
  type?: "Text line" | "Title line";
};

function SkeletonBlock({ className, type = "Text line" }: SkeletonBlockProps) {
  const isTitleLine = type === "Title line";
  return <div className={className || `${String.raw`bg-[var(--color\/hover,#f0f0f0)] relative rounded-[4px] `}${isTitleLine ? "h-[20px] w-[208px]" : "h-[12px] w-[184px]"}`} id={isTitleLine ? "node-39_1238" : "node-39_1237"} />;
}

type PhaseStepperChipProps = {
  className?: string;
  percentage?: string;
  phase?: "Overview" | "Planning";
  state?: "Default" | "Selected";
};

function PhaseStepperChip({ className, percentage = "60%", phase = "Planning", state = "Default" }: PhaseStepperChipProps) {
  const isDefaultAndPlanning = state === "Default" && phase === "Planning";
  const isSelectedAndOverview = state === "Selected" && phase === "Overview";
  return (
    <div className={className || `${String.raw`bg-[var(--color\/page,white)] border-solid content-stretch flex flex-col gap-[2px] h-[72px] items-start px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] w-[154px] `}${isSelectedAndOverview ? String.raw`border-2 border-[var(--color\/success,#5a8a6e)]` : String.raw`border border-[var(--color\/border,#e6e6e6)]`}`} id={isSelectedAndOverview ? "node-18_1266" : "node-18_1145"}>
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" id={isSelectedAndOverview ? "node-18_1267" : "node-18_1146"} data-name="status-and-phase-number">
        {isDefaultAndPlanning && (
          <>
            <div className="relative shrink-0 size-[16px]" data-node-id="18:1147" data-name="custom-half-filled-circle">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCustomHalfFilledCircle} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:1150">
              1
            </p>
          </>
        )}
        {isSelectedAndOverview && (
          <div className="relative shrink-0 size-[16px]" data-node-id="18:1268" data-name="lucide-layout-dashboard">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLayoutDashboard} />
          </div>
        )}
      </div>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" id={isSelectedAndOverview ? "node-18_1273" : "node-18_1151"}>
        {isSelectedAndOverview ? "Overview" : "Planning"}
      </p>
      {isDefaultAndPlanning && (
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:1152">
          {percentage}
        </p>
      )}
    </div>
  );
}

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

type StatusChipProps = {
  className?: string;
  status?: "In progress";
};

function StatusChip({ className, status = "In progress" }: StatusChipProps) {
  return (
    <div className={className || "bg-[var(--color\\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/chip,999px)]"} data-node-id="14:33">
      <div className="relative shrink-0 size-[16px]" data-node-id="14:34" data-name="custom-half-filled-circle">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCustomHalfFilledCircle} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:37">
        In progress
      </p>
    </div>
  );
}

type ProgressRingProps = {
  className?: string;
  size?: "56";
  value?: "60%";
};

function ProgressRing({ className, size = "56", value = "60%" }: ProgressRingProps) {
  return (
    <div className={className || "content-stretch flex gap-[var(--space\\/8,8px)] items-center justify-center relative size-[56px]"} data-node-id="18:266">
      <div className="absolute left-[3px] size-[50px] top-[3px]" data-node-id="18:267" data-name="ring-track">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRingTrack} />
      </div>
      <div className="absolute h-[50px] left-[13.31px] top-[3px] w-[39.695px]" data-node-id="18:1012" data-name="ring-progress">
        <div className="absolute inset-[-6%_-7.56%]">
          <img alt="" className="block max-w-none size-full" src={imgRingProgress} />
        </div>
      </div>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:269">
        60%
      </p>
    </div>
  );
}

type AvatarProps = {
  className?: string;
  initials?: string;
  size?: "24" | "32";
  state?: "Default";
};

function Avatar({ className, initials = "TB", size = "24", state = "Default" }: AvatarProps) {
  const isDefaultAnd32 = state === "Default" && size === "32";
  return (
    <div className={className || `${String.raw`bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] `}${isDefaultAnd32 ? "size-[32px]" : "size-[24px]"}`} id={isDefaultAnd32 ? "node-39_1349" : "node-39_1347"}>
      {state === "Default" && size === "24" && (
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1348">
          {initials}
        </p>
      )}
      {isDefaultAnd32 && (
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1350">
          {initials}
        </p>
      )}
    </div>
  );
}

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

type CountBadgeProps = {
  className?: string;
  count?: string;
  tone?: "Alert";
};

function CountBadge({ className, count = "1", tone = "Alert" }: CountBadgeProps) {
  return (
    <div className={className || "bg-[var(--color\\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\\/chip,999px)] size-[20px]"} data-node-id="14:192">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="14:193">
        {count}
      </p>
    </div>
  );
}

export default function S09ModuleOverviewLoading() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="90:4691" data-name="S09 Module overview / loading">
      <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[240px]" data-node-id="90:4692" data-name="sidebar">
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-r border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip px-[var(--space\/24,24px)] py-[var(--space\/16,16px)] relative w-full" data-node-id="I90:4692;56:1286" data-name="Sidebar / Project / 240x900">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I90:4692;56:1287" data-name="top-navigation">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I90:4692;56:1288" data-name="brand">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/success-text,#3f6f55)] w-full" data-node-id="I90:4692;56:1289">
                SDLC Command Center
              </p>
              <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I90:4692;56:1290">
                PROJECT WORKSPACE
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[56px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I90:4692;56:1291" data-name="project-switcher">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I90:4692;56:1292" data-name="project-and-client">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I90:4692;56:1293">
                  Result Analysis Portal
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I90:4692;56:1294">
                  Westbridge Institute of Technology
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I90:4692;56:1295" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I90:4692;56:1297" data-name="project-navigation">
              <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I90:4692;56:1298" data-name="project-dashboard">
                <div className="relative shrink-0 size-[20px]" data-node-id="I90:4692;56:1298;18:316" data-name="lucide-layout-dashboard">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLayoutDashboard1} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1298;18:321">
                  Project dashboard
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I90:4692;56:1305" data-name="project-workspace">
                <div className="relative shrink-0 size-[20px]" data-node-id="I90:4692;56:1306" data-name="lucide-folder">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFolder} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1308">
                  Project workspace
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I90:4692;56:1309" data-name="module-groups">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I90:4692;56:1310" data-name="workspace">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I90:4692;56:1311" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I90:4692;56:1311;18:455">
                    WORKSPACE
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I90:4692;56:1313" data-name="dashboard">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1313;18:361">
                    Dashboard
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I90:4692;56:1313;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I90:4692;56:1321" data-name="data-browser">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1321;18:369">
                    Data browser
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I90:4692;56:1321;18:370" data-name="in-review-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I90:4692;56:1329" data-name="student-lookup">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1329;18:361">
                    Student lookup
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I90:4692;56:1329;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I90:4692;56:1337" data-name="operations">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I90:4692;56:1338" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I90:4692;56:1338;18:455">
                    OPERATIONS
                  </p>
                </div>
                <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I90:4692;56:1340" data-name="batch-fetch">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1340;18:335">
                    Batch fetch
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I90:4692;56:1340;18:336" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I90:4692;56:1350" data-name="exports">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1350;18:343">
                    Exports
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I90:4692;56:1350;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I90:4692;56:1360" data-name="master-data">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1360;18:361">
                    Master data
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I90:4692;56:1360;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I90:4692;56:1368" data-name="intelligence">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1368;18:343">
                    Intelligence
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I90:4692;56:1368;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I90:4692;56:1378" data-name="student-database">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1378;18:343">
                    Student database
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I90:4692;56:1378;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStatusDot} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I90:4692;56:1388" data-name="administration">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I90:4692;56:1389" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I90:4692;56:1389;18:455">
                    ADMINISTRATION
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I90:4692;56:1391" data-name="users">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1391;18:343">
                    Users
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I90:4692;56:1391;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I90:4692;56:1401" data-name="invitations">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1401;18:353">
                    Invitations
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I90:4692;56:1401;18:354" data-name="not-started-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotStartedStatusDot} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I90:4692;56:1409" data-name="pinned-utilities">
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I90:4692;56:1410" data-name="utility-links">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I90:4692;56:1411" data-name="document-library">
                <div className="relative shrink-0 size-[20px]" data-node-id="I90:4692;56:1412" data-name="lucide-files">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFiles} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1414">
                  Document library
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I90:4692;56:1415" data-name="settings">
                <div className="relative shrink-0 size-[20px]" data-node-id="I90:4692;56:1416" data-name="lucide-settings">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSettings} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I90:4692;56:1418">
                  Settings
                </p>
              </div>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="I90:4692;56:1419" data-name="divider" />
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I90:4692;56:1420" data-name="user-block">
              <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="AM" size="32" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I90:4692;56:1423" data-name="user-name-and-role">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I90:4692;56:1424">
                  Aarav Mehta
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I90:4692;56:1425">
                  Platform Admin
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I90:4692;56:1426" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="90:4693" data-name="main">
        <TopBar className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" />
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip p-[var(--space\/48,48px)] relative w-full" data-node-id="90:4695" data-name="workspace-area">
          <div className="content-stretch flex gap-[var(--space\/24,24px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="90:4696" data-name="Module header">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/16,16px)] items-start min-w-px overflow-clip relative" data-node-id="90:4697" data-name="Module details">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="90:4698" data-name="Title and description">
                <p className="font-['Newsreader:SemiBold'] font-semibold leading-[48px] relative shrink-0 text-[40px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="90:4699">
                  Batch fetch
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[24px] min-w-full not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] w-[min-content]" data-node-id="90:4700">
                  Collects examination results for a batch and stores them for analysis.
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="90:4701" data-name="Module metadata">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="90:4702">
                  Operations
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="90:4703">
                  ·
                </p>
                <div className="content-stretch flex gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0" data-node-id="90:4704" data-name="Module owner">
                  <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[24px]" initials="RD" />
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="90:4706">
                    Rohan Das
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="90:4707">
                  ·
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="90:4708">
                  Planned end Dec 29
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="90:4709">
                  ·
                </p>
                <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex items-start overflow-clip px-[var(--space\/8,8px)] py-[var(--space\/4,4px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="90:4710" data-name="Iteration chip">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="90:4711">
                    Iteration 1
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--space\/24,24px)] items-center overflow-clip relative shrink-0" data-node-id="90:4712" data-name="Progress and actions">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="90:4713" data-name="Module progress">
                <ProgressRing className="content-stretch flex gap-[var(--space\/8,8px)] items-center justify-center relative shrink-0 size-[56px]" />
                <StatusChip className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="90:4716" data-name="Module actions">
                <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" label="Edit module" />
                <div className="relative shrink-0 size-[40px]" data-node-id="90:4718" data-name="More actions">
                  <div className="absolute flex items-center justify-center left-0 size-[40px] top-0" data-node-id="90:4719">
                    <div className="flex-none rotate-90">
                      <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] size-[40px]" data-name="More actions button">
                        <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I90:4719;14:738" data-name="linked-button-base" />
                        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="I90:4719;14:740" data-name="icon">
                          <div className="relative shrink-0 size-[20px]" data-node-id="I90:4719;14:740;36:1300" data-name="lucide-ellipsis">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideEllipsis} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="90:4720" data-name="Phase stepper">
            <PhaseStepperChip className="bg-[var(--color\/page,white)] border-2 border-[var(--color\/success,#5a8a6e)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" phase="Overview" state="Selected" />
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="90:4722" data-name="Planning">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I90:4722;18:1146" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I90:4722;18:1150">
                  Completed
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I90:4722;18:1151">
                Planning
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I90:4722;18:1152">
                100%
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="90:4723" data-name="Analysis">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I90:4723;18:1154" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I90:4723;18:1158">
                  Completed
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I90:4723;18:1159">
                Analysis
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I90:4723;18:1160">
                100%
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="90:4724" data-name="Design">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I90:4724;18:1162" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I90:4724;18:1166">
                  Completed
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I90:4724;18:1167">
                Design
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I90:4724;18:1168">
                100%
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="90:4725" data-name="Development">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I90:4725;18:1170" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I90:4725;18:1174">
                  In progress
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I90:4725;18:1175">
                Development
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I90:4725;18:1176">
                62%
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="90:4726" data-name="Testing">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I90:4726;18:1178" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I90:4726;18:1182">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I90:4726;18:1183">
                Testing
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I90:4726;18:1184">
                –
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="90:4727" data-name="Deployment">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I90:4727;18:1186" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I90:4727;18:1190">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I90:4727;18:1191">
                Deployment
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I90:4727;18:1192">
                –
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="90:4728" data-name="Maintenance">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I90:4728;18:1194" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I90:4728;18:1198">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I90:4728;18:1199">
                Maintenance
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I90:4728;18:1200">
                Not live
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="90:4729" data-name="Body">
            <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-[728px]" data-node-id="90:4730" data-name="Main column · 8 of 12">
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="90:4731" data-name="Needs attention">
                <div className="content-stretch flex items-center justify-between min-h-[32px] overflow-clip relative shrink-0 w-full" data-node-id="90:4732" data-name="Card heading">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="90:4733">
                    Needs attention
                  </p>
                </div>
                <div className="h-[122px] overflow-clip relative shrink-0 w-full" data-node-id="90:4734" data-name="Skeleton content">
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[8px] size-[16px] top-[12px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[24px] rounded-[4px] top-[14px] w-[346px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[612px] rounded-[10px] top-[10px] w-[66px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[8px] size-[16px] top-[53px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[24px] rounded-[4px] top-[55px] w-[272px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[612px] rounded-[10px] top-[51px] w-[66px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[8px] size-[16px] top-[94px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[24px] rounded-[4px] top-[96px] w-[182px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[612px] rounded-[10px] top-[92px] w-[66px]" type="Title line" />
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="90:4766" data-name="Phase progress">
                <div className="content-stretch flex items-center justify-between min-h-[32px] overflow-clip relative shrink-0 w-full" data-node-id="90:4767" data-name="Card heading">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="90:4768">
                    Phase progress
                  </p>
                </div>
                <div className="h-[286px] overflow-clip relative shrink-0 w-full" data-node-id="90:4769" data-name="Skeleton content">
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[8px] size-[16px] top-[12px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[24px] rounded-[4px] top-[14px] w-[64px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[140px] rounded-[10px] top-[10px] w-[78px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[8px] left-[253px] rounded-[4px] top-[16px] w-[164px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[425px] rounded-[4px] top-[14px] w-[30px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[542px] rounded-[4px] top-[14px] w-[136px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[8px] size-[16px] top-[53px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[24px] rounded-[4px] top-[55px] w-[60px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[140px] rounded-[10px] top-[51px] w-[78px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[8px] left-[253px] rounded-[4px] top-[57px] w-[164px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[425px] rounded-[4px] top-[55px] w-[30px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[542px] rounded-[4px] top-[55px] w-[136px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[8px] size-[16px] top-[94px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[24px] rounded-[4px] top-[96px] w-[52px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[140px] rounded-[10px] top-[92px] w-[78px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[8px] left-[253px] rounded-[4px] top-[98px] w-[164px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[425px] rounded-[4px] top-[96px] w-[30px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[542px] rounded-[4px] top-[96px] w-[136px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[8px] size-[16px] top-[135px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[24px] rounded-[4px] top-[137px] w-[88px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[140px] rounded-[10px] top-[133px] w-[78px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[8px] left-[253px] rounded-[4px] top-[139px] w-[164px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[425px] rounded-[4px] top-[137px] w-[30px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[542px] rounded-[4px] top-[137px] w-[136px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[8px] size-[16px] top-[176px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[24px] rounded-[4px] top-[178px] w-[51px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[140px] rounded-[10px] top-[174px] w-[78px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[8px] left-[253px] rounded-[4px] top-[180px] w-[164px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[425px] rounded-[4px] top-[178px] w-[30px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[542px] rounded-[4px] top-[178px] w-[136px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[8px] size-[16px] top-[217px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[24px] rounded-[4px] top-[219px] w-[78px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[140px] rounded-[10px] top-[215px] w-[78px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[8px] left-[253px] rounded-[4px] top-[221px] w-[164px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[425px] rounded-[4px] top-[219px] w-[30px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[542px] rounded-[4px] top-[219px] w-[136px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[8px] size-[16px] top-[258px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[24px] rounded-[4px] top-[260px] w-[89px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[140px] rounded-[10px] top-[256px] w-[78px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[8px] left-[253px] rounded-[4px] top-[262px] w-[164px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[425px] rounded-[4px] top-[260px] w-[30px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[542px] rounded-[4px] top-[260px] w-[136px]" />
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="90:4879" data-name="Pending activities">
                <div className="content-stretch flex items-center justify-between min-h-[32px] overflow-clip relative shrink-0 w-full" data-node-id="90:4880" data-name="Card heading">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="90:4881">
                    Pending activities
                  </p>
                </div>
                <div className="h-[204px] overflow-clip relative shrink-0 w-full" data-node-id="90:4883" data-name="Skeleton content">
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[14px] w-[212px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-[348px] rounded-[12px] size-[24px] top-[8px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[380px] rounded-[4px] top-[14px] w-[66px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[480px] rounded-[4px] top-[14px] w-[48px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[578px] rounded-[10px] top-[10px] w-[100px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[55px] w-[161px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-[348px] rounded-[12px] size-[24px] top-[49px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[380px] rounded-[4px] top-[55px] w-[66px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[480px] rounded-[4px] top-[55px] w-[48px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[578px] rounded-[10px] top-[51px] w-[100px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[96px] w-[198px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-[348px] rounded-[12px] size-[24px] top-[90px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[380px] rounded-[4px] top-[96px] w-[66px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[480px] rounded-[4px] top-[96px] w-[48px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[578px] rounded-[10px] top-[92px] w-[100px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[137px] w-[188px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-[348px] rounded-[12px] size-[24px] top-[131px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[380px] rounded-[4px] top-[137px] w-[66px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[480px] rounded-[4px] top-[137px] w-[48px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[578px] rounded-[10px] top-[133px] w-[100px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[178px] w-[135px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-[348px] rounded-[12px] size-[24px] top-[172px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[380px] rounded-[4px] top-[178px] w-[66px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[480px] rounded-[4px] top-[178px] w-[48px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[578px] rounded-[10px] top-[174px] w-[100px]" type="Title line" />
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="90:4940" data-name="Milestones and deadlines">
                <div className="content-stretch flex items-center justify-between min-h-[32px] overflow-clip relative shrink-0 w-full" data-node-id="90:4941" data-name="Card heading">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="90:4942">
                    Milestones and deadlines
                  </p>
                </div>
                <div className="h-[259px] overflow-clip relative shrink-0 w-full" data-node-id="90:4944" data-name="Skeleton content">
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[48px] left-0 rounded-[4px] top-[8px] w-[64px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[80px] rounded-[4px] top-[26px] w-[158px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[578px] rounded-[10px] top-[22px] w-[100px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[48px] left-0 rounded-[4px] top-[73px] w-[64px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[80px] rounded-[4px] top-[91px] w-[126px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[48px] left-0 rounded-[4px] top-[138px] w-[64px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[80px] rounded-[4px] top-[156px] w-[140px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[48px] left-0 rounded-[4px] top-[203px] w-[64px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[80px] rounded-[4px] top-[221px] w-[156px]" />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-w-px overflow-clip relative" data-node-id="90:4952" data-name="Right column · 4 of 12">
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="90:4953" data-name="Summary">
                <div className="content-stretch flex items-center min-h-[32px] overflow-clip relative shrink-0 w-full" data-node-id="90:4954" data-name="Card heading">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="90:4955">
                    Summary
                  </p>
                </div>
                <div className="h-[221px] overflow-clip relative shrink-0 w-full" data-node-id="90:4956" data-name="Skeleton content">
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[12px] w-[63px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[230px] rounded-[4px] top-[12px] w-[72px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[49px] w-[43px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[224px] rounded-[4px] top-[49px] w-[78px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[86px] w-[84px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[255px] rounded-[4px] top-[86px] w-[47px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[123px] w-[75px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[246px] rounded-[4px] top-[123px] w-[56px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[160px] w-[63px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[235px] rounded-[4px] top-[160px] w-[67px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[197px] w-[65px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[177px] rounded-[4px] top-[197px] w-[125px]" />
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="90:4980" data-name="Members">
                <div className="content-stretch flex items-center min-h-[32px] overflow-clip relative shrink-0 w-full" data-node-id="90:4981" data-name="Card heading">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="90:4982">
                    Members
                  </p>
                </div>
                <div className="h-[264px] overflow-clip relative shrink-0 w-full" data-node-id="90:4983" data-name="Skeleton content">
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[16px] size-[32px] top-[10px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[40px] rounded-[4px] top-[10px] w-[84px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[40px] rounded-[4px] top-[30px] w-[154px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[16px] size-[32px] top-[63px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[40px] rounded-[4px] top-[63px] w-[80px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[40px] rounded-[4px] top-[83px] w-[106px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[16px] size-[32px] top-[116px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[40px] rounded-[4px] top-[116px] w-[80px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[40px] rounded-[4px] top-[136px] w-[123px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[16px] size-[32px] top-[169px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[40px] rounded-[4px] top-[169px] w-[87px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[40px] rounded-[4px] top-[189px] w-[164px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[16px] size-[32px] top-[222px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[40px] rounded-[4px] top-[222px] w-[146px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[40px] rounded-[4px] top-[242px] w-[177px]" />
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="90:4998" data-name="Dependencies">
                <div className="content-stretch flex items-center min-h-[32px] overflow-clip relative shrink-0 w-full" data-node-id="90:4999" data-name="Card heading">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="90:5000">
                    Dependencies
                  </p>
                </div>
                <div className="h-[161px] overflow-clip relative shrink-0 w-full" data-node-id="90:5001" data-name="Skeleton content">
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[2px] w-[78px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[30px] w-[91px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[205px] rounded-[10px] top-[26px] w-[97px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[66px] w-[78px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[94px] w-[59px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[205px] rounded-[10px] top-[90px] w-[97px]" type="Title line" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-0 rounded-[4px] top-[135px] w-[134px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[205px] rounded-[10px] top-[131px] w-[97px]" type="Title line" />
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="90:5020" data-name="Documents">
                <div className="content-stretch flex items-center min-h-[32px] overflow-clip relative shrink-0 w-full" data-node-id="90:5021" data-name="Card heading">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="90:5022">
                    Documents
                  </p>
                </div>
                <div className="h-[238px] overflow-clip relative shrink-0 w-full" data-node-id="90:5023" data-name="Skeleton content">
                  <div className="absolute border border-[var(--color\/border,#e6e6e6)] border-solid h-[74px] left-0 rounded-[var(--radius\/card,12px)] top-0 w-[302px]" data-node-id="90:5412" data-name="Document card placeholder" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[14px] left-[16px] rounded-[4px] top-[18px] w-[139px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[16px] rounded-[4px] top-[44px] w-[85px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[113px] rounded-[10px] top-[40px] w-[65px]" type="Title line" />
                  <div className="absolute border border-[var(--color\/border,#e6e6e6)] border-solid h-[74px] left-0 rounded-[var(--radius\/card,12px)] top-[82px] w-[302px]" data-node-id="90:5416" data-name="Document card placeholder" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[14px] left-[16px] rounded-[4px] top-[100px] w-[131px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[16px] rounded-[4px] top-[126px] w-[85px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[113px] rounded-[10px] top-[122px] w-[65px]" type="Title line" />
                  <div className="absolute border border-[var(--color\/border,#e6e6e6)] border-solid h-[74px] left-0 rounded-[var(--radius\/card,12px)] top-[164px] w-[302px]" data-node-id="90:5420" data-name="Document card placeholder" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[14px] left-[16px] rounded-[4px] top-[182px] w-[83px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[16px] rounded-[4px] top-[208px] w-[40px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[20px] left-[66px] rounded-[10px] top-[204px] w-[65px]" type="Title line" />
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="90:5027" data-name="Recent activity">
                <div className="content-stretch flex items-center min-h-[32px] overflow-clip relative shrink-0 w-full" data-node-id="90:5028" data-name="Card heading">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="90:5029">
                    Recent activity
                  </p>
                </div>
                <div className="h-[364px] overflow-clip relative shrink-0 w-full" data-node-id="90:5030" data-name="Skeleton content">
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[12px] size-[24px] top-[12px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[15px] w-[217px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[34px] w-[118px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[55px] w-[76px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[12px] size-[24px] top-[89px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[92px] w-[232px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[111px] w-[54px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[132px] w-[76px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[12px] size-[24px] top-[166px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[169px] w-[201px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[189px] w-[76px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[12px] size-[24px] top-[223px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[226px] w-[220px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[245px] w-[113px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[266px] w-[65px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] left-0 rounded-[12px] size-[24px] top-[300px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[303px] w-[212px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[322px] w-[98px]" />
                  <SkeletonBlock className="absolute bg-[var(--color\/hover,#f0f0f0)] h-[12px] left-[32px] rounded-[4px] top-[343px] w-[65px]" />
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="90:5062" data-name="footer">
            <p className="relative shrink-0" data-node-id="90:5063">
              SDLC Command Center
            </p>
            <p className="relative shrink-0" data-node-id="90:5064">
              Concept · Sample data
            </p>
          </div>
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
These styles are contained in the design: title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), h2: Font(family: "Newsreader", style: SemiBold, size: 40, weight: 600, lineHeight: 48, letterSpacing: 0), ui-20: Font(family: "Inter", style: Medium, size: 20, weight: 500, lineHeight: 28, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/250/media_0.png]