import SelectBox from '../../components/partials/SelectBox';
import { quarters } from '../../utils/date';

interface Props {
    rest?: any,
}

export default ({
    ...rest
}: Props) => 
    <SelectBox
        options={quarters}
        {...rest}
    />
