import SelectBox from '../../components/partials/SelectBox';
import { userTypes } from '../../utils/dropdown';

interface Props {
    rest?: any,
}

export default ({
    ...rest
}: Props) => 
    <SelectBox
        options={userTypes}
        {...rest}
    />
