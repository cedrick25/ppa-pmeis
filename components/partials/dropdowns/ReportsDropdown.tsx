import SelectBox from '../SelectBox';
import { reports } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const ReportsDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={reports}
        value={
            typeof value === 'object'
                ? value
                : reports.find(obj => obj.value === value)
        }
        {...rest}
    />

export { reports };
export default ReportsDropdown;
