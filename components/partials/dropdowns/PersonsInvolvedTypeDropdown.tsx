import SelectBox from '../SelectBox';
import { personsInvolvedTypes } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const PersonsInvolvedTypeDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={personsInvolvedTypes}
        value={
            typeof value === 'object'
                ? value
                : personsInvolvedTypes.find(obj => obj.value === value)
        }
        {...rest}
    />

export { personsInvolvedTypes };
export default PersonsInvolvedTypeDropdown;
