import SelectBox from '../SelectBox';
import { personsInvolvedTypes } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    withOthers?: boolean,
    rest?: any,
}

const PersonsInvolvedTypeDropdown = ({
    value = null,
    withOthers = true,
    ...rest
}: Props) =>
    <SelectBox
        options={withOthers ? personsInvolvedTypes : personsInvolvedTypes.filter(type => type.value !== 'others')}
        value={
            typeof value === 'object'
                ? value
                : personsInvolvedTypes.find(obj => obj.value === value)
        }
        {...rest}
    />

export { personsInvolvedTypes };
export default PersonsInvolvedTypeDropdown;
