import SelectBox from '../SelectBox';
import { jailVenues } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const JailVenueDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={jailVenues}
        value={
            typeof value === 'object'
                ? value
                : jailVenues.find(obj => obj.value === value)
        }
        {...rest}
    />

export { jailVenues };
export default JailVenueDropdown;
