import SelectBox from '../SelectBox';
import { regionalReports } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const RegionalDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={regionalReports}
        value={
            typeof value === 'object'
                ? value
                : regionalReports.find(obj => obj.value === value)
        }
        {...rest}
    />

export { regionalReports };
export default RegionalDropdown;
