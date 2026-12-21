const assetPathPrefix = "../../assets";
const imgLucideCheck = `${assetPathPrefix}/66c97c7d1a1b02af.svg`;
const imgLucideClock = `${assetPathPrefix}/24fb3db07b783377.svg`;
const imgLucideCircle = `${assetPathPrefix}/366186ff2e3ddb61.svg`;
const imgCustomHalfFilledCircle = `${assetPathPrefix}/0e74fc68d1954fe0.svg`;
const imgLucideHourglass = `${assetPathPrefix}/b65a777122f91401.svg`;
const imgLucidePlus = `${assetPathPrefix}/48cdb57ac5186b1d.svg`;
const imgLucidePlus1 = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgLucideLayoutDashboard = `${assetPathPrefix}/a43bfc2b1bebbe74.svg`;
const imgLucideChevronDown = `${assetPathPrefix}/ab0537aa00a90c45.svg`;
const imgLucideLayoutDashboard1 = `${assetPathPrefix}/f27dee554a68a79b.svg`;
const imgLucideFolder = `${assetPathPrefix}/a2d459ff91582087.svg`;
const imgInProgressStatusDot = `${assetPathPrefix}/0c9d9f70aa756b9a.svg`;
const imgInReviewStatusDot = `${assetPathPrefix}/c6c2b7fe9068d650.svg`;
const imgCompletedStatusDot = `${assetPathPrefix}/4bb5536d46ae0e8c.svg`;
const imgCompletedStatusDot1 = `${assetPathPrefix}/92cea740f621f501.svg`;
const imgLucideFiles = `${assetPathPrefix}/2719f5da9a71ecc1.svg`;
const imgLucideSettings = `${assetPathPrefix}/4dd4668582b6ccb3.svg`;
const imgLucideChevronRight = `${assetPathPrefix}/bdc9f6a13746aa8b.svg`;
const imgLucideSearch = `${assetPathPrefix}/5ea251b470346625.svg`;
const imgLucideSparkles = `${assetPathPrefix}/aad479bdd5d1e6b2.svg`;
const imgLucideInbox = `${assetPathPrefix}/4d182b765c9d21f7.svg`;
const imgRingTrack = `${assetPathPrefix}/ce683230b89f89d3.svg`;
const img28ProgressArc = `${assetPathPrefix}/73f95b8663209623.svg`;
const imgLucideSearch1 = `${assetPathPrefix}/3fd90d7af2580f00.svg`;
const imgLucideDown = `${assetPathPrefix}/238a9965c19f59ae.svg`;
const imgToggleControl = `${assetPathPrefix}/871c33b06e485087.svg`;
const imgLucideOctagonAlert = `${assetPathPrefix}/8e0cc6ed79e328f4.svg`;

type CoverageChipProps = {
  className?: string;
  coverage?: "Covered" | "Not due yet";
};

function CoverageChip({ className, coverage = "Covered" }: CoverageChipProps) {
  const isCovered = coverage === "Covered";
  const isNotDueYet = coverage === "Not due yet";
  return (
    <div className={className || `${String.raw`content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] `}${isNotDueYet ? String.raw`bg-[var(--color\/neutral-tint,#ededed)]` : String.raw`bg-[var(--color\/success-tint,#eaf2ed)]`}`} id={isNotDueYet ? "node-14_155" : "node-14_144"}>
      {isCovered && (
        <>
          <div className="relative shrink-0 size-[16px]" data-node-id="14:145" data-name="lucide-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="14:148">
            Covered
          </p>
        </>
      )}
      {isNotDueYet && (
        <>
          <div className="relative shrink-0 size-[16px]" data-node-id="14:156" data-name="lucide-clock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideClock} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:159">
            Not due yet
          </p>
        </>
      )}
    </div>
  );
}

type StatusChipProps = {
  className?: string;
  status?: "Not started" | "In progress" | "In review";
};

function StatusChip({ className, status = "Not started" }: StatusChipProps) {
  const isInProgress = status === "In progress";
  const isInReview = status === "In review";
  const isNotStarted = status === "Not started";
  return (
    <div className={className || `${String.raw`content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] `}${isInReview ? String.raw`bg-[var(--color\/warning-tint,#fbf1e2)]` : isInProgress ? String.raw`bg-[var(--color\/hover,#f0f0f0)]` : String.raw`bg-[var(--color\/neutral-tint,#ededed)]`}`} id={isInReview ? "node-14_38" : isInProgress ? "node-14_33" : "node-14_29"}>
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
      {isInReview && (
        <>
          <div className="relative shrink-0 size-[16px]" data-node-id="14:39" data-name="lucide-hourglass">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideHourglass} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/warning-text,#8f5a12)] whitespace-nowrap" data-node-id="14:41">
            In review
          </p>
        </>
      )}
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

type ButtonProps = {
  className?: string;
  iconM?: React.ReactNode | null;
  label?: string;
  leadingIcon?: boolean;
  size?: "M";
  state?: "Default";
  type?: "Primary" | "Secondary";
};

function Button({ className, iconM = null, label = "Button", leadingIcon = false, size = "M", state = "Default", type = "Primary" }: ButtonProps) {
  const isPrimaryAndMAndDefault = type === "Primary" && size === "M" && state === "Default";
  const isSecondaryAndMAndDefault = type === "Secondary" && size === "M" && state === "Default";
  return (
    <div className={className || "content-stretch flex h-[40px] items-center justify-center px-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/control,8px)] w-[160px]"} id={isSecondaryAndMAndDefault ? "node-14_326" : "node-14_232"}>
      <div className={`${String.raw`absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)] `}${isSecondaryAndMAndDefault ? String.raw`bg-[var(--color\/button-secondary,#e6e6e6)]` : String.raw`bg-[var(--color\/ink,black)]`}`} id={isSecondaryAndMAndDefault ? "node-14_327" : "node-14_233"} data-name="linked-button-base" />
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" id={isSecondaryAndMAndDefault ? "node-14_329" : "node-14_235"} data-name="button-content">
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
        {isSecondaryAndMAndDefault &&
          leadingIcon &&
          (iconM || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="14:330" data-name="leading-icon">
              <div className="relative shrink-0 size-[20px]" data-node-id="I14:330;14:204" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus1} />
              </div>
            </div>
          ))}
        {isSecondaryAndMAndDefault && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:333">
            {label}
          </p>
        )}
      </div>
    </div>
  );
}

type AvatarProps = {
  className?: string;
  initials?: string;
  size?: "24";
  state?: "Default";
};

function Avatar({ className, initials = "TB", size = "24", state = "Default" }: AvatarProps) {
  return (
    <div className={className || "bg-[var(--color\\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\\/chip,999px)] size-[24px]"} data-node-id="39:1347">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1348">
        {initials}
      </p>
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

export default function S10AnalysisRequirementsRegisterClientView() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="175:17217" data-name="S10 Analysis / Requirements register / client view / 1440">
      <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[240px]" data-node-id="175:17218" data-name="sidebar">
        <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-r border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip px-[var(--space\/24,24px)] py-[var(--space\/16,16px)] relative w-full" data-node-id="I175:17218;56:1286" data-name="Sidebar / Project / 240x900">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I175:17218;56:1287" data-name="top-navigation">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I175:17218;56:1288" data-name="brand">
              <p className="font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/success-text,#3f6f55)] w-full" data-node-id="I175:17218;56:1289">
                SDLC Command Center
              </p>
              <p className="font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I175:17218;56:1290">
                PROJECT WORKSPACE
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[56px] items-center overflow-clip px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I175:17218;56:1291" data-name="project-switcher">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I175:17218;56:1292" data-name="project-and-client">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I175:17218;56:1293">
                  Result Analysis Portal
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I175:17218;56:1294">
                  Westbridge Institute of Technology
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I175:17218;56:1295" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I175:17218;56:1297" data-name="project-navigation">
              <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I175:17218;56:1298" data-name="project-dashboard">
                <div className="relative shrink-0 size-[20px]" data-node-id="I175:17218;56:1298;18:316" data-name="lucide-layout-dashboard">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLayoutDashboard1} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I175:17218;56:1298;18:321">
                  Project dashboard
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I175:17218;56:1305" data-name="project-workspace">
                <div className="relative shrink-0 size-[20px]" data-node-id="I175:17218;56:1306" data-name="lucide-folder">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFolder} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I175:17218;56:1308">
                  Project workspace
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I175:17218;56:1309" data-name="module-groups">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I175:17218;56:1310" data-name="workspace">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I175:17218;56:1311" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I175:17218;56:1311;18:455">
                    WORKSPACE
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I175:17218;56:1313" data-name="dashboard">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I175:17218;56:1313;18:361">
                    Dashboard
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I175:17218;56:1313;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I175:17218;56:1321" data-name="data-browser">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I175:17218;56:1321;18:369">
                    Data browser
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I175:17218;56:1321;18:370" data-name="in-review-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I175:17218;56:1329" data-name="student-lookup">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I175:17218;56:1329;18:361">
                    Student lookup
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I175:17218;56:1329;18:362" data-name="in-progress-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I175:17218;56:1337" data-name="operations">
                <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] h-[20px] items-start pt-[var(--space\/4,4px)] relative shrink-0 w-full" data-node-id="I175:17218;56:1338" data-name="group-label">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] tracking-[4%] whitespace-nowrap" data-node-id="I175:17218;56:1338;18:455">
                    OPERATIONS
                  </p>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I175:17218;56:1340" data-name="batch-fetch">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I175:17218;56:1340;18:343">
                    Batch fetch
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I175:17218;56:1340;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I175:17218;56:1350" data-name="exports">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I175:17218;56:1350;18:343">
                    Exports
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I175:17218;56:1350;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInReviewStatusDot} />
                  </div>
                </div>
                <div className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I175:17218;56:1360" data-name="master-data">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I175:17218;56:1360;18:335">
                    Master data
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I175:17218;56:1360;18:336" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I175:17218;56:1368" data-name="intelligence">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I175:17218;56:1368;18:343">
                    Intelligence
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I175:17218;56:1368;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgInProgressStatusDot} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="I175:17218;56:1378" data-name="student-database">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I175:17218;56:1378;18:343">
                    Student database
                  </p>
                  <div className="relative shrink-0 size-[8px]" data-node-id="I175:17218;56:1378;18:346" data-name="completed-status-dot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCompletedStatusDot1} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="I175:17218;56:1409" data-name="pinned-utilities">
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="I175:17218;56:1410" data-name="utility-links">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I175:17218;56:1411" data-name="document-library">
                <div className="relative shrink-0 size-[20px]" data-node-id="I175:17218;56:1412" data-name="lucide-files">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFiles} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I175:17218;56:1414">
                  Document library
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip px-[var(--space\/8,8px)] relative shrink-0 w-full" data-node-id="I175:17218;56:1415" data-name="settings">
                <div className="relative shrink-0 size-[20px]" data-node-id="I175:17218;56:1416" data-name="lucide-settings">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSettings} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I175:17218;56:1418">
                  Settings
                </p>
              </div>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="I175:17218;56:1419" data-name="divider" />
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I175:17218;56:1420" data-name="user-block">
              <div className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="I175:17218;56:1421" data-name="avatar">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I175:17218;56:1421;39:1350">
                  AK
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Medium'] font-medium items-start min-w-px not-italic overflow-clip relative" data-node-id="I175:17218;56:1423" data-name="user-name-and-role">
                <p className="leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I175:17218;56:1424">
                  Prof. Anil Kulkarni
                </p>
                <p className="leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I175:17218;56:1425">
                  Client Approver
                </p>
              </div>
              <div className="relative shrink-0 size-[16px]" data-node-id="I175:17218;56:1426" data-name="lucide-chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronDown} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="175:17219" data-name="main">
        <div className="content-stretch flex h-[72px] items-start relative shrink-0 w-full" data-node-id="175:17575" data-name="top-bar">
          <div className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-[1_0_0] h-full items-center justify-between min-w-px overflow-clip px-[var(--space\/48,48px)] relative" data-node-id="I175:17575;66:1660" data-name="Top bar / Client view">
            <div className="content-stretch flex gap-[var(--space\/8,8px)] h-[24px] items-center relative shrink-0" data-node-id="I175:17575;66:1661" data-name="breadcrumb">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17575;66:1661;18:460">
                Result Analysis Portal
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="I175:17575;66:1661;18:461" data-name="lucide-chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronRight} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17575;66:1661;18:463">
                Operations
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="I175:17575;66:1661;18:464" data-name="lucide-chevron-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideChevronRight} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I175:17575;66:1661;18:466">
                Master data
              </p>
            </div>
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="I175:17575;66:1669" data-name="actions">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17575;66:1670">
                Client view
              </p>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I175:17575;66:1671" data-name="search">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I175:17575;66:1672" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I175:17575;66:1672;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I175:17575;66:1678" data-name="lucide-search">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
                </div>
              </div>
              <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[160px]" data-node-id="I175:17575;66:1681" data-name="copilot">
                <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="I175:17575;66:1682" data-name="secondary-control">
                  <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I175:17575;66:1682;14:327" data-name="linked-button-base" />
                </div>
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center left-[20px] overflow-clip top-[8px]" data-node-id="I175:17575;66:1688" data-name="copilot-content">
                  <div className="relative shrink-0 size-[20px]" data-node-id="I175:17575;66:1689" data-name="lucide-sparkles">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSparkles} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I175:17575;66:1691">
                    Copilot
                  </p>
                  <AiLabel className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[6px] shrink-0" />
                </div>
              </div>
              <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="I175:17575;66:1694" data-name="notifications">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] shrink-0 size-[40px]" data-node-id="I175:17575;66:1695" data-name="ghost-control">
                  <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I175:17575;66:1695;14:812" data-name="linked-button-base" />
                </div>
                <div className="absolute left-[10px] size-[20px] top-[10px]" data-node-id="I175:17575;66:1701" data-name="lucide-inbox">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/24,24px)] items-start min-h-px overflow-clip p-[var(--space\/48,48px)] relative w-full" data-node-id="175:17221" data-name="workspace-area">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="175:17222" data-name="Compact module header">
            <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="175:17223" data-name="Module title and status">
              <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="175:17224">
                Master data
              </p>
              <StatusChip className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" status="In progress" />
            </div>
            <div className="relative shrink-0 size-[56px]" data-node-id="175:17226" data-name="Overall progress · 28%">
              <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] items-center justify-center left-0 size-[56px] top-0" data-node-id="175:17227" data-name="56 px progress ring">
                <div className="absolute left-[3px] size-[50px] top-[3px]" data-node-id="I175:17227;18:264" data-name="ring-track">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRingTrack} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I175:17227;18:265">
                  28%
                </p>
              </div>
              <div className="absolute left-0 size-[56px] top-0" data-node-id="175:17228" data-name="28% progress arc">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={img28ProgressArc} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="175:17230" data-name="Phase stepper">
            <PhaseStepperChip className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" />
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="175:17232" data-name="Planning">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I175:17232;18:1146" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I175:17232;18:1150">
                  Completed
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I175:17232;18:1151">
                Planning
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17232;18:1152">
                100%
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border-2 border-[var(--color\/success,#5a8a6e)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="175:17233" data-name="Analysis">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I175:17233;18:1284" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I175:17233;18:1288">
                  In progress
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I175:17233;18:1289">
                Analysis
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17233;18:1290">
                70%
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="175:17234" data-name="Design">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I175:17234;18:1162" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17234;18:1166">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I175:17234;18:1167">
                Design
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17234;18:1168">
                –
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="175:17235" data-name="Development">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I175:17235;18:1170" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17235;18:1174">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I175:17235;18:1175">
                Development
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17235;18:1176">
                –
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="175:17236" data-name="Testing">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I175:17236;18:1178" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17236;18:1182">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I175:17236;18:1183">
                Testing
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17236;18:1184">
                –
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="175:17237" data-name="Deployment">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I175:17237;18:1186" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17237;18:1190">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I175:17237;18:1191">
                Deployment
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17237;18:1192">
                –
              </p>
            </div>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-[72px] items-start min-w-px px-[12px] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/card,12px)]" data-node-id="175:17238" data-name="Maintenance">
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I175:17238;18:1194" data-name="status-and-phase-number">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17238;18:1198">
                  Not started
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I175:17238;18:1199">
                Maintenance
              </p>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17238;18:1200">
                –
              </p>
            </div>
          </div>
          <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/24,24px)] items-center overflow-clip p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="175:17239" data-name="Analysis phase header">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/16,16px)] items-start min-w-px overflow-clip relative" data-node-id="175:17240" data-name="Phase details">
              <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0" data-node-id="175:17241" data-name="Phase title and status">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="175:17242">
                  Analysis (Requirements Gathering)
                </p>
                <StatusChip className="bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" status="In progress" />
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="175:17244" data-name="Exit criteria progress">
                <div className="h-[20px] relative shrink-0 w-[210px]" data-node-id="175:17245" data-name="Criteria completion bar">
                  <ProgressBar className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[20px] items-center justify-center left-0 top-0 w-[210px]" />
                  <div className="absolute bg-[var(--color\/ink,black)] h-[8px] left-0 rounded-[var(--radius\/chip,999px)] top-[6px] w-[140px]" data-node-id="175:17247" data-name="4 of 6 fill" />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17248">
                  4 of 6 criteria met
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="175:17249" data-name="Phase metadata">
                <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[24px]" initials="MI" />
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17251">
                  Meera Iyer
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17252">
                  ·
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17253">
                  Planned Nov 10 – Dec 12
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="175:17255" data-name="Approval and phase tabs">
            <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex items-center justify-between overflow-clip p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="175:17675" data-name="Pending SRS v2 decision">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="175:17676" data-name="Approval summary">
                <p className="font-['Inter:Medium'] font-medium leading-[28px] relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)]" data-node-id="175:17677">
                  Approval requested: SRS v2
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="175:17678">
                  Requested by Meera Iyer · Dec 5
                </p>
              </div>
              <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="175:17679" data-name="Approval decision actions">
                <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[96px]" label="Reject" type="Secondary" />
                <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[104px]" label="Approve" />
              </div>
            </div>
            <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex items-center overflow-clip relative shrink-0 w-full" data-node-id="175:17257" data-name="Phase tabs">
              <div className="h-[48px] relative shrink-0 w-[88px]" data-node-id="175:17258" data-name="Overview tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[88px]" label="Overview" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[150px]" data-node-id="175:17260" data-name="Stakeholder inputs tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[150px]" label="Stakeholder inputs" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[172px]" data-node-id="175:17262" data-name="Requirements register tab">
                <div className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[172px]" data-node-id="175:17263" data-name="Requirements register">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I175:17263;18:483">
                    Requirements register
                  </p>
                </div>
                <div className="absolute bg-[var(--color\/ink,black)] h-[2px] left-0 top-[46px] w-[172px]" data-node-id="175:17264" data-name="Selected underline" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[52px]" data-node-id="175:17265" data-name="SRS tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[52px]" label="SRS" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[87px]" data-node-id="175:17267" data-name="Activities tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[87px]" label="Activities" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[100px]" data-node-id="175:17269" data-name="Exit criteria tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[100px]" label="Exit criteria" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[97px]" data-node-id="175:17271" data-name="Discussion tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[97px]" label="Discussion" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[92px]" data-node-id="175:17273" data-name="Approvals tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[92px]" label="Approvals" />
              </div>
              <div className="h-[48px] relative shrink-0 w-[73px]" data-node-id="175:17275" data-name="History tab">
                <UnderlineTab className="absolute content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center justify-center left-0 px-[12px] top-0 w-[73px]" label="History" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full" data-node-id="175:17277" data-name="Phase workspace body">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/16,16px)] items-start min-w-px overflow-clip relative" data-node-id="175:17278" data-name="Requirements register content">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="175:17279" data-name="Register toolbar">
                <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/16,16px)] h-[56px] items-center relative shrink-0 w-full" data-node-id="175:17280" data-name="Search and filter requirements">
                  <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] items-center min-w-px relative" data-node-id="I175:17280;36:1491" data-name="search-and-filters">
                    <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[240px]" data-node-id="I175:17280;36:1492" data-name="search-input">
                      <div className="relative shrink-0 size-[20px]" data-node-id="I175:17280;36:1492;5:111" data-name="lucide-search">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch1} />
                      </div>
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I175:17280;36:1492;5:114">
                        Search requirements...
                      </p>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[144px]" data-node-id="I175:17280;36:1497" data-name="coverage-filter">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I175:17280;36:1497;5:116">
                        All priorities
                      </p>
                      <div className="relative shrink-0 size-[20px]" data-node-id="I175:17280;36:1497;5:117" data-name="lucide-down">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideDown} />
                      </div>
                    </div>
                    <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[144px]" data-node-id="I175:17280;36:1501" data-name="status-filter">
                      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I175:17280;36:1501;5:116">
                        All statuses
                      </p>
                      <div className="relative shrink-0 size-[20px]" data-node-id="I175:17280;36:1501;5:117" data-name="lucide-down">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideDown} />
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center relative shrink-0" data-node-id="I175:17280;36:1505" data-name="gaps-only">
                      <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[40px]" data-node-id="I175:17280;36:1506" data-name="gaps-toggle">
                        <div className="content-stretch flex h-[40px] items-center relative shrink-0 w-full" data-node-id="I175:17280;36:1506;18:1634" data-name="control-lane">
                          <div className="h-[24px] relative shrink-0 w-[40px]" data-node-id="I175:17280;36:1506;18:1635" data-name="toggle-control">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgToggleControl} />
                          </div>
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17280;36:1513">
                        Gaps only
                      </p>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17280;36:1514">
                    6 requirements
                  </p>
                </div>
              </div>
              <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="175:17281" data-name="Requirements table">
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] items-center min-h-[44px] overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="175:17282" data-name="Column headings">
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17283" data-name="Key cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="175:17284">
                      Key
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[372px]" data-node-id="175:17285" data-name="Title cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="175:17286">
                      Title
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17287" data-name="Priority cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="175:17288">
                      Priority
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[100px]" data-node-id="175:17289" data-name="Status cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="175:17290">
                      Status
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[124px]" data-node-id="175:17291" data-name="Acceptance criteria cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="175:17292">
                      Acceptance criteria
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[84px]" data-node-id="175:17295" data-name="Linked design cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="175:17296">
                      Linked design
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[80px]" data-node-id="175:17297" data-name="Linked tests cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="175:17298">
                      Linked tests
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[112px]" data-node-id="175:17299" data-name="Coverage cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="175:17300">
                      Coverage
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="175:17301" data-name="Row divider" />
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center min-h-[56px] overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="175:17302" data-name="REQ-01 row">
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17303" data-name="Key cell">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="175:17304">
                      REQ-01
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[372px]" data-node-id="175:17305" data-name="Title cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="175:17306">
                      Maintain departments and codes
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17307" data-name="Priority cell">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/warning-text,#8f5a12)] whitespace-nowrap" data-node-id="175:17308">
                      High
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[100px]" data-node-id="175:17309" data-name="Status cell">
                    <StatusChip className="bg-[var(--color\/warning-tint,#fbf1e2)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" status="In review" />
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[124px]" data-node-id="175:17311" data-name="Acceptance criteria cell">
                    <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="175:17312" data-name="Criteria present">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I175:17312;14:145" data-name="lucide-check">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I175:17312;14:148">
                        Yes
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[84px]" data-node-id="175:17315" data-name="Linked design cell">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17316">
                      –
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[80px]" data-node-id="175:17317" data-name="Linked tests cell">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17318">
                      –
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[112px]" data-node-id="175:17319" data-name="Coverage cell">
                    <CoverageChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" coverage="Not due yet" />
                  </div>
                </div>
                <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="175:17321" data-name="Row divider" />
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center min-h-[56px] overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="175:17322" data-name="REQ-02 row">
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17323" data-name="Key cell">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="175:17324">
                      REQ-02
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[372px]" data-node-id="175:17325" data-name="Title cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="175:17326">
                      Maintain batches for each academic year
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17327" data-name="Priority cell">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/warning-text,#8f5a12)] whitespace-nowrap" data-node-id="175:17328">
                      High
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[100px]" data-node-id="175:17329" data-name="Status cell">
                    <StatusChip className="bg-[var(--color\/warning-tint,#fbf1e2)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" status="In review" />
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[124px]" data-node-id="175:17331" data-name="Acceptance criteria cell">
                    <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="175:17332" data-name="Criteria present">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I175:17332;14:145" data-name="lucide-check">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I175:17332;14:148">
                        Yes
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[84px]" data-node-id="175:17335" data-name="Linked design cell">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17336">
                      –
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[80px]" data-node-id="175:17337" data-name="Linked tests cell">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17338">
                      –
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[112px]" data-node-id="175:17339" data-name="Coverage cell">
                    <CoverageChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" coverage="Not due yet" />
                  </div>
                </div>
                <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="175:17341" data-name="Row divider" />
                <a className="content-stretch cursor-pointer flex gap-[var(--space\/8,8px)] items-center min-h-[56px] overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="175:17342" data-name="REQ-03 row">
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17343" data-name="Key cell">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] text-left whitespace-nowrap" data-node-id="175:17344">
                      REQ-03
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[372px]" data-node-id="175:17345" data-name="Title cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)] text-left" data-node-id="175:17346">
                      Store subjects and credits for each scheme
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17347" data-name="Priority cell">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/warning-text,#8f5a12)] text-left whitespace-nowrap" data-node-id="175:17348">
                      High
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[100px]" data-node-id="175:17349" data-name="Status cell">
                    <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="175:17350" data-name="Status · Draft">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I175:17350;14:30" data-name="lucide-circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCircle} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] text-left whitespace-nowrap" data-node-id="I175:17350;14:32">
                        Draft
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[124px]" data-node-id="175:17351" data-name="Acceptance criteria cell">
                    <div className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="175:17352" data-name="Criteria missing">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I175:17352;14:150" data-name="lucide-octagon-alert">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideOctagonAlert} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] text-left whitespace-nowrap" data-node-id="I175:17352;14:154">
                        No
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[84px]" data-node-id="175:17355" data-name="Linked design cell">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] text-left whitespace-nowrap" data-node-id="175:17356">
                      –
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[80px]" data-node-id="175:17357" data-name="Linked tests cell">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] text-left whitespace-nowrap" data-node-id="175:17358">
                      –
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[112px]" data-node-id="175:17359" data-name="Coverage cell">
                    <CoverageChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" coverage="Not due yet" />
                  </div>
                </a>
                <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="175:17361" data-name="Row divider" />
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center min-h-[56px] overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="175:17362" data-name="REQ-04 row">
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17363" data-name="Key cell">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="175:17364">
                      REQ-04
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[372px]" data-node-id="175:17365" data-name="Title cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="175:17366">
                      Import master data from Excel
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17367" data-name="Priority cell">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17368">
                      Medium
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[100px]" data-node-id="175:17369" data-name="Status cell">
                    <StatusChip className="bg-[var(--color\/warning-tint,#fbf1e2)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" status="In review" />
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[124px]" data-node-id="175:17371" data-name="Acceptance criteria cell">
                    <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="175:17372" data-name="Criteria present">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I175:17372;14:145" data-name="lucide-check">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I175:17372;14:148">
                        Yes
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[84px]" data-node-id="175:17375" data-name="Linked design cell">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17376">
                      –
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[80px]" data-node-id="175:17377" data-name="Linked tests cell">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17378">
                      –
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[112px]" data-node-id="175:17379" data-name="Coverage cell">
                    <CoverageChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" coverage="Not due yet" />
                  </div>
                </div>
                <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="175:17381" data-name="Row divider" />
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center min-h-[56px] overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="175:17382" data-name="REQ-05 row">
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17383" data-name="Key cell">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="175:17384">
                      REQ-05
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[372px]" data-node-id="175:17385" data-name="Title cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="175:17386">
                      Prevent duplicate department codes
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17387" data-name="Priority cell">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17388">
                      Medium
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[100px]" data-node-id="175:17389" data-name="Status cell">
                    <StatusChip className="bg-[var(--color\/warning-tint,#fbf1e2)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" status="In review" />
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[124px]" data-node-id="175:17391" data-name="Acceptance criteria cell">
                    <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="175:17392" data-name="Criteria present">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I175:17392;14:145" data-name="lucide-check">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I175:17392;14:148">
                        Yes
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[84px]" data-node-id="175:17395" data-name="Linked design cell">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17396">
                      –
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[80px]" data-node-id="175:17397" data-name="Linked tests cell">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17398">
                      –
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[112px]" data-node-id="175:17399" data-name="Coverage cell">
                    <CoverageChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" coverage="Not due yet" />
                  </div>
                </div>
                <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="175:17401" data-name="Row divider" />
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center min-h-[56px] overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="175:17402" data-name="REQ-06 row">
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17403" data-name="Key cell">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="175:17404">
                      REQ-06
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[372px]" data-node-id="175:17405" data-name="Title cell">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="175:17406">
                      Keep a change history of master data
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[72px]" data-node-id="175:17407" data-name="Priority cell">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17408">
                      Low
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[100px]" data-node-id="175:17409" data-name="Status cell">
                    <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="175:17410" data-name="Status · Draft">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I175:17410;14:30" data-name="lucide-circle">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCircle} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17410;14:32">
                        Draft
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[124px]" data-node-id="175:17411" data-name="Acceptance criteria cell">
                    <div className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="175:17412" data-name="Criteria missing">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I175:17412;14:150" data-name="lucide-octagon-alert">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideOctagonAlert} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I175:17412;14:154">
                        No
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[84px]" data-node-id="175:17415" data-name="Linked design cell">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17416">
                      –
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[80px]" data-node-id="175:17417" data-name="Linked tests cell">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="175:17418">
                      –
                    </p>
                  </div>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[112px]" data-node-id="175:17419" data-name="Coverage cell">
                    <CoverageChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" coverage="Not due yet" />
                  </div>
                </div>
                <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="175:17421" data-name="Row divider" />
                <div className="bg-[var(--color\/page,white)] content-stretch flex h-[56px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="175:17422" data-name="Register footer">
                  <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="I175:17422;36:1524" data-name="footer-count">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I175:17422;36:1525">
                      6 requirements
                    </p>
                  </div>
                  <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="I175:17422;36:1526" data-name="load-more">
                    <div className="absolute bg-[var(--color\/hover,#f0f0f0)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I175:17422;36:1526;14:353" data-name="linked-button-base" />
                    <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I175:17422;36:1526;14:355" data-name="button-content">
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/disabled,#8a8a8a)] whitespace-nowrap" data-node-id="I175:17422;36:1526;14:359">
                        Load more
                      </p>
                    </div>
                  </div>
                  <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="I175:17422;36:1534" data-name="footer-balance" />
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal items-center justify-between leading-[20px] not-italic overflow-clip relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="175:17423" data-name="footer">
            <p className="relative shrink-0" data-node-id="175:17424">
              SDLC Command Center
            </p>
            <p className="relative shrink-0" data-node-id="175:17425">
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
IMPORTANT: This design contains prototype interactions. You MUST get the interaction data (triggers, actions, destinations, and transitions) to faithfully recreate this design. IMMEDIATELY call the `get_interaction_context` tool with the same node ID and file key.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/303/media_0.png]