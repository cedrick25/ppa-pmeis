import SelectBox from '../../components/partials/SelectBox';
import { genders } from '../../utils/dropdown';

interface Props {
    rest?: any,
}

export default ({
    ...rest
}: Props) => 
    <SelectBox
        options={genders}
        {...rest}
    />
