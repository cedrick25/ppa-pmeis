import SelectBox from '../SelectBox';
import { facilitatorTypes } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const FacilitatorTypeDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={facilitatorTypes}
        value={
            typeof value === 'object'
                ? value
                : facilitatorTypes.find(obj => obj.value === value)
        }
        {...rest}
    />

export { facilitatorTypes };
export default FacilitatorTypeDropdown;
