import SelectBox from '../SelectBox';
import { utilizedFor } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const ProgramDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={utilizedFor}
        value={
            typeof value === 'object'
                ? value
                : utilizedFor.find(obj => obj.value === value)
        }
        {...rest}
    />

export { utilizedFor };
export default ProgramDropdown;
