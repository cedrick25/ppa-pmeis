import SelectBox from '../SelectBox';
import { inHouseTypes } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const InHouseTypeDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={inHouseTypes}
        value={
            typeof value === 'object'
                ? value
                : inHouseTypes.find(obj => obj.value === value)
        }
        {...rest}
    />

export { inHouseTypes };
export default InHouseTypeDropdown;
