const assetPathPrefix = "../../assets";
const imgLucideUser = `${assetPathPrefix}/63f0adaec6f83247.svg`;

type RoleChipProps = {
  className?: string;
  role?: "Developer";
};

function RoleChip({ className, role = "Developer" }: RoleChipProps) {
  return (
    <div className={className || "bg-[var(--color\\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/chip,999px)]"} data-node-id="14:116">
      <div className="relative shrink-0 size-[16px]" data-node-id="14:117" data-name="lucide-user">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:120">
        Developer
      </p>
    </div>
  );
}

type AvatarProps = {
  className?: string;
  initials?: string;
  size?: "24" | "40";
  state?: "Default";
};

function Avatar({ className, initials = "TB", size = "24", state = "Default" }: AvatarProps) {
  const isDefaultAnd40 = state === "Default" && size === "40";
  return (
    <div className={className || `${String.raw`bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] `}${isDefaultAnd40 ? "size-[40px]" : "size-[24px]"}`} id={isDefaultAnd40 ? "node-39_1351" : "node-39_1347"}>
      {state === "Default" && size === "24" && (
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1348">
          {initials}
        </p>
      )}
      {isDefaultAnd40 && (
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1352">
          {initials}
        </p>
      )}
    </div>
  );
}

type MemberRowProps = {
  className?: string;
  name?: string;
  phaseInvolvement?: string;
};

function MemberRow({ className, name = "TBD", phaseInvolvement = "TBD" }: MemberRowProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\\/16,16px)] items-center p-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/card,12px)] w-[660px]"} data-node-id="39:1407" data-name="member-row">
      <Avatar className="bg-[var(--color\/border,#e6e6e6)] content-stretch flex items-center justify-center relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[40px]" size="40" />
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[var(--space\/4,4px)] items-start min-w-px overflow-clip relative" data-node-id="39:1410" data-name="member-details">
        <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="39:1411" data-name="member-name-and-role">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1412">
            {name}
          </p>
          <RoleChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
        </div>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="39:1418">
          {phaseInvolvement}
        </p>
      </div>
    </div>
  );
}

export default function ComponentsPeopleAndFiles() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex flex-col gap-[var(--space\/48,48px)] items-start p-[var(--space\/48,48px)] relative size-full" data-node-id="39:1216" data-name="Components / People and files">
      <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1217">
        Components / People and files
      </p>
      <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="39:1218" data-name="avatar-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1219">
          Avatar
        </p>
        <div className="content-stretch flex gap-[var(--space\/24,24px)] items-center overflow-clip relative shrink-0" data-node-id="39:1360" data-name="example-labels">
          <div className="content-stretch flex h-[16px] items-center overflow-clip relative shrink-0 w-[24px]" data-node-id="39:1361" data-name="size-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1362">
              24
            </p>
          </div>
          <div className="content-stretch flex h-[16px] items-center overflow-clip relative shrink-0 w-[32px]" data-node-id="39:1363" data-name="size-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1364">
              32
            </p>
          </div>
          <div className="content-stretch flex h-[16px] items-center overflow-clip relative shrink-0 w-[40px]" data-node-id="39:1365" data-name="size-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1366">
              40
            </p>
          </div>
          <div className="content-stretch flex h-[16px] items-center overflow-clip relative shrink-0 w-[24px]" data-node-id="39:1367" data-name="size-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1368">
              24
            </p>
          </div>
          <div className="content-stretch flex h-[16px] items-center overflow-clip relative shrink-0 w-[32px]" data-node-id="39:1369" data-name="size-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1370">
              32
            </p>
          </div>
          <div className="content-stretch flex h-[16px] items-center overflow-clip relative shrink-0 w-[40px]" data-node-id="39:1371" data-name="size-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1372">
              40
            </p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1373">
            Default / Former member
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="39:1220" data-name="avatar-group-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1221">
          Avatar group
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="39:1222" data-name="member-row-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1223">
          Member row
        </p>
        <MemberRow className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[660px]" />
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="39:1224" data-name="file-thumbnail-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1225">
          File thumbnail
        </p>
        <div className="content-stretch flex gap-[var(--space\/24,24px)] items-center overflow-clip relative shrink-0" data-node-id="39:1419" data-name="file-type-labels">
          <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[96px]" data-node-id="39:1420" data-name="file-type-label">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="39:1421">
              Image
            </p>
          </div>
          <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[96px]" data-node-id="39:1427" data-name="file-type-label">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="39:1428">
              PDF
            </p>
          </div>
          <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[96px]" data-node-id="39:1432" data-name="file-type-label">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="39:1433">
              DOCX
            </p>
          </div>
          <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[96px]" data-node-id="39:1437" data-name="file-type-label">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="39:1438">
              Markdown
            </p>
          </div>
          <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[96px]" data-node-id="39:1442" data-name="file-type-label">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="39:1443">
              ZIP
            </p>
          </div>
          <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[96px]" data-node-id="39:1448" data-name="file-type-label">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="39:1449">
              Figma link
            </p>
          </div>
          <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[96px]" data-node-id="39:1453" data-name="file-type-label">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[16px] min-w-px not-italic relative text-[12px] text-[color:var(--color\/secondary,#454545)]" data-node-id="39:1454">
              Environment link
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="39:1226" data-name="upload-row-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1227">
          Upload row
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
These styles are contained in the design: h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/234/media_0.png]