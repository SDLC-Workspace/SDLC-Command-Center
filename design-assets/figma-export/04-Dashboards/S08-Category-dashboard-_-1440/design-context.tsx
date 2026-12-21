const assetPathPrefix = "../../assets";
const imgLucideCircle = `${assetPathPrefix}/366186ff2e3ddb61.svg`;
const imgLucideOctagon = `${assetPathPrefix}/f6ce53b51b6d7397.svg`;
const imgLucideClock = `${assetPathPrefix}/ae1f40515d21a80f.svg`;
const imgLucideCircle1 = `${assetPathPrefix}/d9954409ee1a2f54.svg`;
const imgLucideChevronDown = `${assetPathPrefix}/ab0537aa00a90c45.svg`;
const imgLucideLayoutDashboard = `${assetPathPrefix}/f27dee554a68a79b.svg`;
const imgLucideFolder = `${assetPathPrefix}/a2d459ff91582087.svg`;
const imgInProgressStatusDot = `${assetPathPrefix}/0c9d9f70aa756b9a.svg`;
const imgInReviewStatusDot = `${assetPathPrefix}/c6c2b7fe9068d650.svg`;
const imgCompletedStatusDot = `${assetPathPrefix}/92cea740f621f501.svg`;
const imgNotStartedStatusDot = `${assetPathPrefix}/5df666c92e197bb7.svg`;
const imgLucideFiles = `${assetPathPrefix}/2719f5da9a71ecc1.svg`;
const imgLucideSettings = `${assetPathPrefix}/4dd4668582b6ccb3.svg`;
const imgLucideChevronRight = `${assetPathPrefix}/bdc9f6a13746aa8b.svg`;
const imgLucideSearch = `${assetPathPrefix}/5ea251b470346625.svg`;
const imgLucideBell = `${assetPathPrefix}/ffb7577c5bebf784.svg`;
const imgLucideSparkles = `${assetPathPrefix}/aad479bdd5d1e6b2.svg`;
const imgLucideInbox = `${assetPathPrefix}/4d182b765c9d21f7.svg`;
const imgUnreadNotification = `${assetPathPrefix}/549c4d2c589f98e7.svg`;
const imgCustomHalfFilledCircle = `${assetPathPrefix}/0e74fc68d1954fe0.svg`;
const imgLucideHourglass = `${assetPathPrefix}/b65a777122f91401.svg`;

type StatusChipProps = {
  className?: string;
  status?: "Not started" | "Blocked" | "Delayed";
};

function StatusChip({ className, status = "Not started" }: StatusChipProps) {
  const isBlocked = status === "Blocked";
  const isDelayed = status === "Delayed";
  const isNotStarted = status === "Not started";
  return (
    <div className={className || `${String.raw`content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] `}${isDelayed ? String.raw`bg-[var(--color\/warning-tint,#fbf1e2)]` : isBlocked ? String.raw`bg-[var(--color\/danger-tint,#f8e7e8)]` : String.raw`bg-[var(--color\/neutral-tint,#ededed)]`}`} id={isDelayed ? "node-14_51" : isBlocked ? "node-14_42" : "node-14_29"}>
      {isNotStarted && (
        <>
          <div className="relative shrink-0 size-[16px]" data-node-id="14:30" data-name="lucide-circle">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCircle} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:32">
            Not started
          </p>
        </>
      )}
      {isBlocked && (
        <>
          <div className="relative shrink-0 size-[16px]" data-node-id="14:43" data-name="lucide-octagon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideOctagon} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="14:45">
            Blocked
          </p>
        </>
      )}
      {isDelayed && (
        <>
          <div className="relative shrink-0 size-[16px]" data-node-id="14:52" data-name="lucide-clock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideClock} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/warning-text,#8f5a12)] whitespace-nowrap" data-node-id="14:55">
            Delayed
          </p>
        </>
      )}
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

type StatusTbdProps = {
  className?: string;
  label?: string;
};

function StatusTbd({ className, label = "TBD" }: StatusTbdProps) {
  return (
    <div className={className || "bg-[var(--color\\/neutral-tint,#ededed)] border-[length:var(--border\\/width,1px)] border-[var(--color\\/neutral-tint,#ededed)] border-solid content-stretch flex gap-[var(--space\\/8,8px)] items-center p-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/chip,999px)]"} data-node-id="5:137" data-name="status-tbd">
      <div className="relative shrink-0 size-[20px]" data-node-id="5:138" data-name="lucide-circle">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCircle1} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="5:140">
        {label}
      </p>
    </div>
  );
}

type TableCellProps = {
  className?: string;
  text?: string;
  type?: "Text" | "Date";
};

function TableCell({ className, text = "TBD", type = "Text" }: TableCellProps) {
  const isDate = type === "Date";
  return (
    <div className={className || `${String.raw`bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative `}${isDate ? "w-[224px]" : "w-[336px]"}`} id={isDate ? "node-36_1322" : "node-36_1306"}>
      {type === "Text" && (
        <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="36:1307">
          {text}
        </p>
      )}
      {isDate && (
        <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/secondary,#454545)] text-ellipsis whitespace-nowrap" data-node-id="36:1323">
          {text}
        </p>
      )}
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

export default function S08CategoryDashboard() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="83:1532" data-name="S08 Category dashboard / 1440">
      <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[240px]" data-node-id="83:1533" data-name="sidebar">
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-r border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip px-[var(--space\/24,24px)] py-[var(--space\/16,16px)] relative w-full" data-node-id="I83:1533;56:1286" data-name="Sidebar / Project / 240x900">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I83:1533;56:1287" data-name="top-navigation">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I83:1533;56:1288" data-name="brand">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/success-text,#3f6f55)] w-full" data-node-id="I83:1533;56:1289">
                SDLC Command Center
              </p>
              <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I83:1533;56:1290">
                PROJECT WORKSPACE
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[56px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I83:1533;56:1291" data-name="project-switcher">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I83:1533;56:1292" data-name="project-and-client">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I83:1533;56:1293">
                  Result Analysis Portal
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I83:1533;56:1294">
                  Westbridge Institute of Technology
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I83:1533;56:1295" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I83:1533;56:1297" data-name="project-navigation">
              <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I83:1533;56:1298" data-name="project-dashboard">
                <div className="relative shrink-0 size-[20px]" data-node-id="I83:1533;56:1298;18:316" data-name="lucide-layout-dashboard">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLayoutDashboard} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1298;18:321">
                  Project dashboard
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I83:1533;56:1305" data-name="project-workspace">
                <div className="relative shrink-0 size-[20px]" data-node-id="I83:1533;56:1306" data-name="lucide-folder">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFolder} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1308">
                  Project workspace
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I83:1533;56:1309" data-name="module-groups">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I83:1533;56:1310" data-name="workspace">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I83:1533;56:1311" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I83:1533;56:1311;18:455">
                    WORKSPACE
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I83:1533;56:1313" data-name="dashboard">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1313;18:361">
                    Dashboard
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I83:1533;56:1313;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I83:1533;56:1321" data-name="data-browser">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1321;18:369">
                    Data browser
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I83:1533;56:1321;18:370" data-name="in-review-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I83:1533;56:1329" data-name="student-lookup">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1329;18:361">
                    Student lookup
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I83:1533;56:1329;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I83:1533;56:1337" data-name="operations">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I83:1533;56:1338" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] tracking-[4%] whitespace-nowrap" data-node-id="I83:1533;56:1338;18:455">
                    OPERATIONS
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I83:1533;56:1340" data-name="batch-fetch">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1340;18:343">
                    Batch fetch
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I83:1533;56:1340;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I83:1533;56:1350" data-name="exports">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1350;18:343">
                    Exports
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I83:1533;56:1350;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I83:1533;56:1360" data-name="master-data">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1360;18:361">
                    Master data
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I83:1533;56:1360;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I83:1533;56:1368" data-name="intelligence">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1368;18:343">
                    Intelligence
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I83:1533;56:1368;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I83:1533;56:1378" data-name="student-database">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1378;18:343">
                    Student database
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I83:1533;56:1378;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStatusDot} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I83:1533;56:1388" data-name="administration">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I83:1533;56:1389" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I83:1533;56:1389;18:455">
                    ADMINISTRATION
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I83:1533;56:1391" data-name="users">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1391;18:343">
                    Users
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I83:1533;56:1391;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I83:1533;56:1401" data-name="invitations">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1401;18:353">
                    Invitations
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I83:1533;56:1401;18:354" data-name="not-started-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotStartedStatusDot} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I83:1533;56:1409" data-name="pinned-utilities">
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I83:1533;56:1410" data-name="utility-links">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I83:1533;56:1411" data-name="document-library">
                <div className="relative shrink-0 size-[20px]" data-node-id="I83:1533;56:1412" data-name="lucide-files">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFiles} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1414">
                  Document library
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I83:1533;56:1415" data-name="settings">
                <div className="relative shrink-0 size-[20px]" data-node-id="I83:1533;56:1416" data-name="lucide-settings">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSettings} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I83:1533;56:1418">
                  Settings
                </p>
              </div>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="I83:1533;56:1419" data-name="divider" />
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I83:1533;56:1420" data-name="user-block">
              <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="AM" size="32" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I83:1533;56:1423" data-name="user-name-and-role">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I83:1533;56:1424">
                  Aarav Mehta
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I83:1533;56:1425">
                  Platform Admin
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I83:1533;56:1426" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="83:1534" data-name="main">
        <div className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" data-node-id="83:1535" data-name="top-bar">
          <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/48,48px)] relative" data-node-id="I83:1535;66:1604" data-name="Top bar / 1200x72">
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[24px] items-center relative shrink-0" data-node-id="I83:1535;66:1605" data-name="breadcrumb">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I83:1535;66:1605;18:460">
                Result Analysis Portal
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="I83:1535;66:1605;18:461" data-name="lucide-chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronRight} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I83:1535;66:1605;18:463">
                Operations
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="I83:1535;66:1613" data-name="actions">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I83:1535;66:1614">
                Team view
              </p>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I83:1535;66:1615" data-name="search">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I83:1535;66:1616" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I83:1535;66:1616;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I83:1535;66:1622" data-name="lucide-search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I83:1535;66:1625" data-name="alerts">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I83:1535;66:1626" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I83:1535;66:1626;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I83:1535;66:1632" data-name="lucide-bell">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideBell} />
                </div>
                <div className="absolute bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center left-[22px] rounded-[var(--radius\/chip,999px)] size-[20px] top-0" data-node-id="I83:1535;66:1634" data-name="alerts-count">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I83:1535;66:1634;14:193">
                    5
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="I83:1535;66:1636" data-name="copilot">
                <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="I83:1535;66:1637" data-name="secondary-control">
                  <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I83:1535;66:1637;14:327" data-name="linked-button-base" />
                </div>
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="I83:1535;66:1643" data-name="copilot-content">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I83:1535;66:1644" data-name="lucide-sparkles">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I83:1535;66:1646">
                    Copilot
                  </p>
                  <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I83:1535;66:1649" data-name="notifications">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I83:1535;66:1650" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I83:1535;66:1650;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I83:1535;66:1656" data-name="lucide-inbox">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
                </div>
                <div className="absolute left-[28px] size-[8px] top-[6px]" data-node-id="I83:1535;66:1658" data-name="unread-notification">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnreadNotification} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip p-[var(--space\/48,48px)] relative w-full" data-node-id="83:1536" data-name="workspace-area">
          <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="83:1691" data-name="Operations workspace">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="83:1692" data-name="Operations heading">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)]" data-node-id="83:1693">
                Operations
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="83:1694">
                5 modules · 1 blocked · 1 delayed
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="83:1695" data-name="Modules">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="83:1697">
                Modules
              </p>
              <div className="border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="83:1698" data-name="Operations modules table">
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="83:1699" data-name="Table headers">
                  <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[192px]" data-node-id="83:1700" data-name="Module heading">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I83:1700;36:1287">
                      Module
                    </p>
                  </div>
                  <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[136px]" data-node-id="83:1704" data-name="Status heading">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I83:1704;36:1287">
                      Status
                    </p>
                  </div>
                  <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[176px]" data-node-id="83:1708" data-name="Progress heading">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I83:1708;36:1287">
                      Progress
                    </p>
                  </div>
                  <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[152px]" data-node-id="83:1712" data-name="Phases heading">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I83:1712;36:1287">
                      Phases
                    </p>
                  </div>
                  <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[176px]" data-node-id="83:1716" data-name="Owner heading">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I83:1716;36:1287">
                      Owner
                    </p>
                  </div>
                  <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[144px]" data-node-id="83:1720" data-name="Next deadline heading">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I83:1720;36:1287">
                      Next deadline
                    </p>
                  </div>
                  <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[96px]" data-node-id="83:1724" data-name="Alerts heading">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I83:1724;36:1287">
                      Alerts
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="83:1728" data-name="Row divider" />
                <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="83:1729" data-name="Batch fetch">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[192px]" text="Batch fetch" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[136px]" data-node-id="83:1732" data-name="Module status">
                    <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I83:1732;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I83:1732;36:1309;14:34" data-name="custom-half-filled-circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCustomHalfFilledCircle} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I83:1732;36:1309;14:37">
                        In progress
                      </p>
                    </div>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[176px]" data-node-id="83:1741" data-name="Overall progress">
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-[20px] items-center justify-center min-w-px relative" data-node-id="I83:1741;36:1320" data-name="progress-bar">
                      <div className="flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1741;36:1320;18:237" style={{ backgroundImage: "linear-gradient(90deg, var(--color\\/success,rgb(90, 138, 110)) 0%, var(--color\\/success,rgb(90, 138, 110)) 60%, var(--color\\/border,rgb(230, 230, 230)) 60%, var(--color\\/border,rgb(230, 230, 230)) 100%)" }} data-name="track" />
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I83:1741;36:1320;18:238">
                        60%
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[152px]" data-node-id="83:1746" data-name="Phase status">
                    <div className="content-stretch flex gap-[2px] h-[8px] items-center relative shrink-0 w-[120px]" data-node-id="83:1747" data-name="Mini phase bar">
                      <div className="bg-[var(--color\/success,#5a8a6e)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1747;18:1126" data-name="Planning · Completed" />
                      <div className="bg-[var(--color\/success,#5a8a6e)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1747;18:1127" data-name="Analysis · Completed" />
                      <div className="bg-[var(--color\/success,#5a8a6e)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1747;18:1128" data-name="Design · Completed" />
                      <div className="bg-[var(--color\/ink,black)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1747;18:1129" data-name="Development · In progress" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1747;18:1130" data-name="Testing · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1747;18:1131" data-name="Deployment · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1747;18:1132" data-name="Maintenance · Not started" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[176px]" data-node-id="83:1755" data-name="Owner">
                    <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[24px]" initials="RD" />
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="83:1758">
                      Rohan Das
                    </p>
                  </div>
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[144px]" text="Dec 18" type="Date" />
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[96px]" data-node-id="83:1761" data-name="Alerts">
                    <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  </div>
                </div>
                <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="83:1764" data-name="Row divider" />
                <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="83:1765" data-name="Exports">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[192px]" text="Exports" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[136px]" data-node-id="83:1768" data-name="Module status">
                    <div className="bg-[var(--color\/warning-tint,#fbf1e2)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I83:1768;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I83:1768;36:1309;14:39" data-name="lucide-hourglass">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideHourglass} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/warning-text,#8f5a12)] whitespace-nowrap" data-node-id="I83:1768;36:1309;14:41">
                        In review
                      </p>
                    </div>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[176px]" data-node-id="83:1776" data-name="Overall progress">
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-[20px] items-center justify-center min-w-px relative" data-node-id="I83:1776;36:1320" data-name="progress-bar">
                      <div className="flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1776;36:1320;18:237" style={{ backgroundImage: "linear-gradient(90deg, var(--color\\/success,rgb(90, 138, 110)) 0%, var(--color\\/success,rgb(90, 138, 110)) 47%, var(--color\\/border,rgb(230, 230, 230)) 47%, var(--color\\/border,rgb(230, 230, 230)) 100%)" }} data-name="track" />
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I83:1776;36:1320;18:238">
                        47%
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[152px]" data-node-id="83:1781" data-name="Phase status">
                    <div className="content-stretch flex gap-[2px] h-[8px] items-center relative shrink-0 w-[120px]" data-node-id="83:1782" data-name="Mini phase bar">
                      <div className="bg-[var(--color\/success,#5a8a6e)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1782;18:1126" data-name="Planning · Completed" />
                      <div className="bg-[var(--color\/success,#5a8a6e)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1782;18:1127" data-name="Analysis · Completed" />
                      <div className="bg-[var(--color\/warning,#c9873b)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1782;18:1128" data-name="Design · In review" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1782;18:1129" data-name="Development · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1782;18:1130" data-name="Testing · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1782;18:1131" data-name="Deployment · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1782;18:1132" data-name="Maintenance · Not started" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[176px]" data-node-id="83:1790" data-name="Owner">
                    <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[24px]" initials="KR" />
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="83:1793">
                      Kavya Rao
                    </p>
                  </div>
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[144px]" text="Dec 15" type="Date" />
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[96px]" data-node-id="83:1796" data-name="Alerts">
                    <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  </div>
                </div>
                <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="83:1799" data-name="Row divider" />
                <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="83:1800" data-name="Master data">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[192px]" text="Master data" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[136px]" data-node-id="83:1803" data-name="Module status">
                    <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I83:1803;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I83:1803;36:1309;14:34" data-name="custom-half-filled-circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCustomHalfFilledCircle} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I83:1803;36:1309;14:37">
                        In progress
                      </p>
                    </div>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[176px]" data-node-id="83:1812" data-name="Overall progress">
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-[20px] items-center justify-center min-w-px relative" data-node-id="I83:1812;36:1320" data-name="progress-bar">
                      <div className="flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1812;36:1320;18:237" style={{ backgroundImage: "linear-gradient(90deg, var(--color\\/success,rgb(90, 138, 110)) 0%, var(--color\\/success,rgb(90, 138, 110)) 28%, var(--color\\/border,rgb(230, 230, 230)) 28%, var(--color\\/border,rgb(230, 230, 230)) 100%)" }} data-name="track" />
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I83:1812;36:1320;18:238">
                        28%
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[152px]" data-node-id="83:1817" data-name="Phase status">
                    <div className="content-stretch flex gap-[2px] h-[8px] items-center relative shrink-0 w-[120px]" data-node-id="83:1818" data-name="Mini phase bar">
                      <div className="bg-[var(--color\/success,#5a8a6e)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1818;18:1126" data-name="Planning · Completed" />
                      <div className="bg-[var(--color\/ink,black)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1818;18:1127" data-name="Analysis · In progress" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1818;18:1128" data-name="Design · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1818;18:1129" data-name="Development · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1818;18:1130" data-name="Testing · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1818;18:1131" data-name="Deployment · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1818;18:1132" data-name="Maintenance · Not started" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[176px]" data-node-id="83:1826" data-name="Owner">
                    <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[24px]" initials="MI" />
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="83:1829">
                      Meera Iyer
                    </p>
                  </div>
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[144px]" text="Dec 12" type="Date" />
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[96px]" data-node-id="83:1832" data-name="Alerts">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="83:1833">
                      –
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="83:1834" data-name="Row divider" />
                <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="83:1835" data-name="Intelligence">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[192px]" text="Intelligence" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[136px]" data-node-id="83:1838" data-name="Module status">
                    <div className="bg-[var(--color\/warning-tint,#fbf1e2)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I83:1838;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I83:1838;36:1309;14:52" data-name="lucide-clock">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideClock} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/warning-text,#8f5a12)] whitespace-nowrap" data-node-id="I83:1838;36:1309;14:55">
                        Delayed
                      </p>
                    </div>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[176px]" data-node-id="83:1847" data-name="Overall progress">
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-[20px] items-center justify-center min-w-px relative" data-node-id="I83:1847;36:1320" data-name="progress-bar">
                      <div className="flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1847;36:1320;18:237" style={{ backgroundImage: "linear-gradient(90deg, var(--color\\/success,rgb(90, 138, 110)) 0%, var(--color\\/success,rgb(90, 138, 110)) 22%, var(--color\\/border,rgb(230, 230, 230)) 22%, var(--color\\/border,rgb(230, 230, 230)) 100%)" }} data-name="track" />
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I83:1847;36:1320;18:238">
                        22%
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[152px]" data-node-id="83:1852" data-name="Phase status">
                    <div className="content-stretch flex gap-[2px] h-[8px] items-center relative shrink-0 w-[120px]" data-node-id="83:1853" data-name="Mini phase bar">
                      <div className="bg-[var(--color\/success,#5a8a6e)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1853;18:1126" data-name="Planning · Completed" />
                      <div className="bg-[var(--color\/ink,black)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1853;18:1127" data-name="Analysis · In progress" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1853;18:1128" data-name="Design · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1853;18:1129" data-name="Development · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1853;18:1130" data-name="Testing · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1853;18:1131" data-name="Deployment · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1853;18:1132" data-name="Maintenance · Not started" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[176px]" data-node-id="83:1861" data-name="Owner">
                    <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[24px]" initials="RD" />
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="83:1864">
                      Rohan Das
                    </p>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[144px]" data-node-id="83:1865" data-name="Next deadline">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/danger-text,#b03a40)] text-ellipsis whitespace-nowrap" data-node-id="I83:1865;36:1323">
                      Dec 2 · Overdue
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[96px]" data-node-id="83:1867" data-name="Alerts">
                    <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  </div>
                </div>
                <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="83:1870" data-name="Row divider" />
                <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="83:1871" data-name="Student database">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[192px]" text="Student database" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[136px]" data-node-id="83:1874" data-name="Module status">
                    <div className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I83:1874;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I83:1874;36:1309;14:43" data-name="lucide-octagon">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideOctagon} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I83:1874;36:1309;14:45">
                        Blocked
                      </p>
                    </div>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[176px]" data-node-id="83:1882" data-name="Overall progress">
                    <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-[20px] items-center justify-center min-w-px relative" data-node-id="I83:1882;36:1320" data-name="progress-bar">
                      <div className="flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1882;36:1320;18:237" style={{ backgroundImage: "linear-gradient(90deg, var(--color\\/success,rgb(90, 138, 110)) 0%, var(--color\\/success,rgb(90, 138, 110)) 56%, var(--color\\/border,rgb(230, 230, 230)) 56%, var(--color\\/border,rgb(230, 230, 230)) 100%)" }} data-name="track" />
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I83:1882;36:1320;18:238">
                        56%
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[152px]" data-node-id="83:1887" data-name="Phase status">
                    <div className="content-stretch flex gap-[2px] h-[8px] items-center relative shrink-0 w-[120px]" data-node-id="83:1888" data-name="Mini phase bar">
                      <div className="bg-[var(--color\/success,#5a8a6e)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1888;18:1126" data-name="Planning · Completed" />
                      <div className="bg-[var(--color\/success,#5a8a6e)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1888;18:1127" data-name="Analysis · Completed" />
                      <div className="bg-[var(--color\/success,#5a8a6e)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1888;18:1128" data-name="Design · Completed" />
                      <div className="bg-[var(--color\/danger,#c0444a)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1888;18:1129" data-name="Development · Blocked" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1888;18:1130" data-name="Testing · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1888;18:1131" data-name="Deployment · Not started" />
                      <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-[8px] min-w-px relative rounded-[var(--radius\/chip,999px)]" data-node-id="I83:1888;18:1132" data-name="Maintenance · Not started" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[176px]" data-node-id="83:1896" data-name="Owner">
                    <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[24px]" initials="RD" />
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="83:1899">
                      Rohan Das
                    </p>
                  </div>
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[144px]" text="Dec 20" type="Date" />
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-[96px]" data-node-id="83:1902" data-name="Alerts">
                    <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="83:1696" data-name="Operations follow-up">
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/16,16px)] items-start min-w-px overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] self-stretch" data-node-id="83:1905" data-name="Blocked and delayed">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="83:1906">
                  Blocked and delayed
                </p>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="83:1907" data-name="Modules needing attention">
                  <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center justify-between overflow-clip py-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="83:1908" data-name="Student database">
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[var(--space\/4,4px)] items-start leading-[20px] min-w-px not-italic overflow-clip relative text-[14px] whitespace-nowrap" data-node-id="83:1909" data-name="Module and explanation">
                      <p className="relative shrink-0 text-[color:var(--color\/ink,black)]" data-node-id="83:1910">
                        Student database
                      </p>
                      <p className="relative shrink-0 text-[color:var(--color\/secondary,#454545)]" data-node-id="83:1911">
                        Blocked for 5 days.
                      </p>
                    </div>
                    <StatusChip className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" status="Blocked" />
                  </div>
                  <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="83:1916" data-name="Row divider" />
                  <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center justify-between overflow-clip py-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="83:1917" data-name="Intelligence">
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[var(--space\/4,4px)] items-start leading-[20px] min-w-px not-italic overflow-clip relative text-[14px] whitespace-nowrap" data-node-id="83:1918" data-name="Module and explanation">
                      <p className="relative shrink-0 text-[color:var(--color\/ink,black)]" data-node-id="83:1919">
                        Intelligence
                      </p>
                      <p className="relative shrink-0 text-[color:var(--color\/secondary,#454545)]" data-node-id="83:1920">
                        6 days behind planned end date.
                      </p>
                    </div>
                    <StatusChip className="bg-[var(--color\/warning-tint,#fbf1e2)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" status="Delayed" />
                  </div>
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/16,16px)] items-start min-w-px overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] self-stretch" data-node-id="83:1926" data-name="Upcoming deadlines">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="83:1927">
                  Upcoming deadlines
                </p>
                <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="83:1928" data-name="Operations deadlines">
                  <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="83:1929" data-name="Analysis complete">
                    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[64px]" data-node-id="I83:1929;34:1357" data-name="deadline-date-block">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I83:1929;34:1358">
                        Dec 12
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px not-italic overflow-clip relative" data-node-id="I83:1929;34:1359" data-name="deadline-details">
                      <p className="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I83:1929;34:1360">
                        Analysis complete
                      </p>
                      <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I83:1929;34:1361">
                        Master data
                      </p>
                    </div>
                  </div>
                  <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="83:1935" data-name="Design re-approval">
                    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[64px]" data-node-id="I83:1935;34:1357" data-name="deadline-date-block">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I83:1935;34:1358">
                        Dec 15
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px not-italic overflow-clip relative" data-node-id="I83:1935;34:1359" data-name="deadline-details">
                      <p className="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I83:1935;34:1360">
                        Design re-approval
                      </p>
                      <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I83:1935;34:1361">
                        Exports
                      </p>
                    </div>
                  </div>
                  <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="83:1941" data-name="Development complete">
                    <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[64px]" data-node-id="I83:1941;34:1357" data-name="deadline-date-block">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I83:1941;34:1358">
                        Dec 18
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px not-italic overflow-clip relative" data-node-id="I83:1941;34:1359" data-name="deadline-details">
                      <p className="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I83:1941;34:1360">
                        Development complete
                      </p>
                      <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I83:1941;34:1361">
                        Batch fetch
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="83:1539" data-name="footer">
            <p className="relative shrink-0" data-node-id="83:1540">
              SDLC Command Center
            </p>
            <p className="relative shrink-0" data-node-id="83:1541">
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
These styles are contained in the design: title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), ui-20: Font(family: "Inter", style: Medium, size: 20, weight: 500, lineHeight: 28, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/241/media_0.png]