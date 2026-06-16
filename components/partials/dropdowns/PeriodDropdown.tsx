import SelectBox from '../../../components/partials/SelectBox';
import { periods } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const PeriodDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={periods}
        value={
            typeof value === 'object'
                ? value
                : periods.find(obj => obj.value === value)
        }
        {...rest}
    />

export { periods };
export default PeriodDropdown;
