const assetPathPrefix = "../../assets";
const imgLucideCircle = `${assetPathPrefix}/d9954409ee1a2f54.svg`;
const imgLucidePlus = `${assetPathPrefix}/48cdb57ac5186b1d.svg`;
const imgLucidePlus1 = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgLucideWifiOff = `${assetPathPrefix}/f9fe2f4e20866c15.svg`;
const imgLucideLockKeyhole = `${assetPathPrefix}/24773cf20b9e8e03.svg`;
const imgLucideOctagonAlert = `${assetPathPrefix}/4fac2f127e2c4260.svg`;
const imgLucideClipboardCheck = `${assetPathPrefix}/1208e133b92ea010.svg`;
const imgLucideCheck = `${assetPathPrefix}/66c97c7d1a1b02af.svg`;
const imgLucideClock = `${assetPathPrefix}/24fb3db07b783377.svg`;
const imgLucideOctagonAlert1 = `${assetPathPrefix}/8e0cc6ed79e328f4.svg`;
const imgLucideX = `${assetPathPrefix}/fd8a71f86f2a605c.svg`;
const imgLucideCheck1 = `${assetPathPrefix}/218c99f9983d16f6.svg`;

type StatusTbdProps = {
  className?: string;
  label?: string;
};

function StatusTbd({ className, label = "TBD" }: StatusTbdProps) {
  return (
    <div className={className || "bg-[var(--color\\/neutral-tint,#ededed)] border-[length:var(--border\\/width,1px)] border-[var(--color\\/neutral-tint,#ededed)] border-solid content-stretch flex gap-[var(--space\\/8,8px)] items-center p-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/chip,999px)]"} data-node-id="5:137" data-name="status-tbd">
      <div className="relative shrink-0 size-[20px]" data-node-id="5:138" data-name="lucide-circle">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCircle} />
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
  type?: "Key" | "Text";
};

function TableCell({ className, text = "TBD", type = "Key" }: TableCellProps) {
  const isText = type === "Text";
  return (
    <div className={className || `${String.raw`bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative `}${isText ? "w-[336px]" : "w-[96px]"}`} id={isText ? "node-36_1306" : "node-36_1304"}>
      {type === "Key" && (
        <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/secondary,#454545)] text-ellipsis whitespace-nowrap" data-node-id="36:1305">
          {text}
        </p>
      )}
      {isText && (
        <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="36:1307">
          {text}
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
  state?: "Default" | "Disabled";
  type?: "Primary" | "Secondary";
};

function Button({ className, iconM = null, label = "Button", leadingIcon = false, size = "M", state = "Default", type = "Primary" }: ButtonProps) {
  const isMAndDisabled = size === "M" && state === "Disabled";
  const isPrimaryAndMAndDefault = type === "Primary" && size === "M" && state === "Default";
  const isPrimaryAndMAndDisabled = type === "Primary" && size === "M" && state === "Disabled";
  const isSecondaryAndMAndDefault = type === "Secondary" && size === "M" && state === "Default";
  const isSecondaryAndMAndDisabled = type === "Secondary" && size === "M" && state === "Disabled";
  return (
    <div className={className || "content-stretch flex h-[40px] items-center justify-center px-[var(--space\\/16,16px)] relative rounded-[var(--radius\\/control,8px)] w-[160px]"} id={isSecondaryAndMAndDisabled ? "node-14_352" : isSecondaryAndMAndDefault ? "node-14_326" : isPrimaryAndMAndDisabled ? "node-14_258" : "node-14_232"}>
      <div className={`${String.raw`absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)] `}${isSecondaryAndMAndDefault ? String.raw`bg-[var(--color\/button-secondary,#e6e6e6)]` : isMAndDisabled ? String.raw`bg-[var(--color\/hover,#f0f0f0)]` : String.raw`bg-[var(--color\/ink,black)]`}`} id={isSecondaryAndMAndDisabled ? "node-14_353" : isSecondaryAndMAndDefault ? "node-14_327" : isPrimaryAndMAndDisabled ? "node-14_259" : "node-14_233"} data-name="linked-button-base" />
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" id={isSecondaryAndMAndDisabled ? "node-14_355" : isSecondaryAndMAndDefault ? "node-14_329" : isPrimaryAndMAndDisabled ? "node-14_261" : "node-14_235"} data-name="button-content">
        {size === "M" &&
          (state === "Disabled" || (type === "Secondary" && state === "Default")) &&
          leadingIcon &&
          (iconM || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="14:262" data-name="leading-icon">
              <div className="relative shrink-0 size-[20px]" data-node-id="I14:262;14:204" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus1} />
              </div>
            </div>
          ))}
        {isMAndDisabled && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/disabled,#8a8a8a)] whitespace-nowrap" data-node-id="14:265">
            {label}
          </p>
        )}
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
        {isSecondaryAndMAndDefault && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:333">
            {label}
          </p>
        )}
      </div>
    </div>
  );
}

type TooltipProps = {
  className?: string;
  label?: string;
};

function Tooltip({ className, label = "TBD" }: TooltipProps) {
  return (
    <div className={className || "bg-[var(--color\\/ink,black)] border border-[var(--color\\/ink,black)] border-solid content-stretch flex items-center max-w-[240px] px-[var(--space\\/8,8px)] py-[var(--space\\/4,4px)] relative rounded-[6px]"} data-node-id="36:2142" data-name="tooltip">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] max-w-[224px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/page,white)] whitespace-nowrap" data-node-id="36:2143">
        {label}
      </p>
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

export default function StatesPatterns() {
  return (
    <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex flex-col gap-[var(--space\/32,32px)] items-center py-[var(--space\/48,48px)] relative size-full" data-node-id="174:3155" data-name="States / Patterns / 1440">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-[1072px] whitespace-nowrap" data-node-id="174:3156" data-name="Overview heading">
        <p className="font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)]" data-node-id="174:3170">
          State patterns
        </p>
        <p className="font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="174:3171">
          Eight states for the same Requirements table.
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0" data-node-id="174:3157" data-name="State grid">
        <div className="content-stretch flex gap-[var(--space\/32,32px)] items-start overflow-clip relative shrink-0" data-node-id="174:3158" data-name="State row 1">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-[520px]" data-node-id="174:3159" data-name="Loading">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="174:3172">
              LOADING
            </p>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col h-[352px] items-start overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="174:3173" data-name="Requirements table card">
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center justify-between overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="174:3174" data-name="Requirements header">
                <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="174:3175">
                  Requirements
                </p>
              </div>
              <div className="bg-[var(--color\/section,#f7f7f7)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3176" data-name="Compact table columns">
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" data-node-id="174:3177" data-name="Key">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3177;36:1287">
                    Key
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3181" data-name="Requirement">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3181;36:1287">
                    Requirement
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3185" data-name="Coverage">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3185;36:1287">
                    Coverage
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="174:3189" data-name="Skeleton rows">
                <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/32,32px)] h-[48px] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="174:3190" data-name="Skeleton row 1">
                  <div className="bg-[var(--color\/hover,#f0f0f0)] h-[12px] relative rounded-[4px] shrink-0 w-[56px]" data-node-id="I174:3190;39:1247" data-name="key-placeholder" />
                  <div className="bg-[var(--color\/hover,#f0f0f0)] flex-[1_0_0] h-[12px] min-w-px relative rounded-[4px]" data-node-id="I174:3190;39:1248" data-name="name-placeholder" />
                  <div className="bg-[var(--color\/hover,#f0f0f0)] h-[12px] relative rounded-[4px] shrink-0 w-[96px]" data-node-id="I174:3190;39:1249" data-name="status-placeholder" />
                </div>
                <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/32,32px)] h-[48px] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="174:3196" data-name="Skeleton row 2">
                  <div className="bg-[var(--color\/hover,#f0f0f0)] h-[12px] relative rounded-[4px] shrink-0 w-[56px]" data-node-id="I174:3196;39:1247" data-name="key-placeholder" />
                  <div className="bg-[var(--color\/hover,#f0f0f0)] flex-[1_0_0] h-[12px] min-w-px relative rounded-[4px]" data-node-id="I174:3196;39:1248" data-name="name-placeholder" />
                  <div className="bg-[var(--color\/hover,#f0f0f0)] h-[12px] relative rounded-[4px] shrink-0 w-[96px]" data-node-id="I174:3196;39:1249" data-name="status-placeholder" />
                </div>
                <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/32,32px)] h-[48px] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="174:3202" data-name="Skeleton row 3">
                  <div className="bg-[var(--color\/hover,#f0f0f0)] h-[12px] relative rounded-[4px] shrink-0 w-[56px]" data-node-id="I174:3202;39:1247" data-name="key-placeholder" />
                  <div className="bg-[var(--color\/hover,#f0f0f0)] flex-[1_0_0] h-[12px] min-w-px relative rounded-[4px]" data-node-id="I174:3202;39:1248" data-name="name-placeholder" />
                  <div className="bg-[var(--color\/hover,#f0f0f0)] h-[12px] relative rounded-[4px] shrink-0 w-[96px]" data-node-id="I174:3202;39:1249" data-name="status-placeholder" />
                </div>
                <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/32,32px)] h-[48px] items-center px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" data-node-id="174:3208" data-name="Skeleton row 4">
                  <div className="bg-[var(--color\/hover,#f0f0f0)] h-[12px] relative rounded-[4px] shrink-0 w-[56px]" data-node-id="I174:3208;39:1247" data-name="key-placeholder" />
                  <div className="bg-[var(--color\/hover,#f0f0f0)] flex-[1_0_0] h-[12px] min-w-px relative rounded-[4px]" data-node-id="I174:3208;39:1248" data-name="name-placeholder" />
                  <div className="bg-[var(--color\/hover,#f0f0f0)] h-[12px] relative rounded-[4px] shrink-0 w-[96px]" data-node-id="I174:3208;39:1249" data-name="status-placeholder" />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-[520px]" data-node-id="174:3160" data-name="Empty">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="174:3214">
              EMPTY
            </p>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col h-[352px] items-start overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="174:3215" data-name="Requirements table card">
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center justify-between overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="174:3216" data-name="Requirements header">
                <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="174:3217">
                  Requirements
                </p>
              </div>
              <div className="bg-[var(--color\/section,#f7f7f7)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3218" data-name="Compact table columns">
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" data-node-id="174:3219" data-name="Key">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3219;36:1287">
                    Key
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3223" data-name="Requirement">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3223;36:1287">
                    Requirement
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3227" data-name="Coverage">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3227;36:1287">
                    Coverage
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px overflow-clip relative w-full" data-node-id="174:3231" data-name="Table state">
                <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/16,16px)] h-[240px] items-center justify-center p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[432px]" data-node-id="174:3232" data-name="Requirements empty state">
                  <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius\/chip,999px)] shrink-0 size-[64px]" data-node-id="I174:3232;39:1262" data-name="state-icon">
                    <div className="relative shrink-0 size-[48px]" data-node-id="I174:3232;39:1263" data-name="lucide-clipboard-check">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideClipboardCheck} />
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-col gap-[var(--space\/4,4px)] items-start not-italic overflow-clip relative shrink-0 text-center w-full" data-node-id="I174:3232;39:1265" data-name="state-copy">
                    <p className="font-['Inter:Medium'] font-medium leading-[28px] relative shrink-0 text-[20px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I174:3232;39:1266">
                      No requirements yet.
                    </p>
                    <p className="font-['Inter:Regular'] font-normal leading-[20px] relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I174:3232;39:1267">
                      Add a requirement to start tracking scope.
                    </p>
                  </div>
                  <div className="content-stretch flex flex-col gap-[var(--space\/4,4px)] items-center overflow-clip relative shrink-0" data-node-id="I174:3232;39:1268" data-name="state-action">
                    <div className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" data-node-id="I174:3232;39:1269" data-name="action-button">
                      <div className="absolute bg-[var(--color\/button-secondary,#e6e6e6)] content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)]" data-node-id="I174:3232;39:1269;14:327" data-name="linked-button-base" />
                      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="I174:3232;39:1269;14:329" data-name="button-content">
                        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="I174:3232;39:1269;14:333">
                          Add requirement
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--space\/32,32px)] items-start overflow-clip relative shrink-0" data-node-id="174:3161" data-name="State row 2">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-[520px]" data-node-id="174:3162" data-name="Error">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="174:3250">
              ERROR
            </p>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col h-[352px] items-start overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="174:3251" data-name="Requirements table card">
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center justify-between overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="174:3252" data-name="Requirements header">
                <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="174:3253">
                  Requirements
                </p>
              </div>
              <div className="bg-[var(--color\/section,#f7f7f7)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3254" data-name="Compact table columns">
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" data-node-id="174:3255" data-name="Key">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3255;36:1287">
                    Key
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3259" data-name="Requirement">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3259;36:1287">
                    Requirement
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3263" data-name="Coverage">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3263;36:1287">
                    Coverage
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px overflow-clip relative w-full" data-node-id="174:3267" data-name="Table state">
                <ErrorState className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/16,16px)] h-[240px] items-center justify-center p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[432px]" />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-[520px]" data-node-id="174:3163" data-name="Permission denied">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="174:3284">
              PERMISSION DENIED
            </p>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col h-[352px] items-start overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="174:3285" data-name="Requirements table card">
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center justify-between overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="174:3286" data-name="Requirements header">
                <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="174:3287">
                  Requirements
                </p>
              </div>
              <div className="bg-[var(--color\/section,#f7f7f7)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3288" data-name="Compact table columns">
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" data-node-id="174:3289" data-name="Key">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3289;36:1287">
                    Key
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3293" data-name="Requirement">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3293;36:1287">
                    Requirement
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3297" data-name="Coverage">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3297;36:1287">
                    Coverage
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-center justify-center min-h-px overflow-clip relative w-full" data-node-id="174:3301" data-name="Table state">
                <PermissionDenied className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/16,16px)] h-[240px] items-center justify-center p-[var(--space\/24,24px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-[432px]" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--space\/32,32px)] items-start overflow-clip relative shrink-0" data-node-id="174:3164" data-name="State row 3">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-[520px]" data-node-id="174:3165" data-name="Offline or stale">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="174:3312">
              OFFLINE OR STALE
            </p>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col h-[352px] items-start overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="174:3313" data-name="Requirements table card">
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center justify-between overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="174:3314" data-name="Requirements header">
                <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="174:3315">
                  Requirements
                </p>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="174:3316" data-name="Table actions">
                  <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[96px]" label="Bulk edit" state="Disabled" type="Secondary" />
                  <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[156px]" label="Add requirement" state="Disabled" />
                </div>
              </div>
              <OfflineOrStaleBanner className="bg-[var(--color\/warning-tint,#fbf1e2)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/16,16px)] items-center p-[var(--space\/16,16px)] relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" />
              <div className="bg-[var(--color\/section,#f7f7f7)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3343" data-name="Compact table columns">
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" data-node-id="174:3344" data-name="Key">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3344;36:1287">
                    Key
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3348" data-name="Requirement">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3348;36:1287">
                    Requirement
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3352" data-name="Coverage">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3352;36:1287">
                    Coverage
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="174:3356" data-name="Compact table rows">
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3357" data-name="REQ-01 · Maintain departments and codes">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" text="REQ-01" />
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" text="Maintain departments and codes" type="Text" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3362" data-name="Coverage · Covered">
                    <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I174:3362;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I174:3362;36:1309;14:145" data-name="lucide-check">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I174:3362;36:1309;14:148">
                        Covered
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3371" data-name="REQ-02 · Maintain batches for each academic year">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" text="REQ-02" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3374" data-name="Requirement">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I174:3374;36:1307">
                      Maintain batches for each academic year
                    </p>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3376" data-name="Coverage · Not due yet">
                    <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I174:3376;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I174:3376;36:1309;14:156" data-name="lucide-clock">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideClock} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I174:3376;36:1309;14:159">
                        Not due yet
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3385" data-name="REQ-03 · Store subjects and credits for each scheme">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" text="REQ-03" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3388" data-name="Requirement">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I174:3388;36:1307">
                      Store subjects and credits for each scheme
                    </p>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3390" data-name="Coverage · Gap">
                    <div className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I174:3390;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I174:3390;36:1309;14:150" data-name="lucide-octagon-alert">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideOctagonAlert1} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I174:3390;36:1309;14:154">
                        Gap
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-[520px]" data-node-id="174:3166" data-name="Read-only">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="174:3400">
              READ-ONLY
            </p>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col h-[352px] items-start overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="174:3401" data-name="Requirements table card">
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center justify-between overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="174:3402" data-name="Requirements header">
                <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="174:3403">
                  Requirements
                </p>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="174:3404" data-name="Table actions">
                  <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[96px]" label="Bulk edit" state="Disabled" type="Secondary" />
                  <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[156px]" label="Add requirement" state="Disabled" />
                </div>
              </div>
              <div className="content-stretch flex h-[32px] items-center justify-end overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="174:3421" data-name="Read-only tooltip anchor">
                <Tooltip className="bg-[var(--color\/ink,black)] border border-[var(--color\/ink,black)] border-solid content-stretch flex items-center max-w-[240px] px-[var(--space\/8,8px)] py-[var(--space\/4,4px)] relative rounded-[6px] shrink-0" label="Only project managers can edit" />
              </div>
              <div className="bg-[var(--color\/section,#f7f7f7)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3424" data-name="Compact table columns">
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" data-node-id="174:3425" data-name="Key">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3425;36:1287">
                    Key
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3429" data-name="Requirement">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3429;36:1287">
                    Requirement
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3433" data-name="Coverage">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3433;36:1287">
                    Coverage
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="174:3437" data-name="Compact table rows">
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3438" data-name="REQ-01 · Maintain departments and codes">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" text="REQ-01" />
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" text="Maintain departments and codes" type="Text" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3443" data-name="Coverage · Covered">
                    <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I174:3443;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I174:3443;36:1309;14:145" data-name="lucide-check">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I174:3443;36:1309;14:148">
                        Covered
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3452" data-name="REQ-02 · Maintain batches for each academic year">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" text="REQ-02" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3455" data-name="Requirement">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I174:3455;36:1307">
                      Maintain batches for each academic year
                    </p>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3457" data-name="Coverage · Not due yet">
                    <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I174:3457;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I174:3457;36:1309;14:156" data-name="lucide-clock">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideClock} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I174:3457;36:1309;14:159">
                        Not due yet
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3466" data-name="REQ-03 · Store subjects and credits for each scheme">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" text="REQ-03" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3469" data-name="Requirement">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I174:3469;36:1307">
                      Store subjects and credits for each scheme
                    </p>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3471" data-name="Coverage · Gap">
                    <div className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I174:3471;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I174:3471;36:1309;14:150" data-name="lucide-octagon-alert">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideOctagonAlert1} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I174:3471;36:1309;14:154">
                        Gap
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--space\/32,32px)] items-start overflow-clip relative shrink-0" data-node-id="174:3167" data-name="State row 4">
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-[520px]" data-node-id="174:3168" data-name="Conflict">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="174:3481">
              CONFLICT
            </p>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col h-[352px] items-start overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="174:3482" data-name="Requirements table card">
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center justify-between overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="174:3483" data-name="Requirements header">
                <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="174:3484">
                  Requirements
                </p>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="174:3485" data-name="Table actions">
                  <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[96px]" label="Bulk edit" type="Secondary" />
                  <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[156px]" label="Add requirement" />
                </div>
              </div>
              <div className="bg-[var(--color\/section,#f7f7f7)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3502" data-name="Compact table columns">
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" data-node-id="174:3503" data-name="Key">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3503;36:1287">
                    Key
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3507" data-name="Requirement">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3507;36:1287">
                    Requirement
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3511" data-name="Coverage">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3511;36:1287">
                    Coverage
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="174:3515" data-name="Compact table rows">
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3516" data-name="REQ-01 · Maintain departments and codes">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" text="REQ-01" />
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" text="Maintain departments and codes" type="Text" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3521" data-name="Coverage · Covered">
                    <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I174:3521;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I174:3521;36:1309;14:145" data-name="lucide-check">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I174:3521;36:1309;14:148">
                        Covered
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3530" data-name="REQ-02 · Maintain batches for each academic year">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" text="REQ-02" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3533" data-name="Requirement">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I174:3533;36:1307">
                      Maintain batches for each academic year
                    </p>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3535" data-name="Coverage · Not due yet">
                    <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I174:3535;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I174:3535;36:1309;14:156" data-name="lucide-clock">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideClock} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I174:3535;36:1309;14:159">
                        Not due yet
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3544" data-name="REQ-03 · Store subjects and credits for each scheme">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" text="REQ-03" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3547" data-name="Requirement">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I174:3547;36:1307">
                      Store subjects and credits for each scheme
                    </p>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3549" data-name="Coverage · Gap">
                    <div className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I174:3549;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I174:3549;36:1309;14:150" data-name="lucide-octagon-alert">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideOctagonAlert1} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I174:3549;36:1309;14:154">
                        Gap
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-[var(--color\/scrim,#00000066)] content-stretch flex h-[352px] items-center justify-center left-[-2px] overflow-clip top-[-2px] w-[520px]" data-node-id="174:3559" data-name="Conflict overlay">
                <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start px-[var(--space\/24,24px)] py-[var(--space\/32,32px)] relative rounded-[var(--radius\/dialog,16px)] shrink-0 w-[472px]" data-node-id="174:3560" data-name="Conflict dialog">
                  <div className="content-stretch flex gap-[var(--space\/16,16px)] items-center overflow-clip relative shrink-0 w-full" data-node-id="I174:3560;39:1313" data-name="dialog-heading">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Newsreader:SemiBold'] font-semibold leading-[40px] min-w-px relative text-[32px] text-[color:var(--color\/ink,black)]" data-node-id="I174:3560;39:1314">
                      Someone else changed this.
                    </p>
                    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-node-id="I174:3560;39:1315" data-name="close">
                      <div className="relative shrink-0 size-[20px]" data-node-id="I174:3560;39:1316" data-name="lucide-x">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideX} />
                      </div>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="I174:3560;39:1318">
                    Reload or review the differences.
                  </p>
                  <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center justify-end overflow-clip relative shrink-0 w-full" data-node-id="I174:3560;39:1319" data-name="dialog-footer">
                    <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" label="Review differences" type="Secondary" />
                    <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" label="Reload" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-[520px]" data-node-id="174:3169" data-name="Success">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="174:3588">
              SUCCESS
            </p>
            <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col h-[352px] items-start overflow-clip relative rounded-[var(--radius\/card,12px)] shrink-0 w-full" data-node-id="174:3589" data-name="Requirements table card">
              <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[56px] items-center justify-between overflow-clip px-[var(--space\/16,16px)] relative shrink-0 w-full" data-node-id="174:3590" data-name="Requirements header">
                <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[32px] relative shrink-0 text-[24px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="174:3591">
                  Requirements
                </p>
                <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" data-node-id="174:3592" data-name="Table actions">
                  <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[96px]" label="Bulk edit" type="Secondary" />
                  <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[156px]" label="Add requirement" />
                </div>
              </div>
              <div className="bg-[var(--color\/section,#f7f7f7)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3609" data-name="Compact table columns">
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" data-node-id="174:3610" data-name="Key">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3610;36:1287">
                    Key
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3614" data-name="Requirement">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3614;36:1287">
                    Requirement
                  </p>
                </div>
                <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3618" data-name="Coverage">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I174:3618;36:1287">
                    Coverage
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="174:3622" data-name="Compact table rows">
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3623" data-name="REQ-01 · Maintain departments and codes">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" text="REQ-01" />
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" text="Maintain departments and codes" type="Text" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3628" data-name="Coverage · Covered">
                    <div className="bg-[var(--color\/success-tint,#eaf2ed)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I174:3628;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I174:3628;36:1309;14:145" data-name="lucide-check">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/success-text,#3f6f55)] whitespace-nowrap" data-node-id="I174:3628;36:1309;14:148">
                        Covered
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3637" data-name="REQ-02 · Maintain batches for each academic year">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" text="REQ-02" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3640" data-name="Requirement">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I174:3640;36:1307">
                      Maintain batches for each academic year
                    </p>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3642" data-name="Coverage · Not due yet">
                    <div className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I174:3642;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I174:3642;36:1309;14:156" data-name="lucide-clock">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideClock} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="I174:3642;36:1309;14:159">
                        Not due yet
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex h-[48px] items-center overflow-clip relative shrink-0 w-full" data-node-id="174:3651" data-name="REQ-03 · Store subjects and credits for each scheme">
                  <TableCell className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[88px]" text="REQ-03" />
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[292px]" data-node-id="174:3654" data-name="Requirement">
                    <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="I174:3654;36:1307">
                      Store subjects and credits for each scheme
                    </p>
                  </div>
                  <div className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/8,8px)] h-[48px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[138px]" data-node-id="174:3656" data-name="Coverage · Gap">
                    <div className="bg-[var(--color\/danger-tint,#f8e7e8)] content-stretch flex gap-[var(--space\/4,4px)] h-[38px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" data-node-id="I174:3656;36:1309" data-name="status-chip">
                      <div className="relative shrink-0 size-[16px]" data-node-id="I174:3656;36:1309;14:150" data-name="lucide-octagon-alert">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideOctagonAlert1} />
                      </div>
                      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/danger-text,#b03a40)] whitespace-nowrap" data-node-id="I174:3656;36:1309;14:154">
                        Gap
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[56px] items-center left-[253px] px-[var(--space\/16,16px)] py-[var(--space\/8,8px)] rounded-[var(--radius\/card,12px)] top-[277px] w-[248px]" data-node-id="174:3666" data-name="Requirement saved toast">
                <div className="relative shrink-0 size-[20px]" data-node-id="I174:3666;36:2145" data-name="lucide-check">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideCheck1} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic overflow-hidden relative text-[14px] text-[color:var(--color\/ink,black)] text-ellipsis whitespace-nowrap" data-node-id="I174:3666;36:2148">
                  Requirement saved.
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
These styles are contained in the design: h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), ui-20: Font(family: "Inter", style: Medium, size: 20, weight: 500, lineHeight: 28, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## Type=Key
**Node ID:** 36:1304

Requirement keys use ui-14. Enable Tabular figures for numeric keys.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/330/media_0.png]