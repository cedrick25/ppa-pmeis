import SelectBox from '../SelectBox';
import { supportTypes } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const SupportTypeDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={supportTypes}
        value={
            typeof value === 'object'
                ? value
                : supportTypes.find(obj => obj.value === value)
        }
        {...rest}
    />

export { supportTypes };
export default SupportTypeDropdown;
