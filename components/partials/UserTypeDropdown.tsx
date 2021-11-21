import SelectBox from '../../components/partials/SelectBox';
import { userTypes } from '../../utils/dropdown';

interface Props {
    rest?: any,
}

const UserTypeDropdown = ({
    ...rest
}: Props) => 
    <SelectBox
        options={userTypes}
        {...rest}
    />

export default UserTypeDropdown;
