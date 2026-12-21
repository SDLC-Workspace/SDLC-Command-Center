const assetPathPrefix = "../../assets";
const imgLucideUser = `${assetPathPrefix}/63f0adaec6f83247.svg`;
const imgLucidePlus = `${assetPathPrefix}/48cdb57ac5186b1d.svg`;
const imgLucidePlus1 = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgLucidePlus2 = `${assetPathPrefix}/28bed23b91b9fa3b.svg`;
const imgLucideEyeOff = `${assetPathPrefix}/803420655186d768.svg`;
const imgCustomHalfFilledCircle = `${assetPathPrefix}/0e74fc68d1954fe0.svg`;
const imgLucideLayoutDashboard = `${assetPathPrefix}/a43bfc2b1bebbe74.svg`;
const imgLucideChevronDown = `${assetPathPrefix}/ab0537aa00a90c45.svg`;
const imgLucideLayoutDashboard1 = `${assetPathPrefix}/f27dee554a68a79b.svg`;
const imgLucideFolder = `${assetPathPrefix}/a2d459ff91582087.svg`;
const imgInProgressStatusDot = `${assetPathPrefix}/0c9d9f70aa756b9a.svg`;
const imgInReviewStatusDot = `${assetPathPrefix}/c6c2b7fe9068d650.svg`;
const imgCompletedStatusDot = `${assetPathPrefix}/4bb5536d46ae0e8c.svg`;
const imgCompletedStatusDot1 = `${assetPathPrefix}/92cea740f621f501.svg`;
const imgNotStartedStatusDot = `${assetPathPrefix}/5df666c92e197bb7.svg`;
const imgLucideFiles = `${assetPathPrefix}/2719f5da9a71ecc1.svg`;
const imgLucideSettings = `${assetPathPrefix}/4dd4668582b6ccb3.svg`;
const imgLucideChevronRight = `${assetPathPrefix}/bdc9f6a13746aa8b.svg`;
const imgLucideSearch = `${assetPathPrefix}/5ea251b470346625.svg`;
const imgLucideBell = `${assetPathPrefix}/ffb7577c5bebf784.svg`;
const imgLucideSparkles = `${assetPathPrefix}/aad479bdd5d1e6b2.svg`;
const imgLucideInbox = `${assetPathPrefix}/4d182b765c9d21f7.svg`;
const imgUnreadNotification = `${assetPathPrefix}/549c4d2c589f98e7.svg`;
const imgRingTrack = `${assetPathPrefix}/ce683230b89f89d3.svg`;
const img28ProgressArc = `${assetPathPrefix}/73f95b8663209623.svg`;
const imgLucideEye = `${assetPathPrefix}/7628f5910ad7f064.svg`;

type RoleChipProps = {
  className?: string;
  role?: "Project Manager" | "Developer";
};

function RoleChip({ className, role = "Project Manager" }: RoleChipProps) {
  const isDeveloper = role === "Developer";
  return (
    <div className={className || "bg-[var(--color\\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/chip,999px)]"} id={isDeveloper ? "node-14_116" : "node-14_111"}>
      <div className="relative shrink-0 size-[16px]" id={isDeveloper ? "node-14_117" : "node-14_112"} data-name="lucide-user">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" id={isDeveloper ? "node-14_120" : "node-14_115"}>
        {isDeveloper ? "Developer" : "Project Manager"}
      </p>
    </div>
  );
}

type ButtonProps = {
  className?: string;
  iconM?: React.ReactNode | null;
  iconS?: React.ReactNode | null;
  label?: string;
  leadingIcon?: boolean;
  size?: "M" | "S";
  state?: "Default" | "Hover";
  type?: "Primary" | "Ghost";
};

function Button({ className, iconM = null, iconS = null, label = "Button", leadingIcon = false, size = "M", state = "Default", type = "Primary" }: ButtonProps) {
  const isGhostAndMAndHover = type === "Ghost" && size === "M" && state === "Hover";
  const isGhostAndSAndDefault = type === "Ghost" && size === "S" && state === "Default";
  const isPrimaryAndMAndDefault = type === "Primary" && size === "M" && state === "Default";
  return (
    <div className={className || `${String.raw`content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] w-[160px] `}${isGhostAndSAndDefault ? "h-[32px] px-[12px]" : String.raw`h-[40px] px-[var(--space\/16,16px)]`}`} id={isGhostAndSAndDefault ? "node-14_467" : isGhostAndMAndHover ? "node-14_428" : "node-14_232"}>
      <div className={`${String.raw`absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)] `}${isGhostAndSAndDefault ? "" : isGhostAndMAndHover ? String.raw`bg-[var(--color\/hover,#f0f0f0)]` : String.raw`bg-[var(--color\/ink,black)]`}`} id={isGhostAndSAndDefault ? "node-14_468" : isGhostAndMAndHover ? "node-14_429" : "node-14_233"} data-name="linked-button-base" />
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" id={isGhostAndSAndDefault ? "node-14_470" : isGhostAndMAndHover ? "node-14_431" : "node-14_235"} data-name="button-content">
        {isPrimaryAndMAndDefault &&
          leadingIcon &&
          (iconM || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="14:236" data-name="leading-icon">
              <div className="relative shrink-0 size-[20px]" data-node-id="I14:236;14:204" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus} />
              </div>
            </div>
          ))}
        {isPrimaryAndMAndDefault && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/page,white)] whitespace-nowrap" data-node-id="14:239">
            {label}
          </p>
        )}
        {isGhostAndMAndHover &&
          leadingIcon &&
          (iconM || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="14:432" data-name="leading-icon">
              <div className="relative shrink-0 size-[20px]" data-node-id="I14:432;14:204" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus1} />
              </div>
            </div>
          ))}
        {isGhostAndMAndHover && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:435">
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

type VisibilityChipProps = {
  className?: string;
  visibility?: "Internal";
};

function VisibilityChip({ className, visibility = "Internal" }: VisibilityChipProps) {
  return (
    <div className={className || "bg-[var(--color\\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/chip,999px)]"} data-node-id="14:91">
      <div className="relative shrink-0 size-[16px]" data-node-id="14:92" data-name="lucide-eye-off">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideEyeOff} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:97">
        Internal
      </p>
    </div>
  );
}

type UnderlineTabProps = {
  className?: string;
  count?: "Off";
  label?: string;
  state?: "Default";
};

function UnderlineTab({ className, count = "Off", label = "TBD", state = "Default" }: UnderlineTabProps) {
  return (
    <div className={className || "content-stretch flex gap-[var(--space\\/8,8px)] h-[48px] items-center justify-center px-[12px] relative w-[160px]"} data-node-id="18:472">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="18:473">
        {label}
      </p>
    </div>
  );
}

type S10ApprovalBannerProps = {
  className?: string;
  approval?: "None";
};

function S10ApprovalBanner({ className, approval = "None" }: S10ApprovalBannerProps) {
  return <div className={className || "h-px relative w-[1104px]"} data-node-id="96:3578" />;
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

type ProgressBarProps = {
  className?: string;
  presentation?: "Bar only";
  value?: "0%";
};

function ProgressBar({ className, presentation = "Bar only", value = "0%" }: ProgressBarProps) {
  return (
    <div className={className || "content-stretch flex gap-[var(--space\\/8,8px)] h-[20px] items-center justify-center relative w-[210px]"} data-node-id="18:228">
      <div className="bg-[var(--color\/border,#e6e6e6)] h-[8px] relative rounded-[var(--radius\/chip,999px)] shrink-0 w-[210px]" data-node-id="18:229" data-name="track" />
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

type PhaseStepperChipProps = {
  className?: string;
  phase?: "Overview";
  state?: "Default";
};

function PhaseStepperChip({ className, phase = "Overview", state = "Default" }: PhaseStepperChipProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[2px] h-[72px] items-start px-[12px] py-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/card,12px)] w-[154px]"} data-node-id="18:1136">
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="18:1137" data-name="status-and-phase-number">
        <div className="relative shrink-0 size-[16px]" data-node-id="18:1138" data-name="lucide-layout-dashboard">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLayoutDashboard} />
        </div>
      </div>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="18:1143">
        Overview
      </p>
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

export default function S10AnalysisDiscussionMentionListOpen() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="136:5743" data-name="S10 Analysis / Discussion / mention list open">
      <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[240px]" data-node-id="136:5744" data-name="sidebar">
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-r border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip px-[var(--space\/24,24px)] py-[var(--space\/16,16px)] relative w-full" data-node-id="I136:5744;56:1286" data-name="Sidebar / Project / 240x900">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I136:5744;56:1287" data-name="top-navigation">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I136:5744;56:1288" data-name="brand">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/success-text,#3f6f55)] w-full" data-node-id="I136:5744;56:1289">
                SDLC Command Center
              </p>
              <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I136:5744;56:1290">
                PROJECT WORKSPACE
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[56px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I136:5744;56:1291" data-name="project-switcher">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I136:5744;56:1292" data-name="project-and-client">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I136:5744;56:1293">
                  Result Analysis Portal
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I136:5744;56:1294">
                  Westbridge Institute of Technology
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I136:5744;56:1295" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I136:5744;56:1297" data-name="project-navigation">
              <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I136:5744;56:1298" data-name="project-dashboard">
                <div className="relative shrink-0 size-[20px]" data-node-id="I136:5744;56:1298;18:316" data-name="lucide-layout-dashboard">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLayoutDashboard1} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1298;18:321">
                  Project dashboard
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I136:5744;56:1305" data-name="project-workspace">
                <div className="relative shrink-0 size-[20px]" data-node-id="I136:5744;56:1306" data-name="lucide-folder">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFolder} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1308">
                  Project workspace
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I136:5744;56:1309" data-name="module-groups">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I136:5744;56:1310" data-name="workspace">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I136:5744;56:1311" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I136:5744;56:1311;18:455">
                    WORKSPACE
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I136:5744;56:1313" data-name="dashboard">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1313;18:361">
                    Dashboard
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I136:5744;56:1313;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I136:5744;56:1321" data-name="data-browser">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1321;18:369">
                    Data browser
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I136:5744;56:1321;18:370" data-name="in-review-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I136:5744;56:1329" data-name="student-lookup">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1329;18:361">
                    Student lookup
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I136:5744;56:1329;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I136:5744;56:1337" data-name="operations">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I136:5744;56:1338" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I136:5744;56:1338;18:455">
                    OPERATIONS
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I136:5744;56:1340" data-name="batch-fetch">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1340;18:343">
                    Batch fetch
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I136:5744;56:1340;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I136:5744;56:1350" data-name="exports">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1350;18:343">
                    Exports
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I136:5744;56:1350;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I136:5744;56:1360" data-name="master-data">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1360;18:335">
                    Master data
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I136:5744;56:1360;18:336" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I136:5744;56:1368" data-name="intelligence">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1368;18:343">
                    Intelligence
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I136:5744;56:1368;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I136:5744;56:1378" data-name="student-database">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1378;18:343">
                    Student database
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I136:5744;56:1378;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStatusDot1} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I136:5744;56:1388" data-name="administration">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I136:5744;56:1389" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I136:5744;56:1389;18:455">
                    ADMINISTRATION
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I136:5744;56:1391" data-name="users">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1391;18:343">
                    Users
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I136:5744;56:1391;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I136:5744;56:1401" data-name="invitations">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1401;18:353">
                    Invitations
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I136:5744;56:1401;18:354" data-name="not-started-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotStartedStatusDot} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I136:5744;56:1409" data-name="pinned-utilities">
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I136:5744;56:1410" data-name="utility-links">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I136:5744;56:1411" data-name="document-library">
                <div className="relative shrink-0 size-[20px]" data-node-id="I136:5744;56:1412" data-name="lucide-files">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFiles} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1414">
                  Document library
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I136:5744;56:1415" data-name="settings">
                <div className="relative shrink-0 size-[20px]" data-node-id="I136:5744;56:1416" data-name="lucide-settings">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSettings} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5744;56:1418">
                  Settings
                </p>
              </div>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="I136:5744;56:1419" data-name="divider" />
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5744;56:1420" data-name="user-block">
              <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="AM" size="32" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I136:5744;56:1423" data-name="user-name-and-role">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I136:5744;56:1424">
                  Aarav Mehta
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I136:5744;56:1425">
                  Platform Admin
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I136:5744;56:1426" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="136:5745" data-name="main">
        <div className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" data-node-id="136:5746" data-name="top-bar">
          <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/48,48px)] relative" data-node-id="I136:5746;66:1604" data-name="Top bar / 1200x72">
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[24px] items-center relative shrink-0" data-node-id="I136:5746;66:1605" data-name="breadcrumb">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5746;66:1605;18:460">
                Result Analysis Portal
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="I136:5746;66:1605;18:461" data-name="lucide-chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronRight} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5746;66:1605;18:463">
                Operations
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="I136:5746;66:1605;18:464" data-name="lucide-chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronRight} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5746;66:1605;18:466">
                Master data
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="I136:5746;66:1613" data-name="actions">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5746;66:1614">
                Team view
              </p>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I136:5746;66:1615" data-name="search">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I136:5746;66:1616" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I136:5746;66:1616;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I136:5746;66:1622" data-name="lucide-search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I136:5746;66:1625" data-name="alerts">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I136:5746;66:1626" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I136:5746;66:1626;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I136:5746;66:1632" data-name="lucide-bell">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideBell} />
                </div>
                <div className="absolute bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center left-[22px] rounded-[var(--radius\/chip,999px)] size-[20px] top-0" data-node-id="I136:5746;66:1634" data-name="alerts-count">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I136:5746;66:1634;14:193">
                    5
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="I136:5746;66:1636" data-name="copilot">
                <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="I136:5746;66:1637" data-name="secondary-control">
                  <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I136:5746;66:1637;14:327" data-name="linked-button-base" />
                </div>
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="I136:5746;66:1643" data-name="copilot-content">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I136:5746;66:1644" data-name="lucide-sparkles">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5746;66:1646">
                    Copilot
                  </p>
                  <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I136:5746;66:1649" data-name="notifications">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I136:5746;66:1650" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I136:5746;66:1650;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I136:5746;66:1656" data-name="lucide-inbox">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
                </div>
                <div className="absolute left-[28px] size-[8px] top-[6px]" data-node-id="I136:5746;66:1658" data-name="unread-notification">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnreadNotification} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip p-[var(--space\/48,48px)] relative w-full" data-node-id="136:5747" data-name="workspace-area">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="136:5748" data-name="Compact module header">
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="136:5749" data-name="Module title and status">
              <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="136:5750">
                Master data
              </p>
              <StatusChip className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
            </div>
            <div className="relative shrink-0 size-[56px]" data-node-id="136:5752" data-name="Overall progress · 28%">
              <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center justify-center left-0 size-[56px] top-0" data-node-id="136:5753" data-name="56 px progress ring">
                <div className="absolute left-[3px] size-[50px] top-[3px]" data-node-id="I136:5753;18:264" data-name="ring-track">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRingTrack} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5753;18:265">
                  28%
                </p>
              </div>
              <div className="absolute left-0 size-[56px] top-0" data-node-id="136:5754" data-name="28% progress arc">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={img28ProgressArc} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="136:5756" data-name="Phase stepper">
            <PhaseStepperChip className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" />
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="136:5758" data-name="Planning">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I136:5758;18:1146" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I136:5758;18:1150">
                  Completed
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5758;18:1151">
                Planning
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5758;18:1152">
                100%
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border-2 border-[var(--color\/success,#5a8a6e)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="136:5759" data-name="Analysis">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I136:5759;18:1284" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5759;18:1288">
                  In progress
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5759;18:1289">
                Analysis
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5759;18:1290">
                70%
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="136:5760" data-name="Design">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I136:5760;18:1162" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5760;18:1166">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5760;18:1167">
                Design
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5760;18:1168">
                –
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="136:5761" data-name="Development">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I136:5761;18:1170" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5761;18:1174">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5761;18:1175">
                Development
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5761;18:1176">
                –
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="136:5762" data-name="Testing">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I136:5762;18:1178" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5762;18:1182">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5762;18:1183">
                Testing
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5762;18:1184">
                –
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="136:5763" data-name="Deployment">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I136:5763;18:1186" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5763;18:1190">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5763;18:1191">
                Deployment
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5763;18:1192">
                –
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="136:5764" data-name="Maintenance">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I136:5764;18:1194" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5764;18:1198">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5764;18:1199">
                Maintenance
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5764;18:1200">
                –
              </p>
            </div>
          </div>
          <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/24,24px)] items-center overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="136:5765" data-name="Analysis phase header">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/16,16px)] items-start min-w-px overflow-clip relative" data-node-id="136:5766" data-name="Phase details">
              <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="136:5767" data-name="Phase title and status">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="136:5768">
                  Analysis (Requirements Gathering)
                </p>
                <StatusChip className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="136:5770" data-name="Exit criteria progress">
                <div className="h-[20px] relative shrink-0 w-[210px]" data-node-id="136:5771" data-name="Criteria completion bar">
                  <ProgressBar className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[20px] items-center justify-center left-0 top-0 w-[210px]" />
                  <div className="absolute bg-[var(--color\/ink,black)] h-[8px] left-0 rounded-[var(--radius\/chip,999px)] top-[6px] w-[140px]" data-node-id="136:5773" data-name="4 of 6 fill" />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="136:5774">
                  4 of 6 criteria met
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="136:5775" data-name="Phase metadata">
                <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[24px]" initials="MI" />
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="136:5777">
                  Meera Iyer
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="136:5778">
                  ·
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="136:5779">
                  Planned Nov 10 – Dec 12
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="136:5781" data-name="Approval and phase tabs">
            <S10ApprovalBanner className="h-px relative shrink-0 w-full" />
            <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="136:5783" data-name="Phase tabs">
              <div className="h-[48px] relative shrink-0 w-[88px]" data-node-id="136:5784" data-name="Overview tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[88px]" label="Overview" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[150px]" data-node-id="136:5786" data-name="Stakeholder inputs tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[150px]" label="Stakeholder inputs" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[172px]" data-node-id="136:5788" data-name="Requirements register tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[172px]" label="Requirements register" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[52px]" data-node-id="136:5790" data-name="SRS tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[52px]" label="SRS" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[87px]" data-node-id="136:5792" data-name="Activities tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[87px]" label="Activities" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[100px]" data-node-id="136:5794" data-name="Exit criteria tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[100px]" label="Exit criteria" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[97px]" data-node-id="136:5796" data-name="Discussion tab">
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[97px]" data-node-id="136:5797" data-name="Discussion">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5797;18:483">
                    Discussion
                  </p>
                </div>
                <div className="absolute bg-[var(--color\/ink,black)] h-[2px] left-0 top-[46px] w-[97px]" data-node-id="136:5798" data-name="Selected underline" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[92px]" data-node-id="136:5799" data-name="Approvals tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[92px]" label="Approvals" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[73px]" data-node-id="136:5801" data-name="History tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[73px]" label="History" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="136:5803" data-name="Discussion workspace">
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="136:5804" data-name="Discussion filters">
              <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] items-center overflow-clip p-[var(--space\/4,4px)] relative rounded-[var(--radius\/control,8px)] shrink-0" data-node-id="136:5805" data-name="Thread visibility filter">
                <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex items-center justify-center min-h-[32px] min-w-[80px] overflow-clip px-[var(--space\/16,16px)] py-[var(--space\/4,4px)] relative rounded-[var(--radius\/control,8px)] shrink-0" data-node-id="136:5806" data-name="All · selected">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="136:5807">
                    All
                  </p>
                </div>
                <div className="content-stretch flex items-center justify-center min-h-[32px] min-w-[80px] overflow-clip px-[var(--space\/16,16px)] py-[var(--space\/4,4px)] relative rounded-[var(--radius\/control,8px)] shrink-0" data-node-id="136:5808" data-name="Internal">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="136:5809">
                    Internal
                  </p>
                </div>
                <div className="content-stretch flex items-center justify-center min-h-[32px] min-w-[80px] overflow-clip px-[var(--space\/16,16px)] py-[var(--space\/4,4px)] relative rounded-[var(--radius\/control,8px)] shrink-0" data-node-id="136:5810" data-name="Client-visible">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="136:5811">
                    Client-visible
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="136:5812" data-name="Discussion threads">
              <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="136:5813" data-name="Thread 1 · Excel import">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="136:5814" data-name="Meera Iyer · Internal comment">
                  <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start min-h-[144px] overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="I136:5814;36:808" data-name="comment-content">
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5814;36:809" data-name="comment-heading">
                      <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I136:5814;36:810" data-name="avatar">
                        <div className="relative shrink-0 size-[16px]" data-node-id="I136:5814;36:811" data-name="lucide-user">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="I136:5814;36:814" data-name="author-and-time">
                        <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5814;36:815" data-name="author-and-role">
                          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5814;36:816">
                            Meera Iyer
                          </p>
                          <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I136:5814;36:817" data-name="role">
                            <div className="relative shrink-0 size-[16px]" data-node-id="I136:5814;36:817;14:112" data-name="lucide-user">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                            </div>
                            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5814;36:817;14:115">
                              Project Manager
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[16px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5814;36:822" data-name="time-and-state" />
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5814;36:824" data-name="body-and-visibility">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5814;36:825">
                        @Rohan Das can the Excel import handle merged cells?
                      </p>
                      <VisibilityChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
                    </div>
                    <div className="content-stretch flex gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5814;36:833" data-name="comment-actions">
                      <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[56px]" label="Reply" size="S" type="Ghost" />
                      <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[72px]" label="Resolve" size="S" type="Ghost" />
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pl-[40px] relative shrink-0 w-full" data-node-id="136:5815" data-name="Rohan Das · reply">
                  <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-l border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start min-h-[144px] overflow-clip p-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="I136:5815;36:976" data-name="comment-content">
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5815;36:977" data-name="comment-heading">
                      <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I136:5815;36:978" data-name="avatar">
                        <div className="relative shrink-0 size-[16px]" data-node-id="I136:5815;36:979" data-name="lucide-user">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="I136:5815;36:982" data-name="author-and-time">
                        <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5815;36:983" data-name="author-and-role">
                          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5815;36:984">
                            Rohan Das
                          </p>
                          <RoleChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" role="Developer" />
                        </div>
                        <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[16px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5815;36:990" data-name="time-and-state" />
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5815;36:992" data-name="body-and-visibility">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5815;36:993">
                        Not reliably. We should ask for a clean template.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pl-[40px] relative shrink-0 w-full" data-node-id="136:5816" data-name="Meera Iyer · reply">
                  <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-l border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start min-h-[144px] overflow-clip p-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="I136:5816;36:976" data-name="comment-content">
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5816;36:977" data-name="comment-heading">
                      <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I136:5816;36:978" data-name="avatar">
                        <div className="relative shrink-0 size-[16px]" data-node-id="I136:5816;36:979" data-name="lucide-user">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="I136:5816;36:982" data-name="author-and-time">
                        <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5816;36:983" data-name="author-and-role">
                          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5816;36:984">
                            Meera Iyer
                          </p>
                          <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I136:5816;36:985" data-name="role">
                            <div className="relative shrink-0 size-[16px]" data-node-id="I136:5816;36:985;14:112" data-name="lucide-user">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                            </div>
                            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5816;36:985;14:115">
                              Project Manager
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[16px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5816;36:990" data-name="time-and-state" />
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5816;36:992" data-name="body-and-visibility">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5816;36:993">{`Agreed. I'll add it to REQ-04.`}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="136:5817" data-name="Thread 2 · Acceptance criteria">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="136:5818" data-name="Prof. Anil Kulkarni · Client-visible comment">
                  <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start min-h-[144px] overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="I136:5818;36:808" data-name="comment-content">
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5818;36:809" data-name="comment-heading">
                      <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I136:5818;36:810" data-name="avatar">
                        <div className="relative shrink-0 size-[16px]" data-node-id="I136:5818;36:811" data-name="lucide-user">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="I136:5818;36:814" data-name="author-and-time">
                        <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5818;36:815" data-name="author-and-role">
                          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5818;36:816">
                            Prof. Anil Kulkarni
                          </p>
                          <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I136:5818;36:817" data-name="role">
                            <div className="relative shrink-0 size-[16px]" data-node-id="I136:5818;36:817;14:132" data-name="lucide-user">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                            </div>
                            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5818;36:817;14:135">
                              Client Approver
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[16px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5818;36:822" data-name="time-and-state" />
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5818;36:824" data-name="body-and-visibility">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5818;36:825">
                        Please add acceptance criteria before I review again.
                      </p>
                      <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I136:5818;36:826" data-name="visibility">
                        <div className="relative shrink-0 size-[16px]" data-node-id="I136:5818;36:826;14:99" data-name="lucide-eye">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideEye} />
                        </div>
                        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I136:5818;36:826;14:102">
                          Client-visible
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5818;36:833" data-name="comment-actions">
                      <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[56px]" label="Reply" size="S" type="Ghost" />
                      <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[72px]" label="Resolve" size="S" type="Ghost" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="136:5819" data-name="Thread 3 · Archived batches">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="136:5820" data-name="Neha Joshi · Resolved Client-visible comment">
                  <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start min-h-[144px] overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="I136:5820;36:911" data-name="comment-content">
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5820;36:912" data-name="comment-heading">
                      <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I136:5820;36:913" data-name="avatar">
                        <div className="relative shrink-0 size-[16px]" data-node-id="I136:5820;36:914" data-name="lucide-user">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="I136:5820;36:917" data-name="author-and-time">
                        <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5820;36:918" data-name="author-and-role">
                          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5820;36:919">
                            Neha Joshi
                          </p>
                          <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I136:5820;36:920" data-name="role">
                            <div className="relative shrink-0 size-[16px]" data-node-id="I136:5820;36:920;14:137" data-name="lucide-user">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                            </div>
                            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5820;36:920;14:140">
                              Client Viewer
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5820;36:925" data-name="time-and-state">
                          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5820;36:927">
                            Resolved
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5820;36:928" data-name="body-and-visibility">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I136:5820;36:929">
                        Will faculty be able to see old batches?
                      </p>
                      <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I136:5820;36:930" data-name="visibility">
                        <div className="relative shrink-0 size-[16px]" data-node-id="I136:5820;36:930;14:99" data-name="lucide-eye">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideEye} />
                        </div>
                        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I136:5820;36:930;14:102">
                          Client-visible
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pl-[40px] relative shrink-0 w-full" data-node-id="136:5821" data-name="Meera Iyer · reply">
                  <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-l border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start min-h-[144px] overflow-clip p-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="I136:5821;36:976" data-name="comment-content">
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5821;36:977" data-name="comment-heading">
                      <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I136:5821;36:978" data-name="avatar">
                        <div className="relative shrink-0 size-[16px]" data-node-id="I136:5821;36:979" data-name="lucide-user">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="I136:5821;36:982" data-name="author-and-time">
                        <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5821;36:983" data-name="author-and-role">
                          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:5821;36:984">
                            Meera Iyer
                          </p>
                          <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I136:5821;36:985" data-name="role">
                            <div className="relative shrink-0 size-[16px]" data-node-id="I136:5821;36:985;14:112" data-name="lucide-user">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                            </div>
                            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:5821;36:985;14:115">
                              Project Manager
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[16px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5821;36:990" data-name="time-and-state" />
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:5821;36:992" data-name="body-and-visibility">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="I136:5821;36:993">
                        Yes, archived batches stay readable.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="136:5822" data-name="Discussion composer">
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="136:6230" data-name="Comment composer · Mention list open">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-full" data-node-id="I136:6230;36:1188" data-name="comment-textarea">
                  <div className="content-stretch flex h-[96px] items-start min-h-[96px] relative shrink-0 w-full" data-node-id="I136:6230;36:1188;18:773" data-name="control">
                    <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/ink,black)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-start min-h-[96px] min-w-px px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I136:6230;36:1188;18:774" data-name="linked-control">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/ink,black)]" data-node-id="I136:6230;36:1188;18:774;5:109">
                        @Ro
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I136:6230;36:1195" data-name="composer-controls">
                  <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[328px]" data-node-id="I136:6230;36:1196" data-name="comment-visibility">
                    <div className="content-stretch flex h-[40px] items-center relative shrink-0 w-full" data-node-id="I136:6230;36:1196;18:1771" data-name="control-lane">
                      <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/4,4px)] h-[40px] items-start min-w-px overflow-clip p-[var(--space\/4,4px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I136:6230;36:1196;18:1772" data-name="segmented-control">
                        <div className="bg-[var(--color\/page,white)] content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--radius\/control,8px)]" data-node-id="I136:6230;36:1196;18:1773" data-name="option-internal">
                          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I136:6230;36:1196;18:1774">
                            Internal
                          </p>
                        </div>
                        <div className="content-stretch flex flex-[1_0_0] h-full items-center justify-center min-w-px overflow-clip relative rounded-[var(--radius\/control,8px)]" data-node-id="I136:6230;36:1196;18:1775" data-name="option-client-visible">
                          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I136:6230;36:1196;18:1776">
                            Client-visible
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] items-center justify-end min-w-px overflow-clip relative" data-node-id="I136:6230;36:1206" data-name="composer-actions">
                    <Button className="content-stretch flex items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" label="@" state="Hover" type="Ghost" />
                    <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[96px]" label="Post" />
                  </div>
                </div>
                <div className="content-stretch flex items-start justify-end overflow-clip pr-[104px] relative shrink-0 w-full" data-node-id="I136:6230;36:2211" data-name="mention-popover-anchor">
                  <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip p-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[328px]" data-node-id="I136:6230;36:1223" data-name="mention-list-popover">
                    <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I136:6230;36:1235" data-name="person-2">
                      <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I136:6230;36:1236" data-name="avatar">
                        <div className="relative shrink-0 size-[16px]" data-node-id="I136:6230;36:1237" data-name="lucide-user">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I136:6230;36:1240">
                        Rohan Das
                      </p>
                      <RoleChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" role="Developer" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="136:5824" data-name="footer">
            <p className="relative shrink-0" data-node-id="136:5825">
              SDLC Command Center
            </p>
            <p className="relative shrink-0" data-node-id="136:5826">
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
These styles are contained in the design: title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-20: Font(family: "Inter", style: Medium, size: 20, weight: 500, lineHeight: 28, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/268/media_0.png]