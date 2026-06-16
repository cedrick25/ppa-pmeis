import SelectBox from '../../../components/partials/SelectBox';
import { generateYears } from '../../../utils/date';

interface Props {
    value?: number | object | null,
    rest?: any,
}

const YearDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={generateYears()}
        value={
            typeof value === 'object'
                ? value
                : generateYears().find(obj => obj.value == value)
        }
        {...rest}
    />

export default YearDropdown;
