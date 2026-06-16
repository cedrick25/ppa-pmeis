import SelectBox from '../SelectBox';
import { specialAssignmentTypes } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const SpecialAssignmentTypeDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={specialAssignmentTypes}
        value={
            typeof value === 'object'
                ? value
                : specialAssignmentTypes.find(obj => obj.value === value)
        }
        {...rest}
    />

export { specialAssignmentTypes };
export default SpecialAssignmentTypeDropdown;
