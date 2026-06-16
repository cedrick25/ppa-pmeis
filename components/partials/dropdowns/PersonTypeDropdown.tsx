import SelectBox from '../SelectBox';
import { personTypes } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const PersonTypeDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={personTypes}
        value={
            typeof value === 'object'
                ? value
                : personTypes.find(obj => obj.value === value)
        }
        {...rest}
    />

export { personTypes };
export default PersonTypeDropdown;
