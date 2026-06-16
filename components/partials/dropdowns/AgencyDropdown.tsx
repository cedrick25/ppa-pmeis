import SelectBox from '../SelectBox';
import { nationalReports } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const AgencyDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={nationalReports}
        value={
            typeof value === 'object'
                ? value
                : nationalReports.find(obj => obj.value === value)
        }
        {...rest}
    />

export { nationalReports };
export default AgencyDropdown;
