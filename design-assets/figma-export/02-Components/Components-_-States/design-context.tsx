const assetPathPrefix = "../../assets";
const imgLucidePlus = `${assetPathPrefix}/48cdb57ac5186b1d.svg`;
const imgLucidePlus1 = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgLucideX = `${assetPathPrefix}/f8e991bb336fde15.svg`;
const imgLucideWifiOff = `${assetPathPrefix}/f9fe2f4e20866c15.svg`;
const imgLucideLockKeyhole = `${assetPathPrefix}/24773cf20b9e8e03.svg`;
const imgLucideOctagonAlert = `${assetPathPrefix}/4fac2f127e2c4260.svg`;
const imgLucideClipboardCheck = `${assetPathPrefix}/1208e133b92ea010.svg`;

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

type ConflictDialogProps = {
  className?: string;
  description?: string;
  title?: string;
};

function ConflictDialog({ className, description = "Reload to see their changes or review the differences.", title = "Someone else changed this." }: ConflictDialogProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\\/24,24px)] items-start p-[var(--space\\/32,32px)] relative rounded-[var(--radius\\/dialog,16px)] w-[560px]"} data-node-id="39:1312" data-name="conflict-dialog">
      <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="39:1313" data-name="dialog-heading">
        <p className="[word-break:break-word] flex-[1_0_0] font-['Newsreader:SemiBold'] font-semibold leading-[40px] min-w-px relative text-[32px] text-[color:var(--color\/ink,black)]" data-node-id="39:1314">
          {title}
        </p>
        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-node-id="39:1315" data-name="close">
          <div className="relative shrink-0 size-[20px]" data-node-id="39:1316" data-name="lucide-x">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideX} />
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="39:1318">
        {description}
      </p>
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center justify-end overflow-clip relative shrink-0 w-full" data-node-id="39:1319" data-name="dialog-footer">
        <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" label="Review differences" type="Secondary" />
        <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" label="Reload" />
      </div>
    </div>
  );
}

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

type OfflineOrStaleBannerProps = {
  className?: string;
  message?: string;
};

function OfflineOrStaleBanner({ className, message = "Showing saved data. Last updated 10 minutes ago." }: OfflineOrStaleBannerProps) {
  return (
    <div className={className || "bg-[var(--color\\/warning-tint,#fbf1e2)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\\/16,16px)] items-center p-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/card,12px)] w-[1344px]"} data-node-id="39:1305" data-name="offline-or-stale-banner">
      <div className="relative shrink-0 size-[20px]" data-node-id="39:1306" data-name="lucide-wifi-off">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideWifiOff} />
      </div>
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="39:1308">
        {message}
      </p>
      <ButtonGhost className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/page,white)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center justify-center p-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Retry" />
    </div>
  );
}

type PermissionDeniedProps = {
  className?: string;
  description?: string;
  title?: string;
};

function PermissionDenied({ className, description = "Ask a project manager if you need it.", title = "You don't have access to this." }: PermissionDeniedProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\\/16,16px)] h-[240px] items-center justify-center p-[var(--space\\/24,24px)] relative rounded-[var(--radius\\/card,12px)] w-[432px]"} data-node-id="39:1295" data-name="permission-denied">
      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[64px]" data-node-id="39:1296" data-name="state-icon">
        <div className="relative shrink-0 size-[24px]" data-node-id="39:1297" data-name="lucide-lock-keyhole">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLockKeyhole} />
        </div>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start not-italic overflow-clip relative shrink-0 text-center w-full" data-node-id="39:1299" data-name="state-copy">
        <p className="font-['Inter:Medium'] font-medium leading-[28px] relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] w-full" data-node-id="39:1300">
          {title}
        </p>
        <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="39:1301">
          {description}
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0" data-node-id="39:1302" data-name="state-action">
        <ButtonGhost className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/page,white)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center justify-center p-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Go back" />
      </div>
    </div>
  );
}

type ErrorStateProps = {
  className?: string;
  requestId?: string;
  title?: string;
};

function ErrorState({ className, requestId = "Request ID: TBD", title = "Something went wrong." }: ErrorStateProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\\/16,16px)] h-[240px] items-center justify-center p-[var(--space\\/24,24px)] relative rounded-[var(--radius\\/card,12px)] w-[432px]"} data-node-id="39:1277" data-name="error-state">
      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[64px]" data-node-id="39:1278" data-name="state-icon">
        <div className="relative shrink-0 size-[24px]" data-node-id="39:1279" data-name="lucide-octagon-alert">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideOctagonAlert} />
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="39:1283" data-name="state-copy">
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[28px] not-italic relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] text-center w-full" data-node-id="39:1284">
          {title}
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0" data-node-id="39:1285" data-name="state-action">
        <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" label="Try again" type="Secondary" />
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1294">
          {requestId}
        </p>
      </div>
    </div>
  );
}

type EmptyStateProps = {
  className?: string;
  description?: string;
  showAction?: boolean;
  title?: string;
};

function EmptyState({ className, description = "Link tests to requirements to see coverage.", showAction = true, title = "No test cases yet." }: EmptyStateProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border border-[var(--color\\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\\/16,16px)] h-[240px] items-center justify-center p-[var(--space\\/24,24px)] relative rounded-[var(--radius\\/card,12px)] w-[432px]"} data-node-id="39:1261" data-name="empty-state">
      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[64px]" data-node-id="39:1262" data-name="state-icon">
        <div className="relative shrink-0 size-[48px]" data-node-id="39:1263" data-name="lucide-clipboard-check">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideClipboardCheck} />
        </div>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start not-italic overflow-clip relative shrink-0 text-center w-full" data-node-id="39:1265" data-name="state-copy">
        <p className="font-['Inter:Medium'] font-medium leading-[28px] relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] w-full" data-node-id="39:1266">
          {title}
        </p>
        <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="39:1267">
          {description}
        </p>
      </div>
      {showAction && (
        <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0" data-node-id="39:1268" data-name="state-action">
          <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" label="TBD" type="Secondary" />
        </div>
      )}
    </div>
  );
}

export default function ComponentsStates() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex flex-col gap-[var(--space\/48,48px)] items-start p-[var(--space\/48,48px)] relative size-full" data-node-id="39:1204" data-name="Components / States">
      <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1205">
        Components / States
      </p>
      <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="39:1206" data-name="skeleton-blocks-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1207">
          Skeleton blocks
        </p>
        <div className="content-stretch flex gap-[var(--space\/24,24px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="39:1228" data-name="example-labels">
          <div className="content-stretch flex h-[20px] items-center overflow-clip relative shrink-0 w-[184px]" data-node-id="39:1229" data-name="example-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1230">
              Text line
            </p>
          </div>
          <div className="content-stretch flex h-[20px] items-center overflow-clip relative shrink-0 w-[208px]" data-node-id="39:1231" data-name="example-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1232">
              Title line
            </p>
          </div>
          <div className="content-stretch flex h-[20px] items-center overflow-clip relative shrink-0 w-[320px]" data-node-id="39:1233" data-name="example-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1234">
              Card
            </p>
          </div>
          <div className="content-stretch flex h-[20px] items-center overflow-clip relative shrink-0 w-[560px]" data-node-id="39:1235" data-name="example-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1236">
              Table row
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="39:1208" data-name="feedback-states-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1209">
          Feedback states
        </p>
        <div className="content-stretch flex gap-[var(--space\/24,24px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="39:1253" data-name="example-labels">
          <div className="content-stretch flex h-[20px] items-center overflow-clip relative shrink-0 w-[432px]" data-node-id="39:1254" data-name="example-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1255">
              Empty state
            </p>
          </div>
          <div className="content-stretch flex h-[20px] items-center overflow-clip relative shrink-0 w-[432px]" data-node-id="39:1256" data-name="example-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1257">
              Error state
            </p>
          </div>
          <div className="content-stretch flex h-[20px] items-center overflow-clip relative shrink-0 w-[432px]" data-node-id="39:1258" data-name="example-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="39:1259">
              Permission denied
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--space\/24,24px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="39:1260" data-name="feedback-examples">
          <EmptyState className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/16,16px)] h-[240px] items-center justify-center p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[432px]" />
          <ErrorState className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/16,16px)] h-[240px] items-center justify-center p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[432px]" />
          <PermissionDenied className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/16,16px)] h-[240px] items-center justify-center p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[432px]" />
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="39:1210" data-name="offline-or-stale-banner-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1211">
          Offline or stale banner
        </p>
        <OfflineOrStaleBanner className="bg-[var(--color\/warning-tint,#fbf1e2)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" />
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="39:1212" data-name="conflict-dialog-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1213">
          Conflict dialog
        </p>
        <div className="bg-[var(--color\/scrim,#00000066)] content-stretch flex items-center justify-center overflow-clip p-[var(--space\/32,32px)] relative shrink-0 w-full" data-node-id="39:1311" data-name="conflict-scrim">
          <ConflictDialog className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start p-[var(--space\/32,32px)] relative rounded-[var(--radius\/dialog,16px)] shrink-0 w-[560px]" />
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="39:1214" data-name="archived-banner-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="39:1215">
          Archived banner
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
These styles are contained in the design: h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), ui-20: Font(family: "Inter", style: Medium, size: 20, weight: 500, lineHeight: 28, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## archived-banner
**Node ID:** 39:1346

Only the Project manager variant shows the Restore action.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/233/media_0.png]