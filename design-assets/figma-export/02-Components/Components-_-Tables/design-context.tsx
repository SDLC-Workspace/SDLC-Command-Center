const assetPathPrefix = "../../assets";
const imgLucidePlus = `${assetPathPrefix}/48cdb57ac5186b1d.svg`;
const imgLucidePlus1 = `${assetPathPrefix}/e6279146cb394c3a.svg`;
const imgLucideInbox = `${assetPathPrefix}/8f834c7dce67160d.svg`;
const imgLucideDown = `${assetPathPrefix}/238a9965c19f59ae.svg`;
const imgLucideSearch = `${assetPathPrefix}/3fd90d7af2580f00.svg`;
const imgToggleControl = `${assetPathPrefix}/871c33b06e485087.svg`;
const imgLucideEllipsis = `${assetPathPrefix}/b327c875c4ad4fe0.svg`;
const imgLucideSort = `${assetPathPrefix}/358f66ae8631c68c.svg`;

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

type TableEmptyRowProps = {
  className?: string;
  message?: string;
};

function TableEmptyRow({ className, message = "Nothing here yet." }: TableEmptyRowProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border-[var(--color\\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-col gap-[var(--space\\/16,16px)] h-[184px] items-center justify-center relative w-[1344px]"} data-node-id="36:1535" data-name="table-empty-row">
      <div className="relative shrink-0 size-[20px]" data-node-id="36:1536" data-name="lucide-inbox">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideInbox} />
      </div>
      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:1538">
        {message}
      </p>
      <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" label="Add requirement" type="Secondary" />
    </div>
  );
}

type TableFooterProps = {
  className?: string;
  count?: string;
};

function TableFooter({ className, count = "6 requirements" }: TableFooterProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] content-stretch flex h-[56px] items-center relative w-[1344px]"} data-node-id="36:1523" data-name="table-footer">
      <div className="content-stretch flex flex-[1_0_0] items-center min-w-px relative" data-node-id="36:1524" data-name="footer-count">
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1525">
          {count}
        </p>
      </div>
      <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" label="Load more" type="Secondary" />
      <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="36:1534" data-name="footer-balance" />
    </div>
  );
}

type SelectProps = {
  className?: string;
  value?: string;
};

function Select({ className, value = "TBD" }: SelectProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border-[length:var(--border\\/width,1px)] border-[var(--color\\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\\/8,8px)] h-[var(--size\\/control,40px)] items-center px-[var(--space\\/16,16px)] py-[var(--space\\/0,0px)] relative rounded-[var(--radius\\/control,8px)] w-[400px]"} data-node-id="5:115" data-name="select">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="5:116">
        {value}
      </p>
      <div className="relative shrink-0 size-[20px]" data-node-id="5:117" data-name="lucide-down">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideDown} />
      </div>
    </div>
  );
}

type SearchProps = {
  className?: string;
  value?: string;
};

function Search({ className, value = "TBD" }: SearchProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] border-[length:var(--border\\/width,1px)] border-[var(--color\\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\\/8,8px)] h-[var(--size\\/control,40px)] items-center px-[var(--space\\/16,16px)] py-[var(--space\\/0,0px)] relative rounded-[var(--radius\\/control,8px)] w-[400px]"} data-node-id="5:110" data-name="search">
      <div className="relative shrink-0 size-[20px]" data-node-id="5:111" data-name="lucide-search">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSearch} />
      </div>
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[20px] min-w-px not-italic relative text-[14px] text-[color:var(--color\/secondary,#454545)]" data-node-id="5:114">
        {value}
      </p>
    </div>
  );
}

type TableToolbarProps = {
  className?: string;
  count?: string;
  showGapsOnly?: boolean;
};

function TableToolbar({ className, count = "6 requirements", showGapsOnly = true }: TableToolbarProps) {
  return (
    <div className={className || "bg-[var(--color\\/page,white)] content-stretch flex gap-[var(--space\\/16,16px)] h-[56px] items-center relative w-[1344px]"} data-node-id="36:1490" data-name="table-toolbar">
      <div className="content-stretch flex flex-[1_0_0] gap-[var(--space\/8,8px)] items-center min-w-px relative" data-node-id="36:1491" data-name="search-and-filters">
        <Search className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[240px]" value="Search requirements" />
        <Select className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[144px]" value="Coverage" />
        <Select className="bg-[var(--color\/page,white)] border-[length:var(--border\/width,1px)] border-[var(--color\/border-input,#8a8a8a)] border-solid content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] py-[var(--space\/0,0px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[144px]" value="Status" />
        {showGapsOnly && (
          <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center relative shrink-0" data-node-id="36:1505" data-name="gaps-only">
            <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start relative shrink-0 w-[40px]" data-node-id="36:1506" data-name="gaps-toggle">
              <div className="content-stretch flex h-[40px] items-center relative shrink-0 w-full" data-node-id="I36:1506;18:1634" data-name="control-lane">
                <div className="h-[24px] relative shrink-0 w-[40px]" data-node-id="I36:1506;18:1635" data-name="toggle-control">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgToggleControl} />
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1513">
              Gaps only
            </p>
          </div>
        )}
      </div>
      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[20px] not-italic relative shrink-0 text-[14px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1514">
        {count}
      </p>
      <Button className="content-stretch flex h-[40px] items-center justify-center px-[var(--space\/16,16px)] relative rounded-[var(--radius\/control,8px)] shrink-0 w-[160px]" label="Add requirement" />
    </div>
  );
}

function IconMoreHorizontal({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex items-center justify-center relative size-[20px]"} data-node-id="36:1299" data-name="icon-more-horizontal">
      <div className="relative shrink-0 size-[20px]" data-node-id="36:1300" data-name="lucide-ellipsis">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideEllipsis} />
      </div>
    </div>
  );
}

type SortableHeaderProps = {
  className?: string;
  columnLabel?: string;
  sort?: "None";
};

function SortableHeader({ className, columnLabel = "Requirement", sort = "None" }: SortableHeaderProps) {
  return (
    <div className={className || "bg-[var(--color\\/section,#f7f7f7)] content-stretch flex gap-[var(--space\\/8,8px)] h-[40px] items-center px-[var(--space\\/16,16px)] relative w-[192px]"} data-node-id="36:1286">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="36:1287">
        {columnLabel}
      </p>
      <div className="relative shrink-0 size-[16px]" data-node-id="36:1288" data-name="lucide-sort">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLucideSort} />
      </div>
    </div>
  );
}

function TableHeader({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[var(--color\\/section,#f7f7f7)] content-stretch flex h-[40px] items-center relative w-[1344px]"} data-node-id="36:1461" data-name="table-header">
      <SortableHeader className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[96px]" columnLabel="Key" />
      <SortableHeader className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[336px]" />
      <SortableHeader className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[176px]" columnLabel="Coverage" />
      <SortableHeader className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[192px]" columnLabel="Owner" />
      <SortableHeader className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[208px]" columnLabel="Progress" />
      <SortableHeader className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[224px]" columnLabel="Date" />
      <div className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex gap-[var(--space\/8,8px)] h-[40px] items-center px-[var(--space\/16,16px)] relative shrink-0 w-[112px]" data-node-id="36:1486" data-name="actions-header">
        <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] uppercase whitespace-nowrap" data-node-id="I36:1486;36:1287">
          Actions
        </p>
      </div>
    </div>
  );
}

export default function ComponentsTables() {
  return (
    <div className="bg-[var(--color\/page,white)] content-stretch flex flex-col gap-[var(--space\/48,48px)] items-start p-[var(--space\/48,48px)] relative size-full" data-node-id="36:748" data-name="Components / Tables">
      <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[56px] relative shrink-0 text-[48px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:749">
        Components / Tables
      </p>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:750" data-name="requirements-table-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:751">
          Requirements table
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:752" data-name="table-row-states-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:753">
          Table row states
        </p>
        <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-node-id="36:1878" data-name="row-state-order">
          <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[1344px]" data-node-id="36:1879" data-name="label-default-·-hover-·-selected-·-focus">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1880">
              Default · Hover · Selected · Focus
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:754" data-name="sortable-header-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:755">
          Sortable header
        </p>
        <div className="content-stretch flex gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0" data-node-id="36:1881" data-name="sort-states">
          <div className="content-stretch flex items-start overflow-clip pl-[var(--space\/16,16px)] relative shrink-0 w-[192px]" data-node-id="36:1882" data-name="label-none">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1883">
              None
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pl-[var(--space\/16,16px)] relative shrink-0 w-[192px]" data-node-id="36:1884" data-name="label-ascending">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1885">
              Ascending
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pl-[var(--space\/16,16px)] relative shrink-0 w-[192px]" data-node-id="36:1886" data-name="label-descending">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1887">
              Descending
            </p>
          </div>
        </div>
        <TableHeader className="bg-[var(--color\/section,#f7f7f7)] content-stretch flex h-[40px] items-center relative shrink-0 w-[1344px]" />
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/8,8px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:756" data-name="cell-types-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:757">
          Cell types
        </p>
        <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-node-id="36:1888" data-name="cell-type-labels">
          <div className="content-stretch flex items-start overflow-clip pl-[var(--space\/16,16px)] relative shrink-0 w-[96px]" data-node-id="36:1889" data-name="label-key">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1890">
              Key
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pl-[var(--space\/16,16px)] relative shrink-0 w-[336px]" data-node-id="36:1891" data-name="label-text">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1892">
              Text
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pl-[var(--space\/16,16px)] relative shrink-0 w-[176px]" data-node-id="36:1893" data-name="label-chip">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1894">
              Chip
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pl-[var(--space\/16,16px)] relative shrink-0 w-[192px]" data-node-id="36:1895" data-name="label-avatar-and-name">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1896">
              Avatar and name
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pl-[var(--space\/16,16px)] relative shrink-0 w-[208px]" data-node-id="36:1897" data-name="label-progress-bar">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1898">
              Progress bar
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pl-[var(--space\/16,16px)] relative shrink-0 w-[224px]" data-node-id="36:1899" data-name="label-date">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1900">
              Date
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pl-[var(--space\/16,16px)] relative shrink-0 w-[112px]" data-node-id="36:1901" data-name="label-icon-button">
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:1902">
              Icon button
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[var(--space\/8,8px)] items-center overflow-clip pl-[var(--space\/16,16px)] relative shrink-0" data-node-id="36:2220" data-name="icon-source-sample">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[16px] not-italic relative shrink-0 text-[12px] text-[color:var(--color\/secondary,#454545)] whitespace-nowrap" data-node-id="36:2221">
            Action icon
          </p>
          <IconMoreHorizontal className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" />
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:758" data-name="toolbar-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:759">
          Toolbar
        </p>
        <TableToolbar className="bg-[var(--color\/page,white)] content-stretch flex gap-[var(--space\/16,16px)] h-[56px] items-center relative shrink-0 w-[1344px]" />
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:760" data-name="footer-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:761">
          Footer
        </p>
        <TableFooter className="bg-[var(--color\/page,white)] content-stretch flex h-[56px] items-center relative shrink-0 w-[1344px]" />
      </div>
      <div className="content-stretch flex flex-col gap-[var(--space\/24,24px)] items-start overflow-clip relative shrink-0 w-full" data-node-id="36:762" data-name="empty-row-section">
        <p className="[word-break:break-word] font-['Newsreader:SemiBold'] font-semibold leading-[40px] relative shrink-0 text-[32px] text-[color:var(--color\/ink,black)] whitespace-nowrap" data-node-id="36:763">
          Empty row
        </p>
        <TableEmptyRow className="bg-[var(--color\/page,white)] border-[var(--color\/border,#e6e6e6)] border-b border-solid content-stretch flex flex-col gap-[var(--space\/16,16px)] h-[184px] items-center justify-center relative shrink-0 w-[1344px]" />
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
These styles are contained in the design: h1: Font(family: "Newsreader", style: SemiBold, size: 48, weight: 600, lineHeight: 56, letterSpacing: 0), h3: Font(family: "Newsreader", style: SemiBold, size: 32, weight: 600, lineHeight: 40, letterSpacing: 0), ui-14: Font(family: "Inter", style: Regular, size: 14, weight: 400, lineHeight: 20, letterSpacing: 0), ui-12: Font(family: "Inter", style: Medium, size: 12, weight: 500, lineHeight: 16, letterSpacing: 0).
Component descriptions: The following components have usage descriptions or documentation links defined in Figma. These descriptions provide important context about the intended usage, best practices, and any constraints for each component. Follow these guidelines when implementing or using these components.

## Type=Key
**Node ID:** 36:1304

Requirement keys use ui-14. Enable Tabular figures for numeric keys.
The generated code contains image and SVG URL constants, e.g. const image = `${assetPathPrefix}/<asset file name>`, where assetPathPrefix is declared once at the top of the code and every asset URL interpolates it. These URLs are temporary download sources and expire after 7 days. Download each asset into the project with curl -L, then replace its URL in the generated code with a reference to the downloaded asset. Never use the temporary URLs as runtime image sources.
[Resource offloaded to file:///C:/Users/Syed%20Furqan%20Ahmed/.gemini/antigravity/brain/f1d674f8-2df9-4a04-8aec-82eb1c9c31d1/.system_generated/steps/231/media_0.png]