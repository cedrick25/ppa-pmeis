import SelectBox from '../SelectBox';
import { programs } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const ProgramDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={programs}
        value={
            typeof value === 'object'
                ? value
                : programs.find(obj => obj.value === value)
        }
        {...rest}
    />

export { programs };
export default ProgramDropdown;
