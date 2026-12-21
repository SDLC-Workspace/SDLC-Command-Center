const assetPathPrefix = "../../assets";
const imgLucideUser = `${assetPathPrefix}/63f0adaec6f83247.svg`;
const imgLucidePlus = `${assetPathPrefix}/48cdb57ac5186b1d.svg`;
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
const imgStatusDot = `${assetPathPrefix}/014e95f0a6d29944.svg`;
const imgLucideEllipsis = `${assetPathPrefix}/b327c875c4ad4fe0.svg`;
const imgStatusDot1 = `${assetPathPrefix}/b7a57133b466008e.svg`;
const imgLucideX = `${assetPathPrefix}/fd8a71f86f2a605c.svg`;
const imgLucideDown = `${assetPathPrefix}/238a9965c19f59ae.svg`;
const imgRadioControl = `${assetPathPrefix}/b7d086442cd7a429.svg`;

type RoleChipProps = {
  className?: string;
  role?: "Platform Admin" | "Project Manager" | "Developer" | "Tester/QA" | "Designer" | "Client Approver" | "Client Viewer";
};

function RoleChip({ className, role = "Platform Admin" }: RoleChipProps) {
  const isClientApprover = role === "Client Approver";
  const isClientViewer = role === "Client Viewer";
  const isDesigner = role === "Designer";
  const isDeveloper = role === "Developer";
  const isProjectManager = role === "Project Manager";
  const isTesterQa = role === "Tester/QA";
  return (
    <div className={className || "bg-[var(--color\\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/chip,999px)]"} id={isClientViewer ? "node-14_136" : isClientApprover ? "node-14_131" : isDesigner ? "node-14_126" : isTesterQa ? "node-14_121" : isDeveloper ? "node-14_116" : isProjectManager ? "node-14_111" : "node-14_106"}>
      <div className="relative shrink-0 size-[16px]" id={isClientViewer ? "node-14_137" : isClientApprover ? "node-14_132" : isDesigner ? "node-14_127" : isTesterQa ? "node-14_122" : isDeveloper ? "node-14_117" : isProjectManager ? "node-14_112" : "node-14_107"} data-name="lucide-user">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" id={isClientViewer ? "node-14_140" : isClientApprover ? "node-14_135" : isDesigner ? "node-14_130" : isTesterQa ? "node-14_125" : isDeveloper ? "node-14_120" : isProjectManager ? "node-14_115" : "node-14_110"}>
        {isClientViewer ? "Client Viewer" : isClientApprover ? "Client Approver" : isDesigner ? "Designer" : isTesterQa ? "Tester/QA" : isDeveloper ? "Developer" : isProjectManager ? "Project Manager" : "Platform Admin"}
      </p>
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

type UnderlineTabProps = {
  className?: string;
  count?: "Off";
  label?: string;
  state?: "Default" | "Selected";
};

function UnderlineTab({ className, count = "Off", label = "TBD", state = "Default" }: UnderlineTabProps) {
  const isSelectedAndOff = state === "Selected" && count === "Off";
  return (
    <div className={className || "content-stretch flex gap-[var(--space\\/8,8px)] h-[48px] items-center justify-center px-[12px] relative w-[160px]"} id={isSelectedAndOff ? "node-18_482" : "node-18_472"}>
      {state === "Default" && count === "Off" && (
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:473">
          {label}
        </p>
      )}
      {isSelectedAndOff && (
        <>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:483">
            {label}
          </p>
          <div className="absolute bg-[var(--color\/ink,black)] h-[2px] left-0 top-[46px] w-[160px]" data-node-id="18:484" data-name="selected-underline" />
        </>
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
  type?: "Primary";
};

function Button({ className, iconM = null, label = "Button", leadingIcon = false, size = "M", state = "Default", type = "Primary" }: ButtonProps) {
  return (
    <div className={className || "content-stretch flex h-[40px] items-center justify-center px-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/control,8px)] w-[160px]"} data-node-id="14:232">
      <div className="absolute bg-[var(--color\/ink,black)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="14:233" data-name="linked-button-base" />
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="14:235" data-name="button-content">
        {leadingIcon &&
          (iconM || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="14:236" data-name="leading-icon">
              <div className="relative shrink-0 size-[20px]" data-node-id="I14:236;14:204" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus} />
              </div>
            </div>
          ))}
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/page,white)] whitespace-nowrap" data-node-id="14:239">
          {label}
        </p>
      </div>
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

export default function S25InviteMember() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="167:3037" data-name="S25 Invite member">
      <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[240px]" data-node-id="167:3038" data-name="sidebar">
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-r border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip px-[var(--space\/24,24px)] py-[var(--space\/16,16px)] relative w-full" data-node-id="I167:3038;56:1286" data-name="Sidebar / Project / 240x900">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3038;56:1287" data-name="top-navigation">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3038;56:1288" data-name="brand">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/success-text,#3f6f55)] w-full" data-node-id="I167:3038;56:1289">
                SDLC Command Center
              </p>
              <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I167:3038;56:1290">
                PROJECT WORKSPACE
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[56px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I167:3038;56:1291" data-name="project-switcher">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I167:3038;56:1292" data-name="project-and-client">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I167:3038;56:1293">
                  Result Analysis Portal
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I167:3038;56:1294">
                  Westbridge Institute of Technology
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I167:3038;56:1295" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3038;56:1297" data-name="project-navigation">
              <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I167:3038;56:1298" data-name="project-dashboard">
                <div className="relative shrink-0 size-[20px]" data-node-id="I167:3038;56:1298;18:316" data-name="lucide-layout-dashboard">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLayoutDashboard} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1298;18:321">
                  Project dashboard
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I167:3038;56:1305" data-name="project-workspace">
                <div className="relative shrink-0 size-[20px]" data-node-id="I167:3038;56:1306" data-name="lucide-folder">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFolder} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1308">
                  Project workspace
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3038;56:1309" data-name="module-groups">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3038;56:1310" data-name="workspace">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I167:3038;56:1311" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I167:3038;56:1311;18:455">
                    WORKSPACE
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I167:3038;56:1313" data-name="dashboard">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1313;18:361">
                    Dashboard
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I167:3038;56:1313;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I167:3038;56:1321" data-name="data-browser">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1321;18:369">
                    Data browser
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I167:3038;56:1321;18:370" data-name="in-review-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I167:3038;56:1329" data-name="student-lookup">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1329;18:361">
                    Student lookup
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I167:3038;56:1329;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3038;56:1337" data-name="operations">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I167:3038;56:1338" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I167:3038;56:1338;18:455">
                    OPERATIONS
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I167:3038;56:1340" data-name="batch-fetch">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1340;18:343">
                    Batch fetch
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I167:3038;56:1340;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I167:3038;56:1350" data-name="exports">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1350;18:343">
                    Exports
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I167:3038;56:1350;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I167:3038;56:1360" data-name="master-data">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1360;18:361">
                    Master data
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I167:3038;56:1360;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I167:3038;56:1368" data-name="intelligence">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1368;18:343">
                    Intelligence
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I167:3038;56:1368;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I167:3038;56:1378" data-name="student-database">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1378;18:343">
                    Student database
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I167:3038;56:1378;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStatusDot} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3038;56:1388" data-name="administration">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I167:3038;56:1389" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I167:3038;56:1389;18:455">
                    ADMINISTRATION
                  </p>
                </div>
                <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I167:3038;56:1391" data-name="users">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1391;18:343">
                    Users
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I167:3038;56:1391;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I167:3038;56:1401" data-name="invitations">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1401;18:353">
                    Invitations
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I167:3038;56:1401;18:354" data-name="not-started-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotStartedStatusDot} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3038;56:1409" data-name="pinned-utilities">
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3038;56:1410" data-name="utility-links">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I167:3038;56:1411" data-name="document-library">
                <div className="relative shrink-0 size-[20px]" data-node-id="I167:3038;56:1412" data-name="lucide-files">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFiles} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1414">
                  Document library
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I167:3038;56:1415" data-name="settings">
                <div className="relative shrink-0 size-[20px]" data-node-id="I167:3038;56:1416" data-name="lucide-settings">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSettings} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3038;56:1418">
                  Settings
                </p>
              </div>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="I167:3038;56:1419" data-name="divider" />
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I167:3038;56:1420" data-name="user-block">
              <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="AM" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I167:3038;56:1423" data-name="user-name-and-role">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I167:3038;56:1424">
                  Aarav Mehta
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I167:3038;56:1425">
                  Platform Admin
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I167:3038;56:1426" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="167:3039" data-name="main">
        <div className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" data-node-id="167:3040" data-name="top-bar">
          <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/48,48px)] relative" data-node-id="I167:3040;66:1604" data-name="Top bar / 1200x72">
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[24px] items-center relative shrink-0" data-node-id="I167:3040;66:1605" data-name="breadcrumb">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I167:3040;66:1605;18:460">
                Result Analysis Portal
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="I167:3040;66:1605;18:461" data-name="lucide-chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronRight} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I167:3040;66:1605;18:463">
                Administration
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="I167:3040;66:1605;18:464" data-name="lucide-chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronRight} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I167:3040;66:1605;18:466">
                Members
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="I167:3040;66:1613" data-name="actions">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I167:3040;66:1614">
                Team view
              </p>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I167:3040;66:1615" data-name="search">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I167:3040;66:1616" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I167:3040;66:1616;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I167:3040;66:1622" data-name="lucide-search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I167:3040;66:1625" data-name="alerts">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I167:3040;66:1626" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I167:3040;66:1626;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I167:3040;66:1632" data-name="lucide-bell">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideBell} />
                </div>
                <div className="absolute bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center left-[22px] rounded-[var(--radius\/chip,999px)] size-[20px] top-0" data-node-id="I167:3040;66:1634" data-name="alerts-count">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I167:3040;66:1634;14:193">
                    5
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="I167:3040;66:1636" data-name="copilot">
                <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="I167:3040;66:1637" data-name="secondary-control">
                  <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I167:3040;66:1637;14:327" data-name="linked-button-base" />
                </div>
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="I167:3040;66:1643" data-name="copilot-content">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I167:3040;66:1644" data-name="lucide-sparkles">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I167:3040;66:1646">
                    Copilot
                  </p>
                  <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I167:3040;66:1649" data-name="notifications">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I167:3040;66:1650" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I167:3040;66:1650;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I167:3040;66:1656" data-name="lucide-inbox">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
                </div>
                <div className="absolute left-[28px] size-[8px] top-[6px]" data-node-id="I167:3040;66:1658" data-name="unread-notification">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnreadNotification} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip p-[var(--space\/48,48px)] relative w-full" data-node-id="167:3041" data-name="workspace-area">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip relative w-full" data-node-id="167:3042" data-name="Members workspace">
            <div className="content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full" data-node-id="167:3043" data-name="Page heading">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="167:3044" data-name="Title and description">
                <p className="font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)]" data-node-id="167:3045">
                  Members
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="167:3046">
                  Manage who can access Result Analysis Portal and its modules.
                </p>
              </div>
              <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" label="Invite member" leadingIcon />
            </div>
            <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="167:3048" data-name="Access tabs">
              <UnderlineTab className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center px-[12px] relative shrink-0 w-[108px]" label="Members" state="Selected" />
              <UnderlineTab className="content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center px-[12px] relative shrink-0 w-[120px]" label="Invitations" />
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="167:3051" data-name="Access table">
              <div className="bg-[var(--color\/section,#f7f7f7)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[44px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="167:3052" data-name="Table header">
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[220px]" data-node-id="167:3053" data-name="Name">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3054">
                    Name
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[249px]" data-node-id="167:3055" data-name="Email">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3056">
                    Email
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="167:3057" data-name="Role">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3058">
                    Role
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[211px]" data-node-id="167:3059" data-name="Module access">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3060">
                    Module access
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[150px]" data-node-id="167:3061" data-name="Status">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3062">
                    Status
                  </p>
                </div>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[72px]" data-node-id="167:3063" data-name="Actions">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3064">
                    Actions
                  </p>
                </div>
              </div>
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="167:3065" data-name="Aarav Mehta">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-[220px]" data-node-id="167:3066" data-name="Name">
                  <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="AM" />
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="167:3068">
                    Aarav Mehta
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[249px]" data-node-id="167:3069" data-name="Email">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3070">
                    aarav.mehta@example.com
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="167:3071" data-name="Role">
                  <RoleChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[211px]" data-node-id="167:3073" data-name="Module access">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3074">
                    All modules
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[150px]" data-node-id="167:3075" data-name="Status">
                  <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="167:3076" data-name="Active status">
                    <div className="relative shrink-0 size-[6px]" data-node-id="167:3077" data-name="Status dot">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusDot} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="167:3078">
                      Active
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[72px]" data-node-id="167:3079" data-name="Actions">
                  <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[32px]" data-node-id="167:3080" data-name="More actions for Aarav Mehta">
                    <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I167:3080;14:849" data-name="linked-button-base" />
                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="I167:3080;14:851" data-name="icon">
                      <div className="relative shrink-0 size-[20px]" data-node-id="I167:3080;14:851;36:1300" data-name="lucide-ellipsis">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideEllipsis} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="167:3081" data-name="Meera Iyer">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-[220px]" data-node-id="167:3082" data-name="Name">
                  <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="MI" />
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="167:3084">
                    Meera Iyer
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[249px]" data-node-id="167:3085" data-name="Email">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3086">
                    meera.iyer@example.com
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="167:3087" data-name="Role">
                  <RoleChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" role="Project Manager" />
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[211px]" data-node-id="167:3089" data-name="Module access">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3090">
                    All modules
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[150px]" data-node-id="167:3091" data-name="Status">
                  <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="167:3092" data-name="Active status">
                    <div className="relative shrink-0 size-[6px]" data-node-id="167:3093" data-name="Status dot">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusDot} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="167:3094">
                      Active
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[72px]" data-node-id="167:3095" data-name="Actions">
                  <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[32px]" data-node-id="167:3096" data-name="More actions for Meera Iyer">
                    <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I167:3096;14:849" data-name="linked-button-base" />
                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="I167:3096;14:851" data-name="icon">
                      <div className="relative shrink-0 size-[20px]" data-node-id="I167:3096;14:851;36:1300" data-name="lucide-ellipsis">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideEllipsis} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="167:3097" data-name="Rohan Das">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-[220px]" data-node-id="167:3098" data-name="Name">
                  <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="RD" />
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="167:3100">
                    Rohan Das
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[249px]" data-node-id="167:3101" data-name="Email">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3102">
                    rohan.das@example.com
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="167:3103" data-name="Role">
                  <RoleChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" role="Developer" />
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[211px]" data-node-id="167:3105" data-name="Module access">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3106">
                    All modules
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[150px]" data-node-id="167:3107" data-name="Status">
                  <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="167:3108" data-name="Active status">
                    <div className="relative shrink-0 size-[6px]" data-node-id="167:3109" data-name="Status dot">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusDot} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="167:3110">
                      Active
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[72px]" data-node-id="167:3111" data-name="Actions">
                  <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[32px]" data-node-id="167:3112" data-name="More actions for Rohan Das">
                    <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I167:3112;14:849" data-name="linked-button-base" />
                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="I167:3112;14:851" data-name="icon">
                      <div className="relative shrink-0 size-[20px]" data-node-id="I167:3112;14:851;36:1300" data-name="lucide-ellipsis">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideEllipsis} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="167:3113" data-name="Kavya Rao">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-[220px]" data-node-id="167:3114" data-name="Name">
                  <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="KR" />
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="167:3116">
                    Kavya Rao
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[249px]" data-node-id="167:3117" data-name="Email">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3118">
                    kavya.rao@example.com
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="167:3119" data-name="Role">
                  <RoleChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" role="Designer" />
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[211px]" data-node-id="167:3121" data-name="Module access">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3122">
                    All modules
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[150px]" data-node-id="167:3123" data-name="Status">
                  <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="167:3124" data-name="Active status">
                    <div className="relative shrink-0 size-[6px]" data-node-id="167:3125" data-name="Status dot">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusDot} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="167:3126">
                      Active
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[72px]" data-node-id="167:3127" data-name="Actions">
                  <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[32px]" data-node-id="167:3128" data-name="More actions for Kavya Rao">
                    <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I167:3128;14:849" data-name="linked-button-base" />
                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="I167:3128;14:851" data-name="icon">
                      <div className="relative shrink-0 size-[20px]" data-node-id="I167:3128;14:851;36:1300" data-name="lucide-ellipsis">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideEllipsis} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="167:3129" data-name="Sana Khan">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-[220px]" data-node-id="167:3130" data-name="Name">
                  <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="SK" />
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="167:3132">
                    Sana Khan
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[249px]" data-node-id="167:3133" data-name="Email">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3134">
                    sana.khan@example.com
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="167:3135" data-name="Role">
                  <RoleChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" role="Tester/QA" />
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[211px]" data-node-id="167:3137" data-name="Module access">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3138">
                    All modules
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[150px]" data-node-id="167:3139" data-name="Status">
                  <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="167:3140" data-name="Active status">
                    <div className="relative shrink-0 size-[6px]" data-node-id="167:3141" data-name="Status dot">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusDot} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="167:3142">
                      Active
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[72px]" data-node-id="167:3143" data-name="Actions">
                  <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[32px]" data-node-id="167:3144" data-name="More actions for Sana Khan">
                    <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I167:3144;14:849" data-name="linked-button-base" />
                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="I167:3144;14:851" data-name="icon">
                      <div className="relative shrink-0 size-[20px]" data-node-id="I167:3144;14:851;36:1300" data-name="lucide-ellipsis">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideEllipsis} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="167:3145" data-name="Prof. Anil Kulkarni">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-[220px]" data-node-id="167:3146" data-name="Name">
                  <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="AK" />
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="167:3148">
                    Prof. Anil Kulkarni
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[249px]" data-node-id="167:3149" data-name="Email">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3150">
                    anil.kulkarni@example.com
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="167:3151" data-name="Role">
                  <RoleChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" role="Client Approver" />
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[211px]" data-node-id="167:3153" data-name="Module access">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3154">
                    All modules
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[150px]" data-node-id="167:3155" data-name="Status">
                  <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="167:3156" data-name="Active status">
                    <div className="relative shrink-0 size-[6px]" data-node-id="167:3157" data-name="Status dot">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusDot} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="167:3158">
                      Active
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[72px]" data-node-id="167:3159" data-name="Actions">
                  <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[32px]" data-node-id="167:3160" data-name="More actions for Prof. Anil Kulkarni">
                    <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I167:3160;14:849" data-name="linked-button-base" />
                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="I167:3160;14:851" data-name="icon">
                      <div className="relative shrink-0 size-[20px]" data-node-id="I167:3160;14:851;36:1300" data-name="lucide-ellipsis">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideEllipsis} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex h-[56px] items-center overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="167:3161" data-name="Neha Joshi">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-[220px]" data-node-id="167:3162" data-name="Name">
                  <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="NJ" />
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="167:3164">
                    Neha Joshi
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[249px]" data-node-id="167:3165" data-name="Email">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="167:3166">
                    neha.joshi@example.com
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[170px]" data-node-id="167:3167" data-name="Role">
                  <RoleChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" role="Client Viewer" />
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[211px]" data-node-id="167:3169" data-name="Module access">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="167:3170">
                    Restricted: 2 modules
                  </p>
                </div>
                <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[150px]" data-node-id="167:3171" data-name="Status">
                  <div className="bg-[var(--color\/warning-tint,#fbf1e2)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="167:3172" data-name="Invited status">
                    <div className="relative shrink-0 size-[6px]" data-node-id="167:3173" data-name="Status dot">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStatusDot1} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/warning-text,#8f5a12)] whitespace-nowrap" data-node-id="167:3174">
                      Invited
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[72px]" data-node-id="167:3175" data-name="Actions">
                  <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[32px]" data-node-id="167:3176" data-name="More actions for Neha Joshi">
                    <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I167:3176;14:849" data-name="linked-button-base" />
                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="I167:3176;14:851" data-name="icon">
                      <div className="relative shrink-0 size-[20px]" data-node-id="I167:3176;14:851;36:1300" data-name="lucide-ellipsis">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideEllipsis} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="167:3177" data-name="footer">
            <p className="relative shrink-0" data-node-id="167:3178">
              SDLC Command Center
            </p>
            <p className="relative shrink-0" data-node-id="167:3179">
              Concept · Sample data
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--color\/scrim,#00000066)] content-stretch flex inset-0 items-center justify-center overflow-clip" data-node-id="167:3180" data-name="Modal overlay">
        <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start p-[var(--space\/32,32px)] relative rounded-[var(--radius\/dialog,16px)] shrink-0 w-[560px]" data-node-id="167:3181" data-name="Invite member dialog">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3181;36:1904" data-name="dialog-intro">
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I167:3181;36:1905" data-name="dialog-title-row">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Newsreader:SemiBold'] font-semibold leading-[40px] min-w-px relative text-[32px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3181;36:1906">
                Invite member
              </p>
              <div className="relative shrink-0 size-[20px]" data-node-id="I167:3181;36:1907" data-name="lucide-x">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideX} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I167:3181;36:1909">
              Invite someone to join Result Analysis Portal.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3181;36:1910" data-name="Form body">
            <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3181;36:1910;167:3230" data-name="Invitation form">
              <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-full" data-node-id="I167:3181;36:1910;167:3238" data-name="Email">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I167:3181;36:1910;167:3238;18:527">
                  Email
                </p>
                <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I167:3181;36:1910;167:3238;18:528" data-name="control">
                  <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I167:3181;36:1910;167:3238;18:529" data-name="linked-control">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I167:3181;36:1910;167:3238;18:529;5:109">
                      alex.morgan@example.com
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-full" data-node-id="I167:3181;36:1910;167:3248" data-name="Role">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I167:3181;36:1910;167:3248;18:688">
                  Role
                </p>
                <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I167:3181;36:1910;167:3248;18:689" data-name="control">
                  <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I167:3181;36:1910;167:3248;18:690" data-name="linked-control">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I167:3181;36:1910;167:3248;18:690;5:116">
                      Client Viewer
                    </p>
                    <div className="relative shrink-0 size-[20px]" data-node-id="I167:3181;36:1910;167:3248;18:690;5:117" data-name="lucide-down">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideDown} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3181;36:1910;167:3250" data-name="Module access">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I167:3181;36:1910;167:3252">
                  Module access
                </p>
                <div className="content-stretch flex gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0" data-node-id="I167:3181;36:1910;167:3254" data-name="Access options">
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I167:3181;36:1910;167:3256" data-name="All modules">
                    <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[20px]" data-node-id="I167:3181;36:1910;167:3263" data-name="All modules radio">
                      <div className="content-stretch flex h-[40px] items-center relative shrink-0 w-full" data-node-id="I167:3181;36:1910;167:3263;18:1504" data-name="control-lane">
                        <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border-input,#8a8a8a)] border-solid relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" data-node-id="I167:3181;36:1910;167:3263;18:1505" data-name="radio-control" />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I167:3181;36:1910;167:3265">
                      All modules
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I167:3181;36:1910;167:3267" data-name="Only some modules">
                    <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[20px]" data-node-id="I167:3181;36:1910;167:3275" data-name="Only some modules radio">
                      <div className="content-stretch flex h-[40px] items-center relative shrink-0 w-full" data-node-id="I167:3181;36:1910;167:3275;18:1564" data-name="control-lane">
                        <div className="relative shrink-0 size-[20px]" data-node-id="I167:3181;36:1910;167:3275;18:1565" data-name="radio-control">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRadioControl} />
                        </div>
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I167:3181;36:1910;167:3277">
                      Only some modules
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-full" data-node-id="I167:3181;36:1910;167:3287" data-name="Modules">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I167:3181;36:1910;167:3287;18:688">
                    Modules
                  </p>
                  <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I167:3181;36:1910;167:3287;18:689" data-name="control">
                    <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I167:3181;36:1910;167:3287;18:690" data-name="linked-control">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I167:3181;36:1910;167:3287;18:690;5:116">
                        2 modules selected
                      </p>
                      <div className="relative shrink-0 size-[20px]" data-node-id="I167:3181;36:1910;167:3287;18:690;5:117" data-name="lucide-down">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideDown} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex gap-[var(--space\/8,8px)] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="I167:3181;36:1910;167:3289" data-name="Selected modules">
                  <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/8,8px)] h-[28px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0" data-node-id="I167:3181;36:1910;167:3291" data-name="Data browser selected">
                    <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3181;36:1910;167:3293">
                      Data browser
                    </p>
                    <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I167:3181;36:1910;167:3295">
                      ×
                    </p>
                  </div>
                  <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/8,8px)] h-[28px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0" data-node-id="I167:3181;36:1910;167:3297" data-name="Student lookup selected">
                    <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)]" data-node-id="I167:3181;36:1910;167:3299">
                      Student lookup
                    </p>
                    <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I167:3181;36:1910;167:3301">
                      ×
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I167:3181;36:1925" data-name="dialog-footer">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I167:3181;36:1926">
              The invitation expires in 7 days.
            </p>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="I167:3181;36:1927" data-name="dialog-actions">
              <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/page,white)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center justify-center px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0" data-node-id="I167:3181;36:1928" data-name="button-cancel">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I167:3181;36:1928;5:97">
                  Cancel
                </p>
              </div>
              <div className="bg-[var(--color\/ink,black)] border-[length:var(--border\/width,1px)] border-[var(--color\/ink,black)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center justify-center px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0" data-node-id="I167:3181;36:1929" data-name="button-create-module">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/page,white)] whitespace-nowrap" data-node-id="I167:3181;36:1929;5:87">
                  Send invitation
                </p>
              </div>
            </div>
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
These styles are contained in the design: title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/324/media_0.png]