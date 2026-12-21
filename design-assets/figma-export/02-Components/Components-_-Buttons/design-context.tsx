const assetPathPrefix = "../../assets";
const imgLucidePlus = `${assetPathPrefix}/48cdb57ac5186b1d.svg`;
const imgLucidePlus1 = `${assetPathPrefix}/66bce32640b0a801.svg`;
const imgLucidePlus2 = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgLucidePlus3 = `${assetPathPrefix}/28bed23b91b9fa3b.svg`;
const imgLucideLoaderCircle = `${assetPathPrefix}/bd5176dd33c7d8c9.svg`;

type ButtonProps = {
  className?: string;
  iconM?: React.ReactNode | null;
  iconS?: React.ReactNode | null;
  label?: string;
  leadingIcon?: boolean;
  size?: "M" | "S";
  state?: "Default";
  type?: "Primary" | "Secondary" | "Ghost" | "Danger";
};

function Button({ className, iconM = null, iconS = null, label = "Button", leadingIcon = false, size = "M", state = "Default", type = "Primary" }: ButtonProps) {
  const isDangerAndMAndDefault = type === "Danger" && size === "M" && state === "Default";
  const isDangerAndSAndDefault = type === "Danger" && size === "S" && state === "Default";
  const isGhostAndMAndDefault = type === "Ghost" && size === "M" && state === "Default";
  const isGhostAndSAndDefault = type === "Ghost" && size === "S" && state === "Default";
  const isMAndDefaultAndIsPrimaryOrDanger = size === "M" && state === "Default" && ["Primary", "Danger"].includes(type);
  const isMAndDefaultAndIsSecondaryOrGhost = size === "M" && state === "Default" && ["Secondary", "Ghost"].includes(type);
  const isPrimaryAndSAndDefault = type === "Primary" && size === "S" && state === "Default";
  const isSAndDefaultAndIsPrimaryOrDanger = size === "S" && state === "Default" && ["Primary", "Danger"].includes(type);
  const isSAndDefaultAndIsSecondaryOrGhost = size === "S" && state === "Default" && ["Secondary", "Ghost"].includes(type);
  const isSecondaryAndMAndDefault = type === "Secondary" && size === "M" && state === "Default";
  const isSecondaryAndSAndDefault = type === "Secondary" && size === "S" && state === "Default";
  return (
    <div className={className || `${String.raw`content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] w-[160px] `}${size === "S" && state === "Default" ? "h-[32px] px-[12px]" : String.raw`h-[40px] px-[var(--space\/16,16px)]`}`} id={isDangerAndSAndDefault ? "node-14_561" : isDangerAndMAndDefault ? "node-14_514" : isGhostAndSAndDefault ? "node-14_467" : isGhostAndMAndDefault ? "node-14_420" : isSecondaryAndSAndDefault ? "node-14_373" : isSecondaryAndMAndDefault ? "node-14_326" : isPrimaryAndSAndDefault ? "node-14_279" : "node-14_232"}>
      <div className={`${String.raw`absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)] `}${type === "Danger" && state === "Default" ? String.raw`bg-[var(--color\/danger,#c0444a)]` : type === "Ghost" && state === "Default" ? "" : type === "Secondary" && state === "Default" ? String.raw`bg-[var(--color\/button-secondary,#e6e6e6)]` : String.raw`bg-[var(--color\/ink,black)]`}`} id={isDangerAndSAndDefault ? "node-14_562" : isDangerAndMAndDefault ? "node-14_515" : isGhostAndSAndDefault ? "node-14_468" : isGhostAndMAndDefault ? "node-14_421" : isSecondaryAndSAndDefault ? "node-14_374" : isSecondaryAndMAndDefault ? "node-14_327" : isPrimaryAndSAndDefault ? "node-14_280" : "node-14_233"} data-name="linked-button-base" />
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" id={isDangerAndSAndDefault ? "node-14_564" : isDangerAndMAndDefault ? "node-14_517" : isGhostAndSAndDefault ? "node-14_470" : isGhostAndMAndDefault ? "node-14_423" : isSecondaryAndSAndDefault ? "node-14_376" : isSecondaryAndMAndDefault ? "node-14_329" : isPrimaryAndSAndDefault ? "node-14_282" : "node-14_235"} data-name="button-content">
        {isMAndDefaultAndIsPrimaryOrDanger &&
          leadingIcon &&
          (iconM || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="14:236" data-name="leading-icon">
              <div className="relative shrink-0 size-[20px]" data-node-id="I14:236;14:204" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus} />
              </div>
            </div>
          ))}
        {isMAndDefaultAndIsPrimaryOrDanger && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/page,white)] whitespace-nowrap" data-node-id="14:239">
            {label}
          </p>
        )}
        {isSAndDefaultAndIsPrimaryOrDanger &&
          leadingIcon &&
          (iconS || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="14:283" data-name="leading-icon">
              <div className="relative shrink-0 size-[16px]" data-node-id="I14:283;14:207" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus1} />
              </div>
            </div>
          ))}
        {isSAndDefaultAndIsPrimaryOrDanger && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/page,white)] whitespace-nowrap" data-node-id="14:286">
            {label}
          </p>
        )}
        {isMAndDefaultAndIsSecondaryOrGhost &&
          leadingIcon &&
          (iconM || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-node-id="14:330" data-name="leading-icon">
              <div className="relative shrink-0 size-[20px]" data-node-id="I14:330;14:204" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus2} />
              </div>
            </div>
          ))}
        {isMAndDefaultAndIsSecondaryOrGhost && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:333">
            {label}
          </p>
        )}
        {isSAndDefaultAndIsSecondaryOrGhost &&
          leadingIcon &&
          (iconS || (
            <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" data-node-id="14:377" data-name="leading-icon">
              <div className="relative shrink-0 size-[16px]" data-node-id="I14:377;14:207" data-name="lucide-plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus3} />
              </div>
            </div>
          ))}
        {isSAndDefaultAndIsSecondaryOrGhost && (
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:380">
            {label}
          </p>
        )}
      </div>
    </div>
  );
}

function IconSpinner({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex items-center justify-center relative size-[16px]"} data-node-id="14:209" data-name="icon-spinner">
      <div className="relative shrink-0 size-[16px]" data-node-id="14:210" data-name="lucide-loader-circle">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideLoaderCircle} />
      </div>
    </div>
  );
}

function IconPlusS({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex items-center justify-center relative size-[16px]"} data-node-id="14:206" data-name="icon-plus-s">
      <div className="relative shrink-0 size-[16px]" data-node-id="14:207" data-name="lucide-plus">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus3} />
      </div>
    </div>
  );
}

function IconPlusM({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex items-center justify-center relative size-[20px]"} data-node-id="14:203" data-name="icon-plus-m">
      <div className="relative shrink-0 size-[20px]" data-node-id="14:204" data-name="lucide-plus">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucidePlus2} />
      </div>
    </div>
  );
}

export default function ComponentsButtons() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex flex-col gap-[var(--space\/48,48px)] items-start p-[var(--space\/48,48px)] relative size-full" data-node-id="14:22" data-name="Components / Buttons">
      <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:23">
        Components / Buttons
      </p>
      <div className="content-stretch flex gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="14:202" data-name="button-icons">
        <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0" data-node-id="14:607" data-name="icon-plus-m-sample">
          <IconPlusM className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:608">
            M / 20px
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0" data-node-id="14:609" data-name="icon-plus-s-sample">
          <IconPlusS className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:610">
            S / 16px
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0" data-node-id="14:611" data-name="icon-spinner-sample">
          <IconSpinner className="content-stretch flex items-center justify-center relative shrink-0 size-[16px]" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:612">
            Loading / 16px
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="14:212" data-name="button-variants">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:213">
          Button
        </p>
        <div className="content-stretch flex gap-[var(--space\/32,32px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="14:214" data-name="state-column-labels">
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[160px]" data-node-id="14:215" data-name="type-size-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:216">
              Type / Size
            </p>
          </div>
          <div className="content-stretch flex gap-[var(--space\/48,48px)] items-start overflow-clip p-[var(--space\/8,8px)] relative shrink-0" data-node-id="14:217" data-name="states">
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[160px]" data-node-id="14:218" data-name="label-default">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:219">
                Default
              </p>
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[160px]" data-node-id="14:220" data-name="label-hover">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:221">
                Hover
              </p>
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[160px]" data-node-id="14:222" data-name="label-focus">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:223">
                Focus
              </p>
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[160px]" data-node-id="14:224" data-name="label-disabled">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:225">
                Disabled
              </p>
            </div>
            <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[160px]" data-node-id="14:226" data-name="label-loading">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:227">
                Loading
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--space\/32,32px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="14:228" data-name="button-matrix">
          <div className="content-stretch flex flex-col gap-[var(--space\/32,32px)] items-start overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-[160px]" data-node-id="14:229" data-name="type-size-row-labels">
            <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="14:230" data-name="row-primary-m">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:231">
                Primary / M
              </p>
            </div>
            <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="14:277" data-name="row-primary-s">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:278">
                Primary / S
              </p>
            </div>
            <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="14:324" data-name="row-secondary-m">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:325">
                Secondary / M
              </p>
            </div>
            <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="14:371" data-name="row-secondary-s">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:372">
                Secondary / S
              </p>
            </div>
            <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="14:418" data-name="row-ghost-m">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:419">
                Ghost / M
              </p>
            </div>
            <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="14:465" data-name="row-ghost-s">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:466">
                Ghost / S
              </p>
            </div>
            <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="14:512" data-name="row-danger-m">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:513">
                Danger / M
              </p>
            </div>
            <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="14:559" data-name="row-danger-s">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:560">
                Danger / S
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="14:613" data-name="leading-icon-examples">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:614">
          Leading icon / Default
        </p>
        <div className="content-stretch flex gap-[var(--space\/48,48px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="14:615" data-name="leading-icons-m">
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[144px]" data-node-id="14:616" data-name="size-label">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:617">
              M
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0" data-node-id="14:618" data-name="example-primary-m">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:619">
              Primary
            </p>
            <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" leadingIcon />
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0" data-node-id="14:630" data-name="example-secondary-m">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:631">
              Secondary
            </p>
            <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" leadingIcon type="Secondary" />
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0" data-node-id="14:642" data-name="example-ghost-m">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:643">
              Ghost
            </p>
            <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" leadingIcon type="Ghost" />
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0" data-node-id="14:654" data-name="example-danger-m">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:655">
              Danger
            </p>
            <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" leadingIcon type="Danger" />
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--space\/48,48px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="14:666" data-name="leading-icons-s">
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[144px]" data-node-id="14:667" data-name="size-label">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:668">
              S
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0" data-node-id="14:669" data-name="example-primary-s">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:670">
              Primary
            </p>
            <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" leadingIcon size="S" />
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0" data-node-id="14:681" data-name="example-secondary-s">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:682">
              Secondary
            </p>
            <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" leadingIcon size="S" type="Secondary" />
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0" data-node-id="14:693" data-name="example-ghost-s">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:694">
              Ghost
            </p>
            <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" leadingIcon size="S" type="Ghost" />
          </div>
          <div className="content-stretch flex flex-col gap-[var(--space\/16,16px)] items-start overflow-clip relative shrink-0" data-node-id="14:705" data-name="example-danger-s">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:706">
              Danger
            </p>
            <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" leadingIcon size="S" type="Danger" />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="14:717" data-name="icon-only-variants">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="14:718">
          Icon-only buttons
        </p>
        <div className="content-stretch flex gap-[var(--space\/32,32px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="14:719" data-name="icon-state-column-labels">
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[160px]" data-node-id="14:720" data-name="icon-type-size-label">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:721">
              Type / Size
            </p>
          </div>
          <div className="content-stretch flex gap-[var(--space\/48,48px)] items-start p-[var(--space\/8,8px)] relative shrink-0" data-node-id="14:722" data-name="icon-states">
            <div className="content-stretch flex items-start justify-center relative shrink-0 w-[40px]" data-node-id="14:723" data-name="label-default">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:724">
                Default
              </p>
            </div>
            <div className="content-stretch flex items-start justify-center relative shrink-0 w-[40px]" data-node-id="14:725" data-name="label-hover">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:726">
                Hover
              </p>
            </div>
            <div className="content-stretch flex items-start justify-center relative shrink-0 w-[40px]" data-node-id="14:727" data-name="label-focus">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:728">
                Focus
              </p>
            </div>
            <div className="content-stretch flex items-start justify-center relative shrink-0 w-[40px]" data-node-id="14:729" data-name="label-disabled">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:730">
                Disabled
              </p>
            </div>
            <div className="content-stretch flex items-start justify-center relative shrink-0 w-[40px]" data-node-id="14:731" data-name="label-loading">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:732">
                Loading
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--space\/32,32px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="14:733" data-name="icon-only-matrix">
          <div className="content-stretch flex flex-col gap-[var(--space\/32,32px)] items-start overflow-clip p-[var(--space\/8,8px)] relative shrink-0 w-[160px]" data-node-id="14:734" data-name="icon-type-size-row-labels">
            <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="14:735" data-name="icon-row-secondary-m">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:736">
                Secondary / M
              </p>
            </div>
            <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="14:772" data-name="icon-row-secondary-s">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:773">
                Secondary / S
              </p>
            </div>
            <div className="content-stretch flex h-[40px] items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="14:809" data-name="icon-row-ghost-m">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:810">
                Ghost / M
              </p>
            </div>
            <div className="content-stretch flex h-[32px] items-center overflow-clip relative shrink-0 w-[144px]" data-node-id="14:846" data-name="icon-row-ghost-s">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:847">
                Ghost / S
              </p>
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
These styles are contained in the design: h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/222/media_0.png]