import SelectBox from '../../../components/partials/SelectBox';
import { groups } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const GroupDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={groups}
        value={
            typeof value === 'object'
                ? value
                : groups.find(obj => obj.value === value)
        }
        {...rest}
    />

export { groups };
export default GroupDropdown;
