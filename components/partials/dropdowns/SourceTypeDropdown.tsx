import SelectBox from '../SelectBox';
import { sourceTypes } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const SourceTypeDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={sourceTypes}
        value={
            typeof value === 'object'
                ? value
                : sourceTypes.find(obj => obj.value === value)
        }
        {...rest}
    />

export { sourceTypes };
export default SourceTypeDropdown;
