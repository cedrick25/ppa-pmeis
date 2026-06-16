import SelectBox from '../../../components/partials/SelectBox';
import { sessionTypes } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const SessionTypeDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={sessionTypes}
        value={
            typeof value === 'object'
                ? value
                : sessionTypes.find(obj => obj.value === value)
        }
        {...rest}
    />

export { sessionTypes };
export default SessionTypeDropdown;
