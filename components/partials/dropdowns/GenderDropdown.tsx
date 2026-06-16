import SelectBox from '../../../components/partials/SelectBox';
import { genders } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const GenderDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={genders}
        value={
            typeof value === 'object'
                ? value
                : genders.find(obj => obj.value === value)
        }
        {...rest}
    />

export { genders };
export default GenderDropdown;
