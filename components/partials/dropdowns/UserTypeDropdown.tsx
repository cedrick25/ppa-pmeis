import SelectBox from '../../../components/partials/SelectBox';
import { userTypes } from '../../../utils/dropdown';

interface Props {
    value?: string | object | null,
    rest?: any,
}

const UserTypeDropdown = ({
    value = null,
    ...rest
}: Props) =>
    <SelectBox
        options={userTypes}
        value={
            typeof value === 'object'
                ? value
                : userTypes.find(obj => obj.value == value)
        }
        {...rest}
    />

export default UserTypeDropdown;
