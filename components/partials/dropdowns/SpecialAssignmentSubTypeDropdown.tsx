import SelectBox from '../SelectBox';
import { specialAssignmentSubTypes } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const SpecialAssignmentSubTypeDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={specialAssignmentSubTypes}
        value={
            typeof value === 'object'
                ? value
                : specialAssignmentSubTypes.find(obj => obj.value === value)
        }
        {...rest}
    />

export { specialAssignmentSubTypes };
export default SpecialAssignmentSubTypeDropdown;
