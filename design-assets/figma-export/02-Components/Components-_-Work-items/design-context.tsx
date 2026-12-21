const assetPathPrefix = "../../assets";
const imgLucideUser = `${assetPathPrefix}/0661f906ca8a9077.svg`;
const imgLucideEyeOff = `${assetPathPrefix}/803420655186d768.svg`;
const imgLucideFileText = `${assetPathPrefix}/b402739b6ada3547.svg`;
const imgLucideCheck = `${assetPathPrefix}/f076394b6efbd239.svg`;
const imgLucideEllipsisVertical = `${assetPathPrefix}/49320fe539d0d4bf.svg`;

type DeadlineRowProps = {
  className?: string;
  date?: string;
  module?: string;
  title?: string;
};

function DeadlineRow({ className, date = "TBD", module = "TBD", title = "TBD" }: DeadlineRowProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\\/16,16px)] items-center p-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/card,12px)] w-[660px]"} data-node-id="34:1356" data-name="deadline-row">
      <div className="content-stretch flex items-center overflow-clip relative shrink-0 w-[64px]" data-node-id="34:1357" data-name="deadline-date-block">
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="34:1358">
          {date}
        </p>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px not-italic overflow-clip relative" data-node-id="34:1359" data-name="deadline-details">
        <p className="font-['Inter:Regular'] font-normal leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="34:1360">
          {title}
        </p>
        <p className="font-['Inter:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="34:1361">
          {module}
        </p>
      </div>
    </div>
  );
}

type ActivityRowProps = {
  className?: string;
  event?: string;
  time?: string;
};

function ActivityRow({ className, event = "TBD", time = "TBD" }: ActivityRowProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\\/16,16px)] items-center p-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/card,12px)] w-[660px]"} data-node-id="34:1328" data-name="activity-row">
      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[32px]" data-node-id="34:1329" data-name="avatar">
        <div className="relative shrink-0 size-[20px]" data-node-id="34:1330" data-name="lucide-user">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
        </div>
      </div>
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="34:1333">
        {event}
      </p>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="34:1334">
        {time}
      </p>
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

type DocumentCardProps = {
  className?: string;
  date?: string;
  name?: string;
  uploader?: string;
  version?: string;
};

function DocumentCard({ className, date = "TBD", name = "TBD", uploader = "TBD", version = "v3" }: DocumentCardProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\\/16,16px)] items-center p-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/card,12px)] w-[660px]"} data-node-id="34:1099" data-name="document-card">
      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex h-[72px] items-center justify-center overflow-clip relative rounded-[var(--radius\/control,8px)] shrink-0 w-[96px]" data-node-id="34:1100" data-name="document-thumbnail">
        <div className="relative shrink-0 size-[20px]" data-node-id="34:1101" data-name="lucide-file-text">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideFileText} />
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/8,8px)] items-start min-w-px overflow-clip relative" data-node-id="34:1103" data-name="document-details">
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="34:1104">
          {name}
        </p>
        <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="34:1105" data-name="version-status-and-visibility">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="34:1106">
            {version}
          </p>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="34:1107">
            ·
          </p>
          <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] items-center overflow-clip px-[var(--space\/8,8px)] py-[var(--space\/4,4px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="34:1108" data-name="document-status">
            <div className="relative shrink-0 size-[16px]" data-node-id="34:1109" data-name="lucide-check">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="34:1112">
              Approved
            </p>
          </div>
          <VisibilityChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
        </div>
        <div className="[word-break:break-word] content-stretch flex font-['Inter:Medium'] font-medium gap-[var(--space\/4,4px)] items-center leading-[16px] not-italic overflow-clip relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] w-full whitespace-nowrap" data-node-id="34:1120" data-name="uploader-and-date">
          <p className="relative shrink-0" data-node-id="34:1121">
            {uploader}
          </p>
          <p className="relative shrink-0" data-node-id="34:1122">
            ·
          </p>
          <p className="relative shrink-0" data-node-id="34:1123">
            {date}
          </p>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-node-id="34:1124" data-name="document-menu">
        <div className="relative shrink-0 size-[20px]" data-node-id="34:1125" data-name="lucide-ellipsis-vertical">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideEllipsisVertical} />
        </div>
      </div>
    </div>
  );
}

export default function ComponentsWorkItems() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex flex-col gap-[var(--space\/48,48px)] items-start p-[var(--space\/48,48px)] relative size-full" data-node-id="34:570" data-name="Components / Work items">
      <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="34:571">
        Components / Work items
      </p>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="34:572" data-name="alert-card-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="34:573">
          Alert card
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="34:574" data-name="document-card-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="34:575">
          Document card
        </p>
        <DocumentCard className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[660px]" />
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="34:576" data-name="approval-card-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="34:577">
          Approval card
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="34:578" data-name="activity-row-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="34:579">
          Activity row
        </p>
        <ActivityRow className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[660px]" />
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="34:580" data-name="milestone-row-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="34:581">
          Milestone row
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="34:582" data-name="deadline-row-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="34:583">
          Deadline row
        </p>
        <DeadlineRow className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[660px]" />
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
These styles are contained in the design: h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/229/media_0.png]