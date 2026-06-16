import SelectBox from '../SelectBox';
import { summaryFormReports } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const SummaryFormDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={summaryFormReports}
        value={
            typeof value === 'object'
                ? value
                : summaryFormReports.find(obj => obj.value === value)
        }
        {...rest}
    />

export { summaryFormReports };
export default SummaryFormDropdown;
