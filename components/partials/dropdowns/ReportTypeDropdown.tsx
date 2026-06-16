import SelectBox from '../SelectBox';
import { reportTypes } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const ReportTypeDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={reportTypes}
        value={
            typeof value === 'object'
                ? value
                : reportTypes.find(obj => obj.value === value)
        }
        {...rest}
    />

export { reportTypes };
export default ReportTypeDropdown;
