const assetPathPrefix = "../../assets";
const imgLucideInfo = `${assetPathPrefix}/164baa11b33e811e.svg`;
const imgLucidePlus = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgCustomHalfFilledCircle = `${assetPathPrefix}/0e74fc68d1954fe0.svg`;
const imgLucideCheck = `${assetPathPrefix}/66c97c7d1a1b02af.svg`;
const imgLucideLayoutDashboard = `${assetPathPrefix}/a43bfc2b1bebbe74.svg`;
const imgRingTrack = `${assetPathPrefix}/ce683230b89f89d3.svg`;
const imgRingProgress = `${assetPathPrefix}/9c548cbb1bdac39f.svg`;
const imgLucideChevronDown = `${assetPathPrefix}/ab0537aa00a90c45.svg`;
const imgLucideLayoutDashboard1 = `${assetPathPrefix}/f27dee554a68a79b.svg`;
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

type ButtonGhostProps = {
  className?: string;
  kind?: "ghost";
  label?: string;
  state?: "default";
};

function ButtonGhost({ className, kind = "ghost", label = "TBD", state = "default" }: ButtonGhostProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border-[length:var(--border\\/width,1px)] border-[var(--color\\/page,white)] border-solid content-stretch flex gap-[var(--space\\/8,8px)] h-[var(--size\\/control,40px)] items-center justify-center p-[var(--space\\/0,0px)] relative rounded-[var(--radius\\/control,8px)] w-[160px]"} data-node-id="5:96">
      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="5:97">
        {label}
      </p>
    </div>
  );
}

type BannerProps = {
  className?: string;
  message?: string;
  showAction?: boolean;
  tone?: "Info";
};

function Banner({ className, message = "TBD", showAction = true, tone = "Info" }: BannerProps) {
  return (
    <div className={className || "bg-[var(--color\\/section,#f7f7f7)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\\/16,16px)] items-center p-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/card,12px)] w-[1296px]"} data-node-id="36:2167">
      <div className="relative shrink-0 size-[20px]" data-node-id="36:2168" data-name="lucide-info">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInfo} />
      </div>
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="36:2171">
        {message}
      </p>
      {showAction && <ButtonGhost className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/page,white)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center justify-center p-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0" />}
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

type S10PhaseHeaderActionProps = {
  className?: string;
  phaseStatus?: "Completed";
};

function S10PhaseHeaderAction({ className, phaseStatus = "Completed" }: S10PhaseHeaderActionProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[var(--space\\/8,8px)] items-end relative w-[256px]"} data-node-id="96:3559">
      <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" label="Reopen phase" />
    </div>
  );
}

type StatusChipProps = {
  className?: string;
  status?: "In progress" | "Completed";
};

function StatusChip({ className, status = "In progress" }: StatusChipProps) {
  const isCompleted = status === "Completed";
  const isInProgress = status === "In progress";
  return (
    <div className={className || `${String.raw`content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] `}${isCompleted ? String.raw`bg-[var(--color\/success-tint,#eaf2ed)]` : String.raw`bg-[var(--color\/hover,#f0f0f0)]`}`} id={isCompleted ? "node-14_46" : "node-14_33"}>
      {isInProgress && (
        <>
          <div className="relative shrink-0 size-[16px]" data-node-id="14:34" data-name="custom-half-filled-circle">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCustomHalfFilledCircle} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:37">
            In progress
          </p>
        </>
      )}
      {isCompleted && (
        <>
          <div className="relative shrink-0 size-[16px]" data-node-id="14:47" data-name="lucide-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="14:50">
            Completed
          </p>
        </>
      )}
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

function AiLabel({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--color\\/section,#f7f7f7)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[6px]"} data-node-id="14:200" data-name="ai-label">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:201">
        AI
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

export default function S10PlanningBudget() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="143:9073" data-name="S10 Planning / Budget / 1440">
      <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[240px]" data-node-id="143:9074" data-name="sidebar">
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-r border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip px-[var(--space\/24,24px)] py-[var(--space\/16,16px)] relative w-full" data-node-id="I143:9074;56:1286" data-name="Sidebar / Project / 240x900">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I143:9074;56:1287" data-name="top-navigation">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I143:9074;56:1288" data-name="brand">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/success-text,#3f6f55)] w-full" data-node-id="I143:9074;56:1289">
                SDLC Command Center
              </p>
              <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I143:9074;56:1290">
                PROJECT WORKSPACE
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[56px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I143:9074;56:1291" data-name="project-switcher">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I143:9074;56:1292" data-name="project-and-client">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I143:9074;56:1293">
                  Result Analysis Portal
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I143:9074;56:1294">
                  Westbridge Institute of Technology
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I143:9074;56:1295" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I143:9074;56:1297" data-name="project-navigation">
              <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I143:9074;56:1298" data-name="project-dashboard">
                <div className="relative shrink-0 size-[20px]" data-node-id="I143:9074;56:1298;18:316" data-name="lucide-layout-dashboard">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLayoutDashboard1} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1298;18:321">
                  Project dashboard
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I143:9074;56:1305" data-name="project-workspace">
                <div className="relative shrink-0 size-[20px]" data-node-id="I143:9074;56:1306" data-name="lucide-folder">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFolder} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1308">
                  Project workspace
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I143:9074;56:1309" data-name="module-groups">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I143:9074;56:1310" data-name="workspace">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I143:9074;56:1311" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I143:9074;56:1311;18:455">
                    WORKSPACE
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I143:9074;56:1313" data-name="dashboard">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1313;18:361">
                    Dashboard
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I143:9074;56:1313;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I143:9074;56:1321" data-name="data-browser">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1321;18:369">
                    Data browser
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I143:9074;56:1321;18:370" data-name="in-review-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I143:9074;56:1329" data-name="student-lookup">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1329;18:361">
                    Student lookup
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I143:9074;56:1329;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I143:9074;56:1337" data-name="operations">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I143:9074;56:1338" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I143:9074;56:1338;18:455">
                    OPERATIONS
                  </p>
                </div>
                <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I143:9074;56:1340" data-name="batch-fetch">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1340;18:335">
                    Batch fetch
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I143:9074;56:1340;18:336" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I143:9074;56:1350" data-name="exports">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1350;18:343">
                    Exports
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I143:9074;56:1350;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I143:9074;56:1360" data-name="master-data">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1360;18:361">
                    Master data
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I143:9074;56:1360;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I143:9074;56:1368" data-name="intelligence">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1368;18:343">
                    Intelligence
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I143:9074;56:1368;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I143:9074;56:1378" data-name="student-database">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1378;18:343">
                    Student database
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I143:9074;56:1378;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStatusDot} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I143:9074;56:1388" data-name="administration">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I143:9074;56:1389" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I143:9074;56:1389;18:455">
                    ADMINISTRATION
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I143:9074;56:1391" data-name="users">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1391;18:343">
                    Users
                  </p>
                  <CountBadge className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[20px]" />
                  <div className="relative shrink-0 size-[8px]" data-node-id="I143:9074;56:1391;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I143:9074;56:1401" data-name="invitations">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1401;18:353">
                    Invitations
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I143:9074;56:1401;18:354" data-name="not-started-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotStartedStatusDot} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I143:9074;56:1409" data-name="pinned-utilities">
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I143:9074;56:1410" data-name="utility-links">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I143:9074;56:1411" data-name="document-library">
                <div className="relative shrink-0 size-[20px]" data-node-id="I143:9074;56:1412" data-name="lucide-files">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFiles} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1414">
                  Document library
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I143:9074;56:1415" data-name="settings">
                <div className="relative shrink-0 size-[20px]" data-node-id="I143:9074;56:1416" data-name="lucide-settings">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSettings} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I143:9074;56:1418">
                  Settings
                </p>
              </div>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="I143:9074;56:1419" data-name="divider" />
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I143:9074;56:1420" data-name="user-block">
              <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" initials="AM" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I143:9074;56:1423" data-name="user-name-and-role">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I143:9074;56:1424">
                  Aarav Mehta
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I143:9074;56:1425">
                  Platform Admin
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I143:9074;56:1426" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="143:9075" data-name="main">
        <div className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" data-node-id="143:9076" data-name="top-bar">
          <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/48,48px)] relative" data-node-id="I143:9076;66:1604" data-name="Top bar / 1200x72">
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[24px] items-center relative shrink-0" data-node-id="I143:9076;66:1605" data-name="breadcrumb">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9076;66:1605;18:460">
                Result Analysis Portal
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="I143:9076;66:1605;18:461" data-name="lucide-chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronRight} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9076;66:1605;18:463">
                Operations
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="I143:9076;66:1605;18:464" data-name="lucide-chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronRight} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I143:9076;66:1605;18:466">
                Batch fetch
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="I143:9076;66:1613" data-name="actions">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9076;66:1614">
                Team view
              </p>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I143:9076;66:1615" data-name="search">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I143:9076;66:1616" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I143:9076;66:1616;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I143:9076;66:1622" data-name="lucide-search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I143:9076;66:1625" data-name="alerts">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I143:9076;66:1626" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I143:9076;66:1626;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I143:9076;66:1632" data-name="lucide-bell">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideBell} />
                </div>
                <div className="absolute bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex items-center justify-center left-[22px] rounded-[var(--radius\/chip,999px)] size-[20px] top-0" data-node-id="I143:9076;66:1634" data-name="alerts-count">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I143:9076;66:1634;14:193">
                    5
                  </p>
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="I143:9076;66:1636" data-name="copilot">
                <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="I143:9076;66:1637" data-name="secondary-control">
                  <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I143:9076;66:1637;14:327" data-name="linked-button-base" />
                </div>
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="I143:9076;66:1643" data-name="copilot-content">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I143:9076;66:1644" data-name="lucide-sparkles">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I143:9076;66:1646">
                    Copilot
                  </p>
                  <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I143:9076;66:1649" data-name="notifications">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I143:9076;66:1650" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I143:9076;66:1650;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I143:9076;66:1656" data-name="lucide-inbox">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
                </div>
                <div className="absolute left-[28px] size-[8px] top-[6px]" data-node-id="I143:9076;66:1658" data-name="unread-notification">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnreadNotification} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip p-[var(--space\/48,48px)] relative w-full" data-node-id="143:9077" data-name="workspace-area">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="143:9078" data-name="Compact module header">
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="143:9079" data-name="Module title and status">
              <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="143:9080">
                Batch fetch
              </p>
              <StatusChip className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
            </div>
            <div className="relative shrink-0 size-[56px]" data-node-id="143:9082" data-name="Overall progress · 60%">
              <ProgressRing className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center justify-center left-0 size-[56px] top-0" />
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="143:9086" data-name="Phase stepper">
            <PhaseStepperChip className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" />
            <div className="bg-[var(--color\/page,white)] border-2 border-[var(--color\/success,#5a8a6e)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="143:9088" data-name="Planning">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I143:9088;18:1276" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I143:9088;18:1280">
                  Completed
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I143:9088;18:1281">
                Planning
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9088;18:1282">
                100%
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="143:9089" data-name="Analysis">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I143:9089;18:1154" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I143:9089;18:1158">
                  Completed
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I143:9089;18:1159">
                Analysis
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9089;18:1160">
                100%
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="143:9090" data-name="Design">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I143:9090;18:1162" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I143:9090;18:1166">
                  Completed
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I143:9090;18:1167">
                Design
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9090;18:1168">
                100%
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="143:9091" data-name="Development">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I143:9091;18:1170" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I143:9091;18:1174">
                  In progress
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I143:9091;18:1175">
                Development
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9091;18:1176">
                62%
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="143:9092" data-name="Testing">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I143:9092;18:1178" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9092;18:1182">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I143:9092;18:1183">
                Testing
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9092;18:1184">
                –
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="143:9093" data-name="Deployment">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I143:9093;18:1186" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9093;18:1190">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I143:9093;18:1191">
                Deployment
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9093;18:1192">
                –
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="143:9094" data-name="Maintenance">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I143:9094;18:1194" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9094;18:1198">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I143:9094;18:1199">
                Maintenance
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9094;18:1200">
                –
              </p>
            </div>
          </div>
          <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/24,24px)] items-center overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="143:9095" data-name="Planning phase header">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/16,16px)] items-start min-w-px overflow-clip relative" data-node-id="143:9096" data-name="Phase details">
              <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="143:9097" data-name="Phase title and status">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="143:9098">
                  Planning
                </p>
                <StatusChip className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" status="Completed" />
              </div>
            </div>
            <S10PhaseHeaderAction className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-end relative shrink-0 w-[256px]" />
          </div>
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="143:9111" data-name="Approval and phase tabs">
            <S10ApprovalBanner className="h-px relative shrink-0 w-full" />
            <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-center flex flex-wrap gap-0 items-center overflow-clip relative shrink-0 w-full" data-node-id="143:9113" data-name="Phase tabs">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="143:9435" data-name="Overview tab">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[46px] items-center justify-center px-[6px] relative shrink-0" data-node-id="143:9436" data-name="Overview">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9436;18:473">
                    Overview
                  </p>
                </div>
                <div className="h-[2px] relative shrink-0 w-full" data-node-id="143:9440" data-name="Tab baseline" />
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="143:9441" data-name="Scope and goals tab">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[46px] items-center justify-center px-[6px] relative shrink-0" data-node-id="143:9442" data-name="Overview">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9442;18:473">
                    Scope and goals
                  </p>
                </div>
                <div className="h-[2px] relative shrink-0 w-full" data-node-id="143:9446" data-name="Tab baseline" />
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="143:9447" data-name="Timeline and milestones tab">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[46px] items-center justify-center px-[6px] relative shrink-0" data-node-id="143:9448" data-name="Overview">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9448;18:473">
                    Timeline and milestones
                  </p>
                </div>
                <div className="h-[2px] relative shrink-0 w-full" data-node-id="143:9452" data-name="Tab baseline" />
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="143:9453" data-name="Budget tab">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[46px] items-center justify-center px-[6px] relative shrink-0" data-node-id="143:9454" data-name="Overview">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I143:9454;18:483">
                    Budget
                  </p>
                </div>
                <div className="bg-[var(--color\/ink,black)] h-[2px] relative shrink-0 w-full" data-node-id="143:9457" data-name="Selected underline" />
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="143:9458" data-name="Feasibility tab">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[46px] items-center justify-center px-[6px] relative shrink-0" data-node-id="143:9459" data-name="Overview">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9459;18:473">
                    Feasibility
                  </p>
                </div>
                <div className="h-[2px] relative shrink-0 w-full" data-node-id="143:9463" data-name="Tab baseline" />
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="143:9464" data-name="Resources tab">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[46px] items-center justify-center px-[6px] relative shrink-0" data-node-id="143:9465" data-name="Overview">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9465;18:473">
                    Resources
                  </p>
                </div>
                <div className="h-[2px] relative shrink-0 w-full" data-node-id="143:9469" data-name="Tab baseline" />
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="143:9470" data-name="Activities tab">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[46px] items-center justify-center px-[6px] relative shrink-0" data-node-id="143:9471" data-name="Overview">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9471;18:473">
                    Activities
                  </p>
                </div>
                <div className="h-[2px] relative shrink-0 w-full" data-node-id="143:9475" data-name="Tab baseline" />
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="143:9476" data-name="Exit criteria tab">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[46px] items-center justify-center px-[6px] relative shrink-0" data-node-id="143:9477" data-name="Overview">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9477;18:473">
                    Exit criteria
                  </p>
                </div>
                <div className="h-[2px] relative shrink-0 w-full" data-node-id="143:9481" data-name="Tab baseline" />
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="143:9482" data-name="Deliverables tab">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[46px] items-center justify-center px-[6px] relative shrink-0" data-node-id="143:9483" data-name="Overview">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9483;18:473">
                    Deliverables
                  </p>
                </div>
                <div className="h-[2px] relative shrink-0 w-full" data-node-id="143:9487" data-name="Tab baseline" />
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="143:9488" data-name="Discussion tab">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[46px] items-center justify-center px-[6px] relative shrink-0" data-node-id="143:9489" data-name="Overview">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9489;18:473">
                    Discussion
                  </p>
                </div>
                <div className="h-[2px] relative shrink-0 w-full" data-node-id="143:9493" data-name="Tab baseline" />
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="143:9494" data-name="Approvals tab">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[46px] items-center justify-center px-[6px] relative shrink-0" data-node-id="143:9495" data-name="Overview">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9495;18:473">
                    Approvals
                  </p>
                </div>
                <div className="h-[2px] relative shrink-0 w-full" data-node-id="143:9499" data-name="Tab baseline" />
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="143:9500" data-name="History tab">
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[46px] items-center justify-center px-[6px] relative shrink-0" data-node-id="143:9501" data-name="Overview">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I143:9501;18:473">
                    History
                  </p>
                </div>
                <div className="h-[2px] relative shrink-0 w-full" data-node-id="143:9505" data-name="Tab baseline" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start min-h-[480px] overflow-clip relative shrink-0 w-[1104px]" data-node-id="143:9133" data-name="P-FRM · Budget">
            <Banner className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" message="Internal only. Hidden from client users." showAction={false} />
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[24px] relative rounded-[12px] shrink-0 w-full" data-node-id="143:23632" data-name="Budget">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="143:23633">
                Budget
              </p>
              <div className="content-stretch flex gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="143:23634" data-name="Effort and contingency">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="143:23635" data-name="Estimated effort">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="143:23636">
                    Estimated effort
                  </p>
                  <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="143:23637" data-name="Estimated effort field">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="143:23638">
                      120 person-hours
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="143:23639" data-name="Contingency">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="143:23640">
                    Contingency
                  </p>
                  <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="143:23641" data-name="Contingency field">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="143:23642">
                      15%
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="143:23643" data-name="Notes">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="143:23644">
                  Notes
                </p>
                <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start overflow-clip p-[12px] relative rounded-[8px] shrink-0 w-full" data-node-id="143:23645" data-name="Notes field">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="143:23646">
                    Review after Testing.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="143:9172" data-name="footer">
            <p className="relative shrink-0" data-node-id="143:9173">
              SDLC Command Center
            </p>
            <p className="relative shrink-0" data-node-id="143:9174">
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
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/277/media_0.png]