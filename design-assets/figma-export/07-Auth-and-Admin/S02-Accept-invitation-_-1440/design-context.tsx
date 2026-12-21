const assetPathPrefix = "../../assets";
const imgLucidePlus = `${assetPathPrefix}/48cdb57ac5186b1d.svg`;
const imgLucidePlus1 = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgLucidePlus2 = `${assetPathPrefix}/28bed23b91b9fa3b.svg`;
const imgLucideUser = `${assetPathPrefix}/63f0adaec6f83247.svg`;

type ButtonProps = {
  className?: string;
  iconM?: React.ReactNode | null;
  iconS?: React.ReactNode | null;
  label?: string;
  leadingIcon?: boolean;
  size?: "M" | "S";
  state?: "Default";
  type?: "Primary" | "Secondary" | "Ghost";
};

function Button({ className, iconM = null, iconS = null, label = "Button", leadingIcon = false, size = "M", state = "Default", type = "Primary" }: ButtonProps) {
  const isGhostAndSAndDefault = type === "Ghost" && size === "S" && state === "Default";
  const isPrimaryAndMAndDefault = type === "Primary" && size === "M" && state === "Default";
  const isSecondaryAndMAndDefault = type === "Secondary" && size === "M" && state === "Default";
  return (
    <div className={className || `${String.raw`content-stretch flex items-center justify-center relative rounded-[var(--radius\/control,8px)] w-[160px] `}${isGhostAndSAndDefault ? "h-[32px] px-[12px]" : String.raw`h-[40px] px-[var(--space\/16,16px)]`}`} id={isGhostAndSAndDefault ? "node-14_467" : isSecondaryAndMAndDefault ? "node-14_326" : "node-14_232"}>
      <div className={`${String.raw`absolute content-stretch flex gap-[var(--space\/8,8px)] inset-0 items-center justify-center p-[var(--space\/0,0px)] rounded-[var(--radius\/control,8px)] `}${isGhostAndSAndDefault ? "" : isSecondaryAndMAndDefault ? String.raw`bg-[var(--color\/button-secondary,#e6e6e6)]` : String.raw`bg-[var(--color\/ink,black)]`}`} id={isGhostAndSAndDefault ? "node-14_468" : isSecondaryAndMAndDefault ? "node-14_327" : "node-14_233"} data-name="linked-button-base" />
      <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip relative shrink-0" id={isGhostAndSAndDefault ? "node-14_470" : isSecondaryAndMAndDefault ? "node-14_329" : "node-14_235"} data-name="button-content">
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

type RoleChipProps = {
  className?: string;
  role?: "Client Approver";
};

function RoleChip({ className, role = "Client Approver" }: RoleChipProps) {
  return (
    <div className={className || "bg-[var(--color\\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\\/4,4px)] h-[24px] items-center px-[var(--space\\/8,8px)] relative rounded-[var(--radius\\/chip,999px)]"} data-node-id="14:131">
      <div className="relative shrink-0 size-[16px]" data-node-id="14:132" data-name="lucide-user">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideUser} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="14:135">
        Client Approver
      </p>
    </div>
  );
}

export default function S02AcceptInvitation() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex items-start relative size-full" data-node-id="151:5863" data-name="S02 Accept invitation / 1440">
      <div className="[word-break:break-word] bg-[var(--color\/page,white)] content-stretch flex flex-col h-full items-start justify-center overflow-clip px-[72px] relative shrink-0 w-[720px]" data-node-id="151:5864" data-name="Brand and introduction">
        <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:5865" data-name="Sign-in introduction">
          <p className="font-['Newsreader:SemiBold'] font-semibold leading-[72px] relative shrink-0 text-[64px] text-[color:var(--color\/ink,black)] w-full" data-node-id="151:5866">
            Every phase, in plain sight.
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[24px] max-w-[448px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/secondary,#454545)] w-full" data-node-id="151:5867">
            Follow progress, approvals and risks across every phase of your project.
          </p>
        </div>
        <p className="absolute font-['Newsreader:SemiBold'] font-semibold leading-[32px] left-[72px] text-[24px] text-[color:var(--color\/success,#5a8a6e)] top-[48px] whitespace-nowrap" data-node-id="151:5868">
          SDLC Command Center
        </p>
      </div>
      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex flex-col h-full items-center justify-center overflow-clip relative shrink-0 w-[720px]" data-node-id="151:5869" data-name="Authentication section">
        <div className="bg-[var(--color\/page,white)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col gap-[20px] items-start overflow-clip p-[32px] relative rounded-[16px] shrink-0 w-[440px]" data-node-id="151:5870" data-name="Accept invitation card">
          <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="151:5871">{`You've been invited.`}</p>
          <div className="bg-[var(--color\/section,#f7f7f7)] border border-[var(--color\/border,#e6e6e6)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[8px] shrink-0 w-full" data-node-id="151:5892" data-name="Invitation details">
            <div className="content-stretch flex gap-[12px] items-center min-h-[38px] overflow-clip px-[12px] py-[8px] relative shrink-0 w-full" data-node-id="151:5893" data-name="Project detail">
              <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[90px]" data-node-id="151:5894" data-name="Project label">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="151:5895">
                  Project
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="151:5896">
                Result Analysis Portal
              </p>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="151:5897" data-name="Detail divider" />
            <div className="content-stretch flex gap-[12px] items-center min-h-[38px] overflow-clip px-[12px] py-[8px] relative shrink-0 w-full" data-node-id="151:5898" data-name="Role detail">
              <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[90px]" data-node-id="151:5899" data-name="Role label">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="151:5900">
                  Role
                </p>
              </div>
              <RoleChip className="bg-[var(--color\/neutral-tint,#ededed)] content-stretch flex gap-[var(--space\/4,4px)] h-[24px] items-center px-[var(--space\/8,8px)] relative rounded-[var(--radius\/chip,999px)] shrink-0" />
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="151:5910" data-name="Detail divider" />
            <div className="content-stretch flex gap-[12px] items-center min-h-[38px] overflow-clip px-[12px] py-[8px] relative shrink-0 w-full" data-node-id="151:5911" data-name="Invited by detail">
              <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[90px]" data-node-id="151:5912" data-name="Invited by label">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="151:5913">
                  Invited by
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="151:5914">
                Meera Iyer
              </p>
            </div>
            <div className="bg-[var(--color\/border,#e6e6e6)] h-px relative shrink-0 w-full" data-node-id="151:5915" data-name="Detail divider" />
            <div className="content-stretch flex gap-[12px] items-center min-h-[38px] overflow-clip px-[12px] py-[8px] relative shrink-0 w-full" data-node-id="151:5916" data-name="Expires detail">
              <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[90px]" data-node-id="151:5917" data-name="Expires label">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="151:5918">
                  Expires
                </p>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/ink,black)]" data-node-id="151:5919">
                Dec 15
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:5872" data-name="Single sign-on options">
            <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" label="Continue with Google" type="Secondary" />
            <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" label="Continue with Microsoft" type="Secondary" />
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="151:5875" data-name="Email sign-in divider">
            <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-px min-w-px relative" data-node-id="151:5876" data-name="Divider rule" />
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="151:5877">
              or
            </p>
            <div className="bg-[var(--color\/border,#e6e6e6)] flex-[1_0_0] h-px min-w-px relative" data-node-id="151:5878" data-name="Divider rule" />
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="151:5879" data-name="Email sign-in form">
            <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-full" data-node-id="151:5880" data-name="Email field">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I151:5880;18:527">
                Email
              </p>
              <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I151:5880;18:528" data-name="control">
                <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I151:5880;18:529" data-name="linked-control">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I151:5880;18:529;5:109">
                    ​
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-full" data-node-id="151:5881" data-name="Password field">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-[color:var(--color\/ink,black)] w-full" data-node-id="I151:5881;18:527">
                Password
              </p>
              <div className="content-stretch flex h-[40px] items-start relative shrink-0 w-full" data-node-id="I151:5881;18:528" data-name="control">
                <div className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] h-full items-center min-w-px px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)]" data-node-id="I151:5881;18:529" data-name="linked-control">
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[24px] min-w-px not-italic relative text-[16px] text-[color:var(--color\/secondary,#454545)]" data-node-id="I151:5881;18:529;5:109">
                    ​
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex items-start justify-end overflow-clip relative shrink-0 w-full" data-node-id="151:5882" data-name="Password recovery">
              <Button className="content-stretch flex h-[32px] items-center justify-center px-[12px] relative rounded-[var(--radius\/control,8px)] shrink-0" label="Forgot password?" size="S" type="Ghost" />
            </div>
          </div>
          <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-full" label="Sign in" />
          <div className="content-stretch flex items-start justify-center overflow-clip relative shrink-0 w-full" data-node-id="151:5885" data-name="Invitation note">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="151:5886">
              Access is by invitation only.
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
These styles are contained in the design: display: Font(family: "Newsreader", style: SemiBold, size: 64, weight: 600, lineHeight: 72, letterSpacing: 0), ui-16: Font(family: "Inter", style: Regular, size: 16, weight: 400, lineHeight: 24, letterSpacing: 0), title-24: Font(family: "Newsreader", style: SemiBold, size: 24, weight: 600, lineHeight: 32, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0).
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/316/media_0.png]